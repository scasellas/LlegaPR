// The Reel's voice: each beat's `say` line, spoken by ElevenLabs (brand/render-reel.mjs calls this).
//
// `take()` has the whole script read as ONE continuous take, so the voice keeps its tone and pace
// from line to line the way a person does, and then cuts it into a clip per line using the timing
// ElevenLabs returns for every character. `clip()` reads a single line on its own; the renderer
// falls back to it if a take can't be made. Both are cached by text, voice and settings
// (node_modules/.cache/reviewspr-voice/), so a re-render costs no characters.
//
// The API key is never in this repository. In a cloud session it is the environment's network
// secret for api.elevenlabs.io: the session's proxy adds it to the request, so nothing here holds
// it. On your own computer, set ELEVENLABS_API_KEY before rendering.
//
//   import { take, clip, spoken } from './voice.mjs';
//   const clips = await take({ lines, voice, cacheDir, ffmpeg });   // clips[k] for each line k
//
// `voice` is channels.instagram.formats.reel.voice in content-pipeline/social/social.config.yaml:
//   { voice_id, model, language, settings: { stability, similarity_boost } }
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const API = 'https://api.elevenlabs.io/v1/text-to-speech';
export const SR = 48000;
const DEFAULT_MODEL = 'eleven_v4';
/** Models that take the lines before and after, so a line read on its own continues the last one's tone. */
const STITCHES = /^eleven_(v4|v4_turbo|multilingual_v2|turbo_v2_5|flash_v2_5)$/;

/** The line as it's said: quotation marks are for the eye, and the voice trips on them. */
export const spoken = (s) =>
  String(s ?? '')
    .replace(/[«»"“”]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/** Asks ElevenLabs and writes its answer (audio, or JSON with audio and timing) to `file`. Throws with what the service said. */
async function request(url, body, file) {
  const key = process.env.ELEVENLABS_API_KEY;
  const headers = { 'content-type': 'application/json', ...(key ? { 'xi-api-key': key } : {}) };
  let status, bytes;
  if (process.env.HTTPS_PROXY || process.env.https_proxy) {
    // Behind a proxy (a cloud session): curl follows it and trusts its certificate; Node's fetch doesn't.
    const r = spawnSync(
      'curl',
      [
        '-sS',
        '--max-time',
        '180',
        '-o',
        file,
        '-w',
        '%{http_code}',
        '-X',
        'POST',
        url,
        ...Object.entries(headers).flatMap(([k, v]) => ['-H', `${k}: ${v}`]),
        '--data-binary',
        '@-',
      ],
      { input: JSON.stringify(body), encoding: 'utf8' },
    );
    if (r.status !== 0) throw new Error(`could not reach ElevenLabs: ${r.stderr.trim() || 'curl failed'}`);
    status = Number(r.stdout.trim());
    bytes = existsSync(file) ? readFileSync(file) : Buffer.alloc(0);
  } else {
    const res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
    status = res.status;
    bytes = Buffer.from(await res.arrayBuffer());
    writeFileSync(file, bytes);
  }
  if (status !== 200) {
    rmSync(file, { force: true });
    let said = bytes.toString('utf8').slice(0, 300);
    try {
      const d = JSON.parse(bytes.toString('utf8')).detail;
      said = d?.message || d?.status || said;
    } catch {
      /* not JSON: keep the text */
    }
    const hint =
      status === 401
        ? ' (no key reached it: add the network secret for api.elevenlabs.io to this environment, or set ELEVENLABS_API_KEY)'
        : '';
    throw new Error(`ElevenLabs answered ${status}: ${said}${hint}`);
  }
}

/** An audio file as samples: mono, 48 kHz. */
function decode(file, ffmpeg) {
  const pcm = execFileSync(
    ffmpeg,
    ['-loglevel', 'error', '-i', file, '-f', 'f32le', '-ac', '1', '-ar', String(SR), 'pipe:1'],
    { maxBuffer: 1 << 28 },
  );
  return new Float32Array(pcm.buffer.slice(pcm.byteOffset, pcm.byteOffset + pcm.length - (pcm.length % 4)));
}

/** The words without the silence around them, keeping a breath before and a tail after; `offset`
 *  is the sample of `all` the result starts at. */
function trimmed(all) {
  let a = 0,
    b = all.length - 1;
  while (a < b && Math.abs(all[a]) < 0.012) a++;
  while (b > a && Math.abs(all[b]) < 0.012) b--;
  const offset = Math.max(0, a - Math.floor(0.03 * SR));
  return { samples: all.slice(offset, Math.min(all.length, b + Math.floor(0.14 * SR))), offset };
}

/** When each word of a line is said, guessed from its length, for a clip that came without timing. */
export function spread(text, duration) {
  const words = spoken(text).match(/\S+/g) || [];
  const total = words.reduce((n, w) => n + w.length + 1, 0) || 1;
  let at = 0;
  return words.map((w) => {
    const start = (at / total) * duration;
    at += w.length + 1;
    return { text: w, start, end: Math.min(duration, (at / total) * duration) };
  });
}

/** What every request carries: the model, and the voice's settings and language when the config names them. */
const base = (voice) => ({
  model_id: voice.model || DEFAULT_MODEL,
  ...(voice.settings ? { voice_settings: voice.settings } : {}),
  ...(voice.language ? { language_code: voice.language } : {}),
});

/**
 * The whole script as one take, cut into a clip per line. `lines[k]` is beat k's line ('' for a
 * beat with none); the result has a clip at each index that had one: { samples, duration,
 * characters, cached, words: [{ text, start, end }] } (a word's seconds count from the clip's start). Throws if ElevenLabs returns no timing it can cut by.
 */
export async function take({ lines, voice, cacheDir, ffmpeg }) {
  const said = lines.map(spoken);
  const idx = said.flatMap((t, k) => (t ? [k] : []));
  if (!idx.length) return [];
  // A blank line between the lines: the voice pauses there, and that pause is where the take is cut.
  const body = { text: idx.map((k) => said[k]).join('\n\n'), ...base(voice) };
  const hash = createHash('sha256')
    .update(JSON.stringify(['take', voice.voice_id, body]))
    .digest('hex');
  // The same script always asks with the same seed, so a re-render in a fresh session sounds the same.
  body.seed = parseInt(hash.slice(0, 8), 16);
  mkdirSync(cacheDir, { recursive: true });
  const file = join(cacheDir, `${hash.slice(0, 24)}.json`);
  const cached = existsSync(file);
  if (!cached)
    await request(
      `${API}/${encodeURIComponent(voice.voice_id)}/with-timestamps?output_format=mp3_44100_128`,
      body,
      file,
    );
  let res = {};
  try {
    res = JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    /* not JSON: handled below */
  }
  const a = res.alignment;
  const heard = a?.characters?.join('') ?? '';
  // Where each line starts in what was read (it comes back as it was sent; search in case it didn't).
  const spans = [];
  let cursor = 0;
  for (const k of idx) {
    const at = heard.indexOf(said[k], cursor);
    if (!res.audio_base64 || at < 0) {
      rmSync(file, { force: true });
      throw new Error('ElevenLabs returned no timing for the take that matches the script');
    }
    spans.push({
      k,
      at,
      start: a.character_start_times_seconds[at],
      end: a.character_end_times_seconds[at + said[k].length - 1],
    });
    cursor = at + said[k].length;
  }
  const mp3 = file.replace(/\.json$/, '.mp3');
  writeFileSync(mp3, Buffer.from(res.audio_base64, 'base64'));
  const all = decode(mp3, ffmpeg);
  const clips = [];
  spans.forEach((s, j) => {
    // Cut in the middle of the pause on each side of the line.
    const from = j === 0 ? 0 : (spans[j - 1].end + s.start) / 2;
    const to = j === spans.length - 1 ? all.length / SR : (s.end + spans[j + 1].start) / 2;
    const { samples, offset } = trimmed(all.subarray(Math.floor(from * SR), Math.floor(to * SR)));
    // When each word is said, counted from the clip's first sample: what the captions follow.
    const zero = (Math.floor(from * SR) + offset) / SR;
    const words = [...said[s.k].matchAll(/\S+/g)].map((m) => ({
      text: m[0],
      start: Math.max(0, a.character_start_times_seconds[s.at + m.index] - zero),
      end: a.character_end_times_seconds[s.at + m.index + m[0].length - 1] - zero,
    }));
    clips[s.k] = { samples, duration: samples.length / SR, characters: said[s.k].length, cached, words };
  });
  return clips;
}

/**
 * One line, spoken on its own: its samples (mono, 48 kHz, silence trimmed off both ends) and its
 * length. `previous` and `next` are the lines around it, so the tone carries from one to the next.
 */
export async function clip({ text, previous = '', next = '', voice, cacheDir, ffmpeg }) {
  const stitch = STITCHES.test(voice.model || DEFAULT_MODEL);
  const body = {
    text: spoken(text),
    ...base(voice),
    ...(stitch && previous ? { previous_text: spoken(previous) } : {}),
    ...(stitch && next ? { next_text: spoken(next) } : {}),
  };
  const hash = createHash('sha256')
    .update(JSON.stringify([voice.voice_id, body]))
    .digest('hex');
  body.seed = parseInt(hash.slice(0, 8), 16);
  mkdirSync(cacheDir, { recursive: true });
  const file = join(cacheDir, `${hash.slice(0, 24)}.mp3`);
  const cached = existsSync(file);
  if (!cached) await request(`${API}/${encodeURIComponent(voice.voice_id)}?output_format=mp3_44100_128`, body, file);
  const { samples } = trimmed(decode(file, ffmpeg));
  const duration = samples.length / SR;
  return { samples, duration, characters: body.text.length, cached, words: spread(body.text, duration) };
}
