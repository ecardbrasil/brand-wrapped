import React from "react";
import {
  AbsoluteFill,
  Easing,
  Html5Audio,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { brand } from "./brand";
import { color, type } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const fmt = (n: number) => Math.round(n).toLocaleString(brand.locale);

const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

// Count-up that decelerates at the end.
export const useCount = (to: number, from: number, dur: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [from, from + dur], [0, to], { ...clamp, easing: easeOut });
};

export const usePop = (delay: number, damping = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, mass: 0.6 } });
};

// Sound effects: files in public/sfx (Kenney "Interface Sounds" and
// "Impact Sounds", CC0, plus six synthesized by scripts/make-sfx.mjs).
export type Sound =
  | "tick_001.ogg"
  | "tick_002.ogg"
  | "tick_004.ogg"
  | "click_002.ogg"
  | "click_003.ogg"
  | "pluck_001.ogg"
  | "pluck_002.ogg"
  | "select_002.ogg"
  | "select_004.ogg"
  | "glass_001.ogg"
  | "glass_002.ogg"
  | "glass_004.ogg"
  | "drop_002.ogg"
  | "drop_003.ogg"
  | "bong_001.ogg"
  | "confirmation_002.ogg"
  | "maximize_006.ogg"
  | "minimize_006.ogg"
  | "toggle_002.ogg"
  | "impactGlass_light_000.ogg"
  | "impactGlass_light_002.ogg"
  | "impactGlass_medium_001.ogg"
  | "impactGlass_heavy_000.ogg"
  | "whoosh.wav"
  | "swoosh_down.wav"
  | "riser.wav"
  | "subhit.wav"
  | "shimmer.wav"
  | "pop.wav";

export const Sfx: React.FC<{ sound: Sound; at: number; volume?: number }> = ({ sound, at, volume = 0.5 }) => (
  <Sequence from={Math.max(0, Math.round(at))} layout="none" name={sound}>
    <Html5Audio src={staticFile(`sfx/${sound}`)} volume={volume} />
  </Sequence>
);

// Count ticks spaced to match the number's deceleration.
export const CountTicks: React.FC<{ from: number; dur: number; n?: number; volume?: number }> = ({
  from,
  dur,
  n = 16,
  volume = 0.35,
}) => {
  const sounds: Sound[] = ["tick_001.ogg", "tick_002.ogg", "tick_004.ogg"];
  const frames = new Set<number>();
  for (let k = 1; k <= n; k++) {
    const x = 1 - Math.cbrt(1 - k / n); // inverse of easeOut
    frames.add(Math.round(from + dur * x));
  }
  return (
    <>
      {[...frames].map((f, i) => (
        <Sfx key={f} sound={sounds[i % 3]} at={f} volume={volume * (0.6 + 0.4 * (i / frames.size))} />
      ))}
    </>
  );
};

// Blur-in entrance.
export const Reveal: React.FC<{
  at: number;
  dur?: number;
  dy?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ at, dur = 10, dy = 24, style, children }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ opacity: p, filter: `blur(${(1 - p) * 14}px)`, transform: `translateY(${(1 - p) * dy}px)`, ...style }}>
      {children}
    </div>
  );
};

export const Stage: React.FC<{ children?: React.ReactNode; bg?: string }> = ({ children, bg = color.bg }) => (
  <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden", ...type.body, color: color.white }}>
    {children}
  </AbsoluteFill>
);

// Centered block: label, number, name, caption.
export const Center: React.FC<{ top: number; children: React.ReactNode }> = ({ top, children }) => (
  <div
    style={{
      position: "absolute",
      left: 90,
      right: 90,
      top,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
    }}
  >
    {children}
  </div>
);

export const BigNumber: React.FC<{ value: string; size: number; color: string }> = ({ value, size, color: c }) => (
  <div
    style={{
      ...type.wide,
      fontSize: size,
      lineHeight: 1,
      letterSpacing: "-0.04em",
      color: c,
      fontVariantNumeric: "tabular-nums",
      whiteSpace: "nowrap",
    }}
  >
    {value}
  </div>
);

// Caption with **bold** spans in the accent color.
export const RichText: React.FC<{ text: string; accent: string }> = ({ text, accent }) => (
  <>
    {text.split("**").map((part, i) =>
      i % 2 ? (
        <span key={i} style={{ ...type.bodyBold, color: accent }}>
          {part}
        </span>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      ),
    )}
  </>
);

// Brand wordmark: PNG from public/brand when brand.logo is true, else text.
export const Wordmark: React.FC<{ tone: "white" | "black"; width: number }> = ({ tone, width }) =>
  brand.logo ? (
    <Img src={staticFile(`brand/wordmark-${tone}.png`)} style={{ width }} />
  ) : (
    <div
      style={{
        ...type.wide,
        fontSize: width * 0.2,
        letterSpacing: "-0.03em",
        lineHeight: 1,
        color: tone === "white" ? color.white : color.bg,
        whiteSpace: "nowrap",
      }}
    >
      {brand.name.toUpperCase()}
    </div>
  );
