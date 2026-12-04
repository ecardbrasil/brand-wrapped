import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { smoothstep, ThermalField } from "../ThermalField";
import { color, themes, type, type ThemeName } from "../theme";
import { brand } from "../brand";
import { Reveal, Sfx, Stage } from "../ui";
import type { TopScene } from "../types";

// Ranked list: the highlight steps down line by line and the palette rotates.
const ORDER: ThemeName[] = ["salmon", "lime", "violet", "aqua"];
const LIST = 12; // frame where the rows start
const STEP = 6;
const HIGHLIGHT = 40; // first highlight
const SWITCH = 20; // frames per highlight

const Bars: React.FC<{ c: string }> = ({ c }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={40} height={40} viewBox="0 0 40 40">
      {[0, 1, 2].map((i) => {
        const h = 10 + Math.abs(Math.sin(frame / 4 + i * 1.7)) * 26;
        return <rect key={i} x={4 + i * 12} y={38 - h} width={7} height={h} fill={c} />;
      })}
    </svg>
  );
};

export const TopList: React.FC<{ data: TopScene }> = ({ data }) => {
  const frame = useCurrentFrame();
  const items = data.items;
  const active = Math.max(0, Math.min(items.length - 1, Math.floor((frame - HIGHLIGHT) / SWITCH)));
  const theme = themes[ORDER[frame < HIGHLIGHT ? 0 : active % ORDER.length]];

  const mask = (x: number, y: number) =>
    Math.max(smoothstep(1, 1.25, x * 0.4 + (1 - y) * 0.9), smoothstep(1, 1.25, (1 - x) * 0.4 + y * 0.9));

  return (
    <Stage>
      <ThermalField palette={theme.palette} angle={-30} freq={3} speed={0.5} mask={mask} />

      <div style={{ position: "absolute", left: 110, right: 110, top: 470 }}>
        <Reveal at={0}>
          <div style={{ ...type.wide, fontSize: 50, color: theme.text, textAlign: "center", marginBottom: 40 }}>{data.title}</div>
        </Reveal>
        {items.map((it, i) => {
          const hot = frame >= HIGHLIGHT && i === active;
          const enter = interpolate(frame, [LIST + i * STEP, LIST + i * STEP + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div
              key={it.name}
              style={{
                opacity: enter,
                transform: `translateY(${(1 - enter) * 30}px)`,
                filter: `blur(${(1 - enter) * 10}px)`,
                borderTop: `2px solid ${color.line}`,
                borderBottom: i === items.length - 1 ? `2px solid ${color.line}` : undefined,
                padding: hot ? "34px 0" : "26px 0",
                display: "flex",
                alignItems: "center",
                gap: 26,
              }}
            >
              <div style={{ ...type.body, fontSize: 44, color: hot ? color.white : theme.text, width: 34 }}>{i + 1}</div>
              <div style={{ flex: 1 }}>
                <div style={{ ...type.wide, fontSize: hot ? 66 : 58, color: hot ? color.white : theme.text, letterSpacing: "-0.02em", lineHeight: 1.05 }}>
                  {it.name}
                </div>
                {hot && <div style={{ ...type.body, fontSize: 32, color: color.gray, marginTop: 8 }}>{it.count} {data.countLabel}</div>}
              </div>
              {hot ? (
                <Bars c={color.white} />
              ) : (
                <svg width={30} height={34} viewBox="0 0 30 34">
                  <path d="M2 2l26 15L2 32z" fill={theme.text} />
                </svg>
              )}
            </div>
          );
        })}
      </div>

      <Reveal at={LIST + 30} style={{ position: "absolute", left: 0, right: 0, top: 1540, display: "flex", justifyContent: "center" }}>
        <div style={{ ...type.bodyBold, fontSize: 38, color: color.bg, background: color.white, borderRadius: 999, padding: "22px 52px" }}>
          {brand.ui.share}
        </div>
      </Reveal>

      <Sfx sound="pluck_001.ogg" at={0} volume={0.45} />
      {items.map((_, i) => (
        <Sfx key={i} sound="select_002.ogg" at={LIST + i * STEP} volume={0.35} />
      ))}
      <Sfx sound="click_002.ogg" at={LIST + 30} volume={0.4} />
      {items.map((_, i) => (
        <Sfx key={`h${i}`} sound="toggle_002.ogg" at={HIGHLIGHT + i * SWITCH} volume={0.4} />
      ))}
    </Stage>
  );
};
