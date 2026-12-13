// The Reel's soundtrack, synthesized: a warm pad that moves through F, C, Dm and Bb (one chord every
// 2 s) with a soft bass pluck on each chord, a light pulse under it at 120 beats a minute (a kick
// on the chord, a snap between, hats on the eighths) so the cut has something to move to, and the
// moments the picture marks (reel.html, CUES): a whoosh as one card pushes or wipes the last out,
// a swell and a hit when a verdict punches in, two soft notes when a message arrives, a quiet tick
// on each row, a thud when a stamp lands, and a phone buzzing while it rings. No samples, so nothing to license. With a voice (brand/voice.mjs),
// each line sits on top at its moment and the music drops under it while it speaks.
//
//   import { soundtrack } from './reel-audio.mjs';
//   writeFileSync('x.wav', soundtrack({ duration: 21, cues: [{ t: 0.7, type: 'ring', dur: 3 }] }));
//   soundtrack({ duration, cues, voice: [{ t: 0.3, samples }] })   // samples: mono Float32Array at 48 kHz

const SR = 48000;
const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, 'A#': 10 };
const midi = (name, octave) => 12 * (octave + 1) + NOTE[name];
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const CHORDS = [
  [midi('F', 4), midi('A', 4), midi('C', 5)],
  [midi('E', 4), midi('G', 4), midi('C', 5)],
  [midi('F', 4), midi('A', 4), midi('D', 5)],
  [midi('F', 4), midi('A#', 4), midi('D', 5)],
];
const ROOTS = [midi('F', 2), midi('C', 2), midi('D', 2), midi('A#', 1)];
const BAR = 2;
const TAU = 2 * Math.PI;

/** Deterministic noise, so a re-render sounds the same. */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 2147483648 - 1;
  };
}

export function soundtrack({ duration, cues = [], voice = [] } = {}) {
  const n = Math.floor(SR * duration);
  const L = new Float64Array(n),
    R = new Float64Array(n);
  const noise = rng(11);
  const pad = (chord, t, side) =>
    chord.reduce((sum, m, k) => {
      const f = hz(m),
        ph = (k + 1) * 0.7 + side * 0.4;
      return (
        sum +
        Math.sin(TAU * f * t + ph) * 0.5 +
        Math.sin(TAU * f * 2 * t + ph) * 0.18 +
        Math.sin(TAU * f * 3 * t) * 0.06
      );
    }, 0) / chord.length;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const bar = Math.floor(t / BAR),
      inBar = t - bar * BAR;
    const cur = CHORDS[bar % 4],
      prev = CHORDS[(bar + 3) % 4];
    const x = Math.min(1, inBar / 0.35); // crossfade into the new chord
    const tremolo = 1 + 0.12 * Math.sin(TAU * 0.45 * t);
    const bass = Math.sin(TAU * hz(ROOTS[bar % 4]) * t) * Math.exp(-1.6 * inBar) * 0.26;
    L[i] = ((1 - x) * pad(prev, t, 0) + x * pad(cur, t, 0)) * 0.2 * tremolo + bass;
    R[i] = ((1 - x) * pad(prev, t, 1) + x * pad(cur, t, 1)) * 0.2 * tremolo + bass;
  }
  /** Adds a sound of `len` seconds at second `t0`: f(seconds since t0) gives its sample. */
  const add = (t0, len, f) => {
    const i0 = Math.floor(t0 * SR);
    for (let i = 0; i < len * SR && i0 + i < n; i++) {
      if (i0 + i < 0) continue;
      const y = f(i / SR);
      L[i0 + i] += y;
      R[i0 + i] += y;
    }
  };
  // The pulse: quiet enough to sit under a voice, steady enough to cut to.
  const hiss = () => {
    let last = 0;
    return () => {
      const x = noise();
      const y = x - last; // a first difference keeps only the bright part of the noise
      last = x;
      return y * 0.5;
    };
  };
  for (let k = 0; k * 0.25 < duration; k++) {
    const t0 = k * 0.25;
    const step = k % 8; // eighths of a 2-second bar
    if (step === 0 || step === 4)
      add(t0, 0.3, (s) => Math.sin(TAU * (48 * s + (72 / 28) * (1 - Math.exp(-28 * s)))) * Math.exp(-9 * s) * 0.5);
    if (step === 2 || step === 6) {
      const h = hiss();
      add(t0, 0.12, (s) => h() * Math.exp(-42 * s) * 0.2 + Math.sin(TAU * 1900 * s) * Math.exp(-70 * s) * 0.025);
    }
    const h = hiss();
    add(t0, 0.05, (s) => h() * Math.exp(-110 * s) * (step % 2 ? 0.07 : 0.035));
  }
  for (const c of cues) {
    if (c.type === 'whoosh') {
      // Air moving past: noise through a filter that opens and closes with the push.
      let lp = 0;
      add(c.t, 0.44, (s) => {
        const x = Math.sin((Math.PI * s) / 0.44);
        lp += (0.03 + 0.5 * x * x) * (noise() - lp);
        return lp * x * x * 0.5;
      });
    } else if (c.type === 'riser') {
      // The breath before a punch-in: noise that brightens and swells into the hit.
      let lp = 0;
      add(c.t, 0.5, (s) => {
        const x = s / 0.5;
        lp += (0.02 + 0.6 * x * x) * (noise() - lp);
        return lp * x * x * 0.42;
      });
    } else if (c.type === 'ding') {
      // A message arriving: two soft notes, the second a fourth up.
      add(
        c.t,
        0.5,
        (s) =>
          Math.sin(TAU * 1046.5 * s) * Math.exp(-16 * s) * 0.16 +
          (s > 0.09 ? Math.sin(TAU * 1396.9 * (s - 0.09)) * Math.exp(-9 * (s - 0.09)) * 0.2 : 0),
      );
    } else if (c.type === 'hit') {
      const h = hiss();
      add(
        c.t,
        0.45,
        (s) =>
          Math.sin(TAU * (50 * s + (110 / 22) * (1 - Math.exp(-22 * s)))) * Math.exp(-8 * s) * 0.75 +
          h() * Math.exp(-30 * s) * 0.3,
      );
    } else if (c.type === 'cut')
      add(c.t, 0.12, (s) => noise() * Math.exp(-90 * s) * 0.1 + Math.sin(TAU * 1500 * s) * Math.exp(-70 * s) * 0.06);
    else if (c.type === 'tick')
      add(
        c.t,
        0.16,
        (s) => Math.sin(TAU * 880 * s) * Math.exp(-38 * s) * 0.12 + Math.sin(TAU * 1760 * s) * Math.exp(-60 * s) * 0.04,
      );
    else if (c.type === 'thud')
      add(
        c.t,
        0.4,
        (s) => Math.sin(TAU * (95 - 110 * s) * s) * Math.exp(-11 * s) * 0.7 + noise() * Math.exp(-55 * s) * 0.22,
      );
    else if (c.type === 'ring')
      // A phone on vibrate: a low buzz in bursts, in step with the picture's shake (0.72 s on, 0.53 off).
      add(c.t, c.dur ?? 2, (s) => {
        const burst = s % 1.25;
        if (burst > 0.72) return 0;
        const edge = Math.min(1, burst / 0.03) * Math.min(1, (0.72 - burst) / 0.05);
        const saw = 2 * ((150 * s) % 1) - 1;
        return (saw * 0.16 + Math.sin(TAU * 300 * s) * 0.1) * (0.75 + 0.25 * Math.sin(TAU * 27 * s)) * edge;
      });
  }
  // The bed (music and cues): faded in and out, and brought to a steady level.
  let peak = 0;
  for (let i = 0; i < n; i++) {
    const env = Math.min(1, i / SR / 0.5) * Math.min(1, (duration - i / SR) / 1.6);
    L[i] *= env;
    R[i] *= env;
    peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  }
  let g = peak ? 0.7 / peak : 1;
  if (voice.length) {
    // While a line is spoken the bed drops to a third, easing down just before and back up after.
    const target = new Float32Array(n).fill(1);
    for (const v of voice) {
      const a = Math.max(0, Math.floor((v.t - 0.12) * SR)),
        b = Math.min(n, Math.floor((v.t + v.samples.length / SR + 0.2) * SR));
      for (let i = a; i < b; i++) target[i] = 0.3;
    }
    const k = 1 - Math.exp(-1 / (0.09 * SR));
    let duck = 1;
    const vpeak = Math.max(1e-6, ...voice.map((v) => v.samples.reduce((m, x) => Math.max(m, Math.abs(x)), 0)));
    const vg = 0.92 / vpeak;
    for (let i = 0; i < n; i++) {
      duck += (target[i] - duck) * k;
      L[i] *= g * 0.8 * duck;
      R[i] *= g * 0.8 * duck;
    }
    for (const v of voice) {
      const i0 = Math.floor(v.t * SR);
      for (let i = 0; i < v.samples.length && i0 + i < n; i++) {
        L[i0 + i] += v.samples[i] * vg;
        R[i0 + i] += v.samples[i] * vg;
      }
    }
    peak = 0;
    for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
    g = peak > 0.97 ? 0.97 / peak : 1;
  }
  const buf = Buffer.alloc(44 + n * 4);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + n * 4, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) {
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * g)) * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * g)) * 32767), 46 + i * 4);
  }
  return buf;
}
