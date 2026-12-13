// Renders a post's Reel from the `reel:` in its file, into content/social/images/: the video
// (`video`, 1080 × 1920 MP4, 30 fps, with its soundtrack) and its poster (`poster`, a 1080 × 1920
// PNG: the hook settled, without captions). It also writes a contact sheet of stills for the editor's
// review (not committed) and prints where it is.
//
//   npm i --no-save playwright ffmpeg-static     (once; or set CHROME_PATH / FFMPEG_PATH)
//   node brand/render-reel.mjs content/social/2026-12-15-nadie-pide-la-resena.md
//   node brand/render-reel.mjs <post.md> --out <folder>     (a draft: the video and poster go to that folder instead)
//
// A Reel is a run of beats, and each beat is a card with the same fields a carousel's `cards:`
// use (brand/templates/compose.js: scene, rows, message, verdict, close), drawn in motion:
//   reel:
//     beat: 3.5                        optional; seconds per beat when a beat gives no `dur`
//     pace: steady                     optional; the calmer cut (default: the config's formats.reel.pace, or fast)
//     beats:                           3 to 9; the first is the hook, the last a `close`
//       - layout: scene                the hook: the headline and the device, on screen from frame one
//         title: "Se fue contento."
//         title_em: "Nadie le pidió la reseña."
//         device: { type: review, … }
//         badge: { status: missing, text: "Sin reseña" }
//         fx: ring                     a call: the phone rings
//         dur: 4.5                     this beat's seconds (2 to 8)
//         say: "Tu cliente se fue contento. Y nadie le pidió la reseña."
//       - layout: rows …
//       - layout: close …
// The renderer stops if a beat's text leaves the safe zone (Instagram's, which also clears
// TikTok's buttons) or sits under the captions. 8 to 60 seconds in all.
//
// The voice: a beat's `say` is what the voice says while that card is up. With a voice set in
// content-pipeline/social/social.config.yaml (channels.instagram.formats.reel.voice), each line is
// spoken by ElevenLabs (brand/voice.mjs: the whole script as one continuous take, cut per line),
// the beat lasts at least as long as its line, and the music drops under it. The picture follows
// the voice: captions show its words a few at a time (off with `captions: false` in the config or
// under the post's `reel:`), and a list's rows land as it starts the sentence that names them
// (brand/reel-captions.mjs). `--no-voice`, `reel.voice: false`, or no voice in the config: the
// Reel has its soundtrack only, and no captions. The same happens, and the renderer says so, when
// there is a voice in the config and no key for it (no ELEVENLABS_API_KEY on your computer; in a
// cloud session, no network secret for api.elevenlabs.io).
// `--check` only answers "does it fit?": no recording and no video, with the voice's timing
// estimated, so a script can be fixed before it spends any characters. It also writes the contact
// sheet, so the editor can review the cards before the voice is recorded.
// Template and timeline: brand/templates/reel.html. Soundtrack: brand/reel-audio.mjs.
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse } from 'yaml';
import { soundtrack } from './reel-audio.mjs';
import { broken, flagged } from './card-rules.mjs';
import { chunks, land, starts } from './reel-captions.mjs';
import { clip, spread, take } from './voice.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const args = process.argv.slice(2);
const outAt = args.indexOf('--out');
const outDir = outAt >= 0 && args[outAt + 1] ? resolve(args[outAt + 1]) : join(root, 'content/social/images');
const file = args.find((a, i) => !a.startsWith('--') && (outAt < 0 || i !== outAt + 1));
/** A file's path as the report names it: from the repository's root when it is inside it. */
const named = (p) => (relative(root, p).startsWith('..') ? p : relative(root, p).replace(/\\/g, '/'));
const NO_VOICE = args.includes('--no-voice');
// --check: does it fit? Nothing is recorded or rendered; the voice's timing is estimated.
const CHECK = args.includes('--check');
if (!file)
  throw new Error(
    'Give the post file: node brand/render-reel.mjs content/social/<post>.md [--check | --no-voice] [--out <folder>]',
  );

const src = readFileSync(resolve(root, file), 'utf8').replace(/\r\n/g, '\n');
const front = /^---\n([\s\S]*?)\n---\n/.exec(src);
if (!front) throw new Error(`${file}: no front matter`);
const meta = parse(front[1]);
const S = meta.reel;
const fail = (msg) => {
  throw new Error(`${file}: ${msg}`);
};
if (!/^[a-z0-9-]+\.png$/.test(meta.poster ?? ''))
  fail("poster: the video's first frame, a .png name in content/social/images/");
if (!/^[a-z0-9-]+\.mp4$/.test(meta.video ?? '')) fail('video: a .mp4 name in content/social/images/');
if (!S) fail('needs reel: (the script)');
if (!Array.isArray(S.beats) || S.beats.length < 3 || S.beats.length > 9) fail('reel.beats: 3 to 9 beats, each a card');
const DEFAULT = Number(S.beat ?? 3.5);
S.beats.forEach((b, i) => {
  if (!b || typeof b !== 'object' || !b.layout) fail(`reel.beats[${i}]: a card with a layout`);
  const d = Number(b.dur ?? DEFAULT);
  if (!(d >= 2 && d <= 8)) fail(`reel.beats[${i}].dur: 2 to 8 seconds`);
  if (/[—–]/.test(JSON.stringify(b))) fail(`reel.beats[${i}]: no — or – dashes`);
});
if (S.beats[S.beats.length - 1].layout !== 'close') fail('reel.beats: the last beat is the close (layout: close)');
// The cards and the voice lines never show a price (brand/card-rules.mjs); the editor reads the rest.
const slips = broken(S.beats);
if (slips.length) fail(`the script breaks the brand's rules:\n  - ${slips.join('\n  - ')}`);
const flags = flagged(S.beats);
if (flags.length)
  console.warn(
    `! ${file}: read these before it goes out (right only on a card that quotes them as what not to say):\n  - ${flags.join('\n  - ')}`,
  );
const ffmpeg = process.env.FFMPEG_PATH || (await import('ffmpeg-static').then((x) => x.default).catch(() => 'ffmpeg'));

// The voice: each beat's `say`, spoken; the beat lasts at least as long as its line.
const LEAD = 0.14, // the card arrives and the voice is already on it: a tight cut
  TAIL = 0.22;
const cfgFile = join(root, 'content-pipeline/social/social.config.yaml');
const reelCfg = existsSync(cfgFile) ? parse(readFileSync(cfgFile, 'utf8'))?.channels?.instagram?.formats?.reel : null;
const voiceCfg = reelCfg?.voice;
const lines = S.beats.map((b) => (typeof b.say === 'string' && b.say.trim() ? b.say.trim() : ''));
const spoken = !NO_VOICE && S.voice !== false && !!voiceCfg?.voice_id && lines.some(Boolean);
const useVoice = spoken && !CHECK;
const clips = [];
// Captions follow the voice unless the config (formats.reel.captions) or the post (reel.captions) says no.
const CAPTIONS = spoken && reelCfg?.captions !== false && S.captions !== false;
/** What a beat's list shows, row by row, so each row can land on the sentence that names it. */
const listed = (b) =>
  b.layout === 'rows'
    ? (b.rows || []).map((r) => String(r.text ?? ''))
    : b.device?.type === 'chat'
      ? (b.device.messages || []).filter((m) => m.text).map((m) => String(m.text))
      : b.device?.type === 'reviews'
        ? (b.device.reviews || []).map((m) => `${m.name ?? ''} ${m.text ?? ''}`)
        : b.device?.type === 'receipt'
          ? (b.device.rows || []).map((r) => `${r.label ?? ''} ${r.value ?? ''}`)
          : [];
/** Fits beat k to its line: long enough to say it, its rows timed to it, its captions cut from it. */
function voiced(k, said, duration) {
  const need = Math.ceil((LEAD + duration + TAIL) * 10) / 10;
  if (need > 14) fail(`reel.beats[${k}].say takes ${duration.toFixed(1)} s to say; split it across two beats`);
  S.beats[k].dur = Math.max(Number(S.beats[k].dur ?? DEFAULT), need);
  // When the voice says each word, in the beat's own seconds: the card nudges closer on each
  // sentence (`sync`), a list's rows land on the sentence that names them (`land`), and the
  // captions follow a few words at a time (`cap`).
  const words = said.map((w) => ({ ...w, start: w.start + LEAD, end: w.end + LEAD }));
  S.beats[k].sync = starts(words);
  const rows = land(listed(S.beats[k]), words);
  if (rows) S.beats[k].land = rows;
  if (CAPTIONS) S.beats[k].cap = chunks(words);
}
let spent = 0;
let voiceNote = '';
// The first spoken line is the hook: it has to be said before the thumb moves on.
const HOOK_MAX = 5;
let hook = null;
// A voice in the config and no key for it: the Reel renders with its soundtrack alone, and says so.
// On your own computer the key is ELEVENLABS_API_KEY; in a cloud session the proxy adds it (the
// environment's network secret for api.elevenlabs.io), so there only the service's answer tells.
let noKey =
  useVoice && !process.env.ELEVENLABS_API_KEY && !(process.env.HTTPS_PROXY || process.env.https_proxy)
    ? 'ELEVENLABS_API_KEY is not set'
    : '';
const keyless = (e) => /answered 401/.test(e.message);
if (useVoice && !noKey) {
  const cacheDir = join(root, 'node_modules/.cache/reviewspr-voice');
  // The whole script as one continuous take, so the voice carries its tone from line to line.
  let got = await take({ lines, voice: voiceCfg, cacheDir, ffmpeg }).catch((e) => {
    if (keyless(e)) noKey = 'ElevenLabs got no key with the request';
    else voiceNote = `one take wasn't possible (${e.message}); each line was read on its own`;
    return null;
  });
  if (noKey) got = [];
  if (!got) {
    got = [];
    for (let k = 0; k < lines.length; k++) {
      if (!lines[k]) continue;
      got[k] = await clip({
        text: lines[k],
        previous: lines.slice(0, k).filter(Boolean).join(' '),
        next: lines
          .slice(k + 1)
          .filter(Boolean)
          .join(' '),
        voice: voiceCfg,
        cacheDir,
        ffmpeg,
      }).catch((e) => fail(`the voice for beat ${k + 1} failed: ${e.message}\n  Render without it: add --no-voice`));
    }
  }
  got.forEach((c, k) => {
    clips[k] = c;
    if (!c.cached) spent += c.characters;
    if (hook === null) {
      hook = c.duration;
      if (hook > HOOK_MAX)
        fail(
          `reel.beats[${k}].say takes ${hook.toFixed(1)} s to say; the hook has to land in under ${HOOK_MAX} s (about 12 words). Shorten it and render again`,
        );
    }
    voiced(k, c.words, c.duration);
  });
} else if (spoken && CHECK) {
  // --check: no recording. Each line takes its words at the voice's usual pace.
  const pace = Number(voiceCfg.words_per_second) || 2.6;
  lines.forEach((line, k) => {
    if (!line) return;
    const duration = (line.match(/\S+/g) || []).length / pace;
    voiced(k, spread(line, duration), duration);
  });
}
const DURATION = Math.round(S.beats.reduce((sum, b) => sum + Number(b.dur ?? DEFAULT), 0) * 10) / 10;
if (DURATION < 8 || DURATION > 60) fail(`the Reel is ${DURATION} s; keep it between 8 and 60`);
const FPS = 30;
const FRAMES = Math.round(DURATION * FPS);
// The poster is the hook, settled: every piece of the first beat in place.
const POSTER_AT = Math.max(1.5, Number(S.beats[0].dur ?? DEFAULT) - 0.4);
const work = mkdtempSync(join(tmpdir(), 'reel-'));
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const pageErrors = [];
page.on('pageerror', (e) => pageErrors.push(e.message));
await page.goto(
  `${pathToFileURL(join(here, 'templates/reel.html')).href}#${encodeURIComponent(JSON.stringify({ ...S, beat: DEFAULT, pace: S.pace ?? reelCfg?.pace ?? 'fast' }))}`,
);
await page.evaluate(() => window.ready).catch(() => {});
if (pageErrors.length) fail(`the Reel template failed: ${pageErrors.join('; ')}`);
const missing = await page.evaluate(() =>
  ['Bricolage Grotesque', 'Instrument Serif', 'Figtree'].filter(
    (f) => ![...document.fonts].some((ff) => ff.family.replace(/"/g, '') === f && ff.status === 'loaded'),
  ),
);
if (missing.length) fail(`fonts didn't load: ${missing.join(', ')} (see brand/templates/fonts.css)`);
const problems = await page.evaluate(() => window.checkFit());
if (problems.length) fail(`doesn't fit:\n  - ${problems.join('\n  - ')}`);
/** The contact sheet for the editor: each beat as its pieces arrive and once it has settled.
 *  `still(t)` gives the image file (in the work folder) that shows second t. */
async function contactSheet(beats, still) {
  const times = beats.flatMap((b) => [b.start + Math.min(0.9, b.dur / 3), b.start + b.dur - 0.1]);
  const cells = [];
  for (const t of times)
    cells.push(
      `<figure style="margin:0"><img src="${await still(t)}" width="270" height="480"><figcaption>${t.toFixed(1)} s</figcaption></figure>`,
    );
  const sheet = join(work, 'sheet.html');
  writeFileSync(
    sheet,
    `<body style="margin:0;background:#fff;display:grid;grid-template-columns:repeat(4,270px);gap:10px;padding:10px;font:14px sans-serif">${cells.join('')}</body>`,
  );
  const sp = await browser.newPage({ viewport: { width: 1140, height: 1600 } });
  await sp.goto(pathToFileURL(sheet).href);
  await sp.waitForFunction(() => [...document.images].every((i) => i.complete));
  const png = join(tmpdir(), `${meta.video.replace(/\.mp4$/, '')}-sheet.png`);
  await sp.screenshot({ path: png, fullPage: true });
  return png;
}
if (CHECK) {
  // The stills the editor reviews, drawn straight from the page: no video is made.
  const beats = await page.evaluate(() => window.BEATS);
  const png = await contactSheet(beats, async (t) => {
    const name = `still-${Math.round(t * 100)}.jpg`;
    await page.evaluate((x) => window.render(x), t);
    await page.screenshot({ path: join(work, name), type: 'jpeg', quality: 90 });
    return name;
  });
  await browser.close();
  rmSync(work, { recursive: true, force: true });
  console.log(
    `✓ It fits: ${S.beats.length} beats, about ${DURATION} s${spoken ? ' with the voice (timing estimated; nothing was recorded)' : ''}. Render it without --check.`,
  );
  console.log(`  Contact sheet for the editor: ${png}`);
  process.exit(0);
}

// Frames
for (let f = 0; f < FRAMES; f++) {
  await page.evaluate((t) => window.render(t), f / FPS);
  await page.screenshot({ path: join(work, `${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
}
// Poster: the settled hook without captions, saved as the post's cover. The video's own first
// frame already shows the headline and the device, so it works as a cover where an app picks it.
await page.evaluate((t) => window.render(t, true), POSTER_AT);
await page.screenshot({ path: join(outDir, meta.poster) });

const BEATS = await page.evaluate(() => window.BEATS);
const CUES = await page.evaluate(() => window.CUES);
const sheetPng = await contactSheet(
  BEATS,
  async (t) => `${String(Math.min(FRAMES - 1, Math.round(t * FPS))).padStart(4, '0')}.jpg`,
);
await browser.close();

// Soundtrack and the video
const wav = join(work, 'soundtrack.wav');
const voice = clips.flatMap((c, k) => (c ? [{ t: BEATS[k].start + LEAD, samples: c.samples }] : []));
const voiceOn = useVoice && !noKey;
writeFileSync(wav, soundtrack({ duration: DURATION, cues: CUES, voice }));
const mp4 = join(outDir, meta.video);
execFileSync(ffmpeg, [
  '-y',
  '-loglevel',
  'error',
  '-framerate',
  String(FPS),
  '-i',
  join(work, '%04d.jpg'),
  '-i',
  wav,
  '-c:v',
  'libx264',
  '-preset',
  'slow',
  '-crf',
  '21',
  // Instagram's limits for a Reel it fetches: video up to 5 Mbps, audio 128 kbps.
  '-maxrate',
  '5M',
  '-bufsize',
  '10M',
  '-pix_fmt',
  'yuv420p',
  '-profile:v',
  'high',
  '-movflags',
  '+faststart',
  '-c:a',
  'aac',
  '-b:a',
  '128k',
  '-shortest',
  mp4,
]);
rmSync(work, { recursive: true, force: true });
console.log(`✓ ${named(mp4)} (${DURATION} s)`);
console.log(`✓ ${named(join(outDir, meta.poster))}`);
if (voiceOn)
  console.log(
    `  Voice: ${voiceCfg.voice_name || voiceCfg.voice_id}, ${voiceCfg.model || 'eleven_v4'}, ${voice.length} lines, the hook in ${hook.toFixed(1)} s; ${spent ? `${spent} characters used` : 'from the cache, no characters used'}${voiceNote ? `\n  Note: ${voiceNote}` : ''}`,
  );
else if (lines.some(Boolean))
  console.log(
    `  No voice: ${NO_VOICE ? '--no-voice' : S.voice === false ? 'reel.voice is false' : noKey ? `${noKey} (on your computer, set ELEVENLABS_API_KEY; in a cloud session, add the network secret for api.elevenlabs.io)` : 'no voice in content-pipeline/social/social.config.yaml'}. The Reel has its soundtrack only: the say lines were not spoken and there are no captions`,
  );
console.log(`  Contact sheet for the editor: ${sheetPng}`);
