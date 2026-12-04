import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { smoothstep, ThermalField } from "../ThermalField";
import { brand } from "../brand";
import { color, themes, type } from "../theme";
import { Reveal, Sfx, Stage, Wordmark } from "../ui";
import type { OpenerScene } from "../types";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SWAP = 52;

// The field is born from a point, the black lockup appears on it, then the
// field recedes and the headline enters in the corner.
export const Opener: React.FC<{ data: OpenerScene }> = ({ data }) => {
  const frame = useCurrentFrame();
  const theme = themes[data.theme ?? "violet"];

  const radius = interpolate(frame, [0, 16], [0.05, 2.2], { ...clamp, easing: Easing.in(Easing.quad) });
  const shadow = interpolate(frame, [SWAP - 4, SWAP + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  const mask = (x: number, y: number) => {
    const dx = (x - 0.78) * 0.5625;
    const dy = y - 0.5;
    const born = 1 - smoothstep(radius - 0.1, radius, Math.sqrt(dx * dx + dy * dy));
    const d = Math.sqrt((x * 0.5625) ** 2 + (y * 0.85) ** 2);
    const corner = smoothstep(0.5 * shadow, 0.5 * shadow + 0.25, d) + (1 - shadow);
    return born * Math.min(1, corner);
  };

  const lockIn = interpolate(frame, [12, 20], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const lockOut = interpolate(frame, [SWAP - 6, SWAP], [0, 1], clamp);
  const lockScale = 1.12 - 0.12 * lockIn + lockOut * 0.1;

  const headline: React.CSSProperties = {
    ...type.wide,
    fontSize: 84,
    lineHeight: 1.02,
    color: theme.text,
    letterSpacing: "-0.02em",
  };

  return (
    <Stage>
      <ThermalField palette={theme.palette} angle={-38} freq={3} speed={0.6} warp={0.9} mask={mask} />

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 860,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 18,
          opacity: lockIn * (1 - lockOut),
          filter: `blur(${(1 - lockIn) * 10 + lockOut * 16}px)`,
          transform: `scale(${lockScale})`,
        }}
      >
        {brand.logo && <Wordmark tone="black" width={300} />}
        <div style={{ ...type.condensed, fontSize: 118, color: color.bg, letterSpacing: "-0.03em", transform: "skewX(-12deg)", lineHeight: 1 }}>
          {brand.logo ? brand.ui.wrapped : `${brand.name.toUpperCase()} ${brand.ui.wrapped}`}
        </div>
      </div>

      <div style={{ position: "absolute", left: 80, top: 190, width: 920 }}>
        <Reveal at={SWAP + 4}>
          <div style={headline}>{data.line1}</div>
        </Reveal>
        <Reveal at={SWAP + 12}>
          <div style={headline}>{data.line2}</div>
        </Reveal>
        <Reveal at={SWAP + 22} dy={0} style={{ marginTop: 34 }}>
          <svg width={150} height={30} viewBox="0 0 150 30">
            <path d="M2 15h140M128 3l14 12-14 12" stroke={theme.text} strokeWidth={4} fill="none" />
          </svg>
        </Reveal>
      </div>

      <Sfx sound="swoosh_down.wav" at={0} volume={0.55} />
      <Sfx sound="subhit.wav" at={12} volume={0.7} />
      <Sfx sound="shimmer.wav" at={13} volume={0.35} />
      <Sfx sound="whoosh.wav" at={SWAP - 6} volume={0.45} />
      <Sfx sound="pluck_001.ogg" at={SWAP + 4} volume={0.5} />
      <Sfx sound="pluck_002.ogg" at={SWAP + 12} volume={0.5} />
      <Sfx sound="click_002.ogg" at={SWAP + 22} volume={0.5} />
    </Stage>
  );
};
