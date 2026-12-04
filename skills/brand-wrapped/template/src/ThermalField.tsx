import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

// Liquid "thermal" field: color bands warped by noise, computed at low
// resolution and upscaled with blur. Deterministic per frame (render-safe).

const RW = 144;
const RH = 256;
const ASP = RW / RH;

const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const noise = (x: number, y: number) => {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const luts = new Map<string, Uint8ClampedArray>();
const lut = (stops: string[]) => {
  const key = stops.join();
  const cached = luts.get(key);
  if (cached) return cached;
  const rgb = stops.map(hex);
  const out = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) {
    const p = (i / 255) * (rgb.length - 1);
    const j = Math.min(rgb.length - 2, Math.floor(p));
    const f = p - j;
    for (let c = 0; c < 3; c++) out[i * 3 + c] = rgb[j][c] + (rgb[j + 1][c] - rgb[j][c]) * f;
  }
  luts.set(key, out);
  return out;
};

export const smoothstep = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

// Mask: 1 shows the field, 0 leaves black. x and y go from 0 to 1.
export type Mask = (x: number, y: number) => number;

// Black horizontal band between y0 and y1 (the text area).
export const blackBand =
  (y0: number, y1: number, edge = 0.12): Mask =>
  (_x, y) =>
    1 - smoothstep(y0 - edge, y0, y) * (1 - smoothstep(y1, y1 + edge, y));

export const ThermalField: React.FC<{
  palette: string[];
  mode?: "waves" | "rings";
  angle?: number; // degrees, waves mode
  freq?: number;
  speed?: number;
  warp?: number;
  scale?: number;
  center?: [number, number]; // rings mode, 0..1
  mask?: Mask;
  intensity?: number;
  seed?: number;
  blur?: number;
  style?: React.CSSProperties;
}> = ({
  palette,
  mode = "waves",
  angle = -35,
  freq = 3.2,
  speed = 0.35,
  warp = 0.7,
  scale = 1,
  center = [0.5, 0.5],
  mask,
  intensity = 1,
  seed = 0,
  blur = 7,
  style,
}) => {
  const frame = useCurrentFrame();
  const ref = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const img = ctx.createImageData(RW, RH);
    const px = img.data;
    const colors = lut(palette);
    const t = frame / 30;
    const a = (angle * Math.PI) / 180;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const cx = center[0] * ASP;
    const cy = center[1];
    const f = 2.2 * scale;

    for (let j = 0; j < RH; j++) {
      const y = j / RH;
      for (let i = 0; i < RW; i++) {
        const x = (i / RW) * ASP;
        const wx = (noise(x * f + seed, y * f + t * 0.25) - 0.5) * warp;
        const wy = (noise(x * f + 5.2, y * f - t * 0.2 + seed) - 0.5) * warp;
        let u: number;
        if (mode === "waves") {
          u = ((x + wx) * ca + (y + wy) * sa) * freq + 0.18 * Math.sin((y + wy) * 6 + t * 1.3) - t * speed;
        } else {
          const dx = x + wx * 0.5 - cx;
          const dy = y + wy * 0.5 - cy;
          u = Math.sqrt(dx * dx + dy * dy) * freq - t * speed;
        }
        let v = 0.5 + 0.5 * Math.sin(u * 6.2832);
        v = Math.pow(v, 1.25);
        v *= (mask ? mask(i / RW, y) : 1) * intensity;
        const k = Math.max(0, Math.min(255, (v * 255) | 0)) * 3;
        const o = (j * RW + i) * 4;
        px[o] = colors[k];
        px[o + 1] = colors[k + 1];
        px[o + 2] = colors[k + 2];
        px[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", ...style }}>
      <canvas
        ref={ref}
        width={RW}
        height={RH}
        style={{ width: "100%", height: "100%", filter: `blur(${blur}px)`, transform: "scale(1.04)" }}
      />
    </AbsoluteFill>
  );
};
