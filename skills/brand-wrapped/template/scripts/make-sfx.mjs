// Synthesizes the six non-Kenney sound effects (whoosh, swoosh_down, riser,
// subhit, shimmer, pop) into public/sfx. Original code, no samples: CC0.
// Usage: node scripts/make-sfx.mjs
import { writeFileSync, mkdirSync } from "node:fs";

const SR = 44100;
const out = new URL("../public/sfx/", import.meta.url);
mkdirSync(out, { recursive: true });

let seed = 1;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;

const wav = (name, seconds, fn) => {
  const n = Math.floor(SR * seconds);
  const pcm = new Int16Array(n);
  let peak = 0;
  const raw = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    raw[i] = fn(i / SR, i / n);
    peak = Math.max(peak, Math.abs(raw[i]));
  }
  for (let i = 0; i < n; i++) pcm[i] = Math.round((raw[i] / (peak || 1)) * 0.9 * 32767);
  const buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + n * 2, 4);
  buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(n * 2, 40);
  Buffer.from(pcm.buffer).copy(buf, 44);
  writeFileSync(new URL(name, out), buf);
  console.log("wrote", name);
};

// Noise through a one-pole low-pass whose cutoff sweeps from `a` to `b`.
const sweep = (a, b, env) => {
  let y = 0;
  return (t, p) => {
    const fc = a + (b - a) * p;
    const k = 1 - Math.exp((-2 * Math.PI * fc) / SR);
    y += k * (rnd() - y);
    return y * env(p);
  };
};
const bell = (p) => Math.sin(Math.PI * p) ** 2;

wav("whoosh.wav", 0.6, sweep(300, 5000, bell));
wav("swoosh_down.wav", 0.85, sweep(6000, 250, (p) => (1 - p) ** 1.5 * Math.min(1, p * 20)));
{
  const s = sweep(200, 3000, (p) => p ** 2);
  wav("riser.wav", 3, (t, p) => s(t, p) * 0.7 + Math.sin(2 * Math.PI * (200 + 1800 * p * p) * t) * 0.3 * p);
}
wav("subhit.wav", 1.4, (t) => Math.sin(2 * Math.PI * (38 + 40 * Math.exp(-t * 9)) * t) * Math.exp(-t * 2.6));
wav("shimmer.wav", 1.6, (t, p) => {
  let v = 0;
  for (const f of [1760, 2349, 2637, 3520, 4186]) v += Math.sin(2 * Math.PI * f * t) * (0.6 + 0.4 * Math.sin(2 * Math.PI * 7 * t + f));
  return v * Math.sin(Math.PI * Math.min(1, p * 1.0)) * Math.exp(-t * 2);
});
wav("pop.wav", 0.22, (t) => Math.sin(2 * Math.PI * (160 + 520 * Math.exp(-t * 40)) * t) * Math.exp(-t * 22));
