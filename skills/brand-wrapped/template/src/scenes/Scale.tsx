import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { smoothstep, ThermalField } from "../ThermalField";
import { brand } from "../brand";
import { color, palettes, type } from "../theme";
import { BigNumber, Center, CountTicks, fmt, Reveal, Sfx, Stage, type Sound, useCount } from "../ui";
import type { ScaleScene, Silhouette, UnitKind } from "../types";

// One continuous shot: a stack of your unit (bottles, cups, boxes...) climbs,
// is compared with two landmarks, then zooms out beside a big goal (a
// mountain) that glows with the thermal field. All numbers derive from data.

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const svgUri = (s: string) => `url("data:image/svg+xml;utf8,${encodeURIComponent(s)}")`;

const SLOT = 120; // px per stacked unit
const GROUND = 1800;
const TOP = 1080; // where the stack top sits on screen while climbing
const HMAX = 9000; // px height of the stack at the end of the climb
const END = 270; // frame where the climb ends
const DROPS = 6; // units that fall one by one at the start

const gradient = `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="${color.salmon}"/><stop offset="0.45" stop-color="${color.lavender}"/>
  <stop offset="0.8" stop-color="${color.blue}"/><stop offset="1" stop-color="${color.lime}"/></linearGradient></defs>`;

// Holographic-gradient unit icons. All use a 64x120 viewBox.
const unitShapes: Record<UnitKind, string> = {
  bottle: `<path d="M27 3h10v7H27z" fill="${color.lavender}"/>
    <path d="M27 10h10v26c0 8 13 12 13 24v54a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V60c0-12 13-16 13-24z" fill="url(#g)"/>
    <path d="M20 64v46" stroke="#fff" stroke-opacity="0.7" stroke-width="4" stroke-linecap="round"/>`,
  can: `<rect x="14" y="10" width="36" height="104" rx="6" fill="url(#g)"/>
    <rect x="18" y="4" width="28" height="8" rx="3" fill="${color.lavender}"/>
    <path d="M20 22v82" stroke="#fff" stroke-opacity="0.7" stroke-width="4" stroke-linecap="round"/>`,
  box: `<rect x="6" y="30" width="52" height="84" rx="6" fill="url(#g)"/>
    <path d="M6 54h52" stroke="#fff" stroke-opacity="0.6" stroke-width="4"/>
    <path d="M18 40v10" stroke="#fff" stroke-opacity="0.7" stroke-width="4" stroke-linecap="round"/>`,
  dot: `<circle cx="32" cy="82" r="30" fill="url(#g)"/>
    <path d="M16 70a18 18 0 0 1 14-14" stroke="#fff" stroke-opacity="0.7" stroke-width="4" fill="none" stroke-linecap="round"/>`,
};

const unitIcon = (kind: UnitKind, w: number, h: number) =>
  svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 64 120">${gradient}${unitShapes[kind]}</svg>`);

const silhouettes: Record<Silhouette, { w: number; h: number; body: string }> = {
  statue: {
    w: 150,
    h: 200,
    body: `<circle cx="75" cy="22" r="11"/><path d="M8 40h134v12H92l-4 104H62L58 52H8z"/><rect x="52" y="156" width="46" height="34"/>`,
  },
  tower: {
    w: 180,
    h: 260,
    body: `<rect x="87" y="4" width="6" height="22"/><path d="M80 26h20l6 70H74z"/><path d="M64 96h52v10H64z"/><path d="M70 106h40l16 70H54z"/><path d="M44 176h92v10H44z"/><path d="M50 186h80l28 70h-34c-6-30-22-44-34-44s-28 14-34 44H22z"/>`,
  },
  skyscraper: {
    w: 150,
    h: 240,
    body: `<rect x="72" y="4" width="6" height="30"/><path d="M52 34h46v30H52z"/><path d="M40 64h70v40H40z"/><path d="M28 104h94v136H28z"/>`,
  },
};

const silhouette = (kind: Silhouette, fill: string) => {
  const s = silhouettes[kind];
  return svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${s.w}" height="${s.h}" viewBox="0 0 ${s.w} ${s.h}"><g fill="${fill}" fill-opacity="0.55">${s.body}</g></svg>`,
  );
};

const stackHeight = (f: number) => {
  if (f < 40) return interpolate(f, [0, 40], [0, DROPS * SLOT], clamp);
  return interpolate(f, [40, END - 10], [DROPS * SLOT, HMAX], { ...clamp, easing: Easing.inOut(Easing.cubic) });
};

const meters = (m: number) =>
  m < 10 ? m.toLocaleString(brand.locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : fmt(m);

// Text block of each phase, centered at the top.
const Phase: React.FC<{
  from: number;
  to: number;
  label: string;
  number?: React.ReactNode;
  name: string;
  caption: string;
  accent: string;
}> = ({ from, to, label, number, name, caption, accent }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  const out = interpolate(frame, [to - 6, to], [0, 1], clamp);
  return (
    <div style={{ opacity: 1 - out, filter: `blur(${out * 14}px)` }}>
      <Center top={200}>
        <Reveal at={from}>
          <div style={{ ...type.wideMedium, fontSize: 48, color: accent }}>{label}</div>
        </Reveal>
        {number && <div style={{ marginTop: 18 }}>{number}</div>}
        <Reveal at={from + (number ? 32 : 6)}>
          <div style={{ ...type.wide, fontSize: 64, color: accent, marginTop: 14, letterSpacing: "-0.02em" }}>{name}</div>
        </Reveal>
        <Reveal at={from + (number ? 44 : 18)}>
          <div style={{ ...type.body, fontSize: 44, color: color.white, marginTop: 24, lineHeight: 1.3 }}>{caption}</div>
        </Reveal>
      </Center>
    </div>
  );
};

const CountPhase: React.FC<{ from: number; dur: number; value: number; suffix?: string; accent: string }> = ({
  from,
  dur,
  value,
  suffix = "",
  accent,
}) => {
  const n = useCount(value, from, dur);
  return (
    <Reveal at={from - 2} dur={6}>
      <BigNumber value={`${fmt(n)}${suffix}`} size={210} color={accent} />
    </Reveal>
  );
};

const Climb: React.FC<{ data: ScaleScene }> = ({ data }) => {
  const frame = useCurrentFrame();
  const totalM = data.total * data.unit.heightM;
  const h = stackHeight(frame);
  const cam = Math.max(0, h - (GROUND - TOP));
  const metersNow = interpolate(h, [0, DROPS * SLOT, HMAX], [0, data.unit.heightM * DROPS, totalM], clamp);

  const stacked = Math.floor(h / SLOT) * SLOT;
  const falling = (h % SLOT) / SLOT;
  const targetY = GROUND - stacked - SLOT;
  const fallingY = targetY - (1 - falling * falling) * 600;

  const side = (from: number, to: number) => interpolate(frame, [from, from + 10, to - 8, to], [0, 1, 1, 0], clamp);

  // Particles that drift down with the camera (sense of climbing).
  const particles = Array.from({ length: 40 }).map((_, i) => {
    const x = (i * 263) % 1080;
    const y = ((((i * 617) % 1920) + cam * (0.4 + (i % 3) * 0.2)) % 1920 + 1920) % 1920;
    return <circle key={i} cx={x} cy={y} r={2 + (i % 3)} fill={color.lavender} opacity={0.35} />;
  });

  const [r1, r2] = data.refs;
  const sil = [
    { img: silhouette(r1.silhouette, color.lavender), left: 110, s: silhouettes[r1.silhouette], op: side(90, 180) },
    { img: silhouette(r2.silhouette, color.salmon), left: 790, s: silhouettes[r2.silhouette], op: side(180, END) },
  ];

  return (
    <AbsoluteFill>
      <ThermalField
        palette={palettes.violet}
        angle={90}
        freq={4}
        speed={0.3 + Math.min(1.2, cam / 3000)}
        mask={(_x, y) => smoothstep(0.55, 0.85, y)}
      />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {particles}
      </svg>

      {sil.map((c) => (
        <div
          key={c.left}
          style={{
            position: "absolute",
            left: c.left,
            width: c.s.w,
            top: 760,
            height: Math.min(1920, GROUND + cam) - 760,
            backgroundImage: c.img,
            backgroundPosition: `0px ${cam}px`,
            opacity: c.op,
            maskImage: "linear-gradient(transparent, black 30%)",
          }}
        />
      ))}

      <AbsoluteFill style={{ transform: `translateY(${cam}px)` }}>
        <div
          style={{
            position: "absolute",
            left: 540 - 32,
            width: 64,
            top: GROUND - stacked,
            height: stacked,
            backgroundImage: unitIcon(data.unit.kind, 64, SLOT),
            backgroundPosition: "bottom",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 540 - 32,
            top: fallingY,
            width: 64,
            height: SLOT,
            backgroundImage: unitIcon(data.unit.kind, 64, SLOT),
            transform: `rotate(${(1 - falling) * 20}deg)`,
          }}
        />
      </AbsoluteFill>

      {/* Altimeter */}
      <div style={{ position: "absolute", left: 600, top: Math.max(GROUND - stacked, TOP) - 30, display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 40, height: 3, background: color.lavender }} />
        <div style={{ ...type.wide, fontSize: 48, color: color.lavender, fontVariantNumeric: "tabular-nums" }}>{meters(metersNow)} m</div>
      </div>

      <Phase from={0} to={88} label={data.stack.label} name={data.stack.name} caption={data.stack.caption} accent={color.lavender} />
      <Phase
        from={90}
        to={178}
        label={r1.label}
        number={<CountPhase from={94} dur={28} value={Math.round(totalM / r1.heightM)} accent={color.lavender} />}
        name={r1.plural}
        caption={r1.caption}
        accent={color.lavender}
      />
      <Phase
        from={180}
        to={END}
        label={r2.label}
        number={<CountPhase from={184} dur={24} value={Math.round(totalM / r2.heightM)} accent={color.salmon} />}
        name={r2.plural}
        caption={r2.caption}
        accent={color.salmon}
      />
    </AbsoluteFill>
  );
};

// Goal: mountain cut-out over the thermal field.
const BASE = 1800;
const PEAK_Y = 860;
const PEAK_X = 740;
const STACK_X = 190;
const MOUNTAIN = `polygon(30.5% 100%, 48% 76%, 55% 79%, ${(PEAK_X / 1080) * 100}% ${(PEAK_Y / 1920) * 100}%, 83% 60%, 91% 57%, 109% 100%)`;

const Summit: React.FC<{ data: ScaleScene }> = ({ data }) => {
  const frame = useCurrentFrame();
  const g = frame - END;
  const totalM = data.total * data.unit.heightM;
  const frac = Math.min(0.97, Math.max(0.04, totalM / data.goal.heightM));
  const stackTop = BASE - frac * (BASE - PEAK_Y);
  const left = data.goal.heightM - totalM;

  const s = interpolate(g, [0, 34], [3.2, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const top = interpolate(g, [0, 40], [stackTop + 240, stackTop], { ...clamp, easing: Easing.out(Easing.quad) });
  const draw = interpolate(g, [42, 58], [0, 1], clamp);

  const vert = stackTop - PEAK_Y;
  const horiz = PEAK_X - STACK_X;
  const pV = Math.min(1, (draw * (vert + horiz)) / vert);
  const pH = Math.max(0, (draw * (vert + horiz) - vert) / horiz);

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: `${STACK_X}px ${stackTop}px` }}>
        <ThermalField
          palette={palettes.violet}
          mode="rings"
          center={[PEAK_X / 1080, PEAK_Y / 1920]}
          freq={4}
          speed={0.5}
          warp={0.35}
          style={{ clipPath: MOUNTAIN }}
        />
        <svg width={1080} height={1920} style={{ position: "absolute" }}>
          <line x1={STACK_X} y1={stackTop} x2={STACK_X} y2={stackTop - vert * pV} stroke={color.white} strokeWidth={4} strokeDasharray="12 12" />
          <line x1={STACK_X} y1={PEAK_Y} x2={STACK_X + horiz * pH} y2={PEAK_Y} stroke={color.white} strokeWidth={4} strokeDasharray="12 12" />
        </svg>
        <div
          style={{
            position: "absolute",
            left: STACK_X - 14,
            width: 28,
            top,
            height: BASE - top,
            backgroundImage: unitIcon(data.unit.kind, 28, 52),
            backgroundPosition: "bottom",
          }}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: BASE, height: 3, background: color.line }} />
      </AbsoluteFill>

      <div style={{ position: "absolute", left: 240, top: 1080, opacity: draw }}>
        <div style={{ ...type.body, fontSize: 44, color: color.gray }}>{brand.ui.remaining}</div>
        <div style={{ ...type.wide, fontSize: 76, color: color.white }}>
          {left >= 1000
            ? `${(left / 1000).toLocaleString(brand.locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} km`
            : `${fmt(left)} m`}
        </div>
      </div>

      <Center top={200}>
        <Reveal at={END + 4}>
          <div style={{ ...type.wideMedium, fontSize: 48, color: color.lime }}>{data.goal.label}</div>
        </Reveal>
        <div style={{ marginTop: 18 }}>
          <CountPhase from={END + 8} dur={36} value={Math.round(frac * 100)} suffix="%" accent={color.lime} />
        </div>
        <Reveal at={END + 44}>
          <div style={{ ...type.wide, fontSize: 64, color: color.lime, marginTop: 14 }}>{data.goal.name}</div>
        </Reveal>
      </Center>

      <Center top={1640}>
        <Reveal at={END + 60}>
          <div style={{ ...type.body, fontSize: 44, color: color.white, lineHeight: 1.3 }}>
            {data.goal.caption.split("**").map((p, i) =>
              i % 2 ? (
                <span key={i} style={{ ...type.bodyBold, color: color.lime }}>
                  {p}
                </span>
              ) : (
                <React.Fragment key={i}>{p}</React.Fragment>
              ),
            )}
          </div>
        </Reveal>
      </Center>
    </AbsoluteFill>
  );
};

export const Scale: React.FC<{ data: ScaleScene }> = ({ data }) => {
  const frame = useCurrentFrame();
  const glass: Sound[] = ["impactGlass_light_000.ogg", "impactGlass_light_002.ogg", "impactGlass_medium_001.ogg"];
  return (
    <Stage>
      {frame < END ? <Climb data={data} /> : <Summit data={data} />}

      {/* Phase 1: each unit that lands on the stack */}
      {Array.from({ length: DROPS }).map((_, i) => (
        <Sfx key={i} sound={glass[i % 3]} at={((i + 1) * 40) / DROPS} volume={0.45} />
      ))}
      <Sfx sound="pluck_001.ogg" at={0} volume={0.45} />
      <Sfx sound="pluck_002.ogg" at={6} volume={0.45} />
      <Sfx sound="click_003.ogg" at={18} volume={0.4} />
      <Sfx sound="riser.wav" at={40} volume={0.5} />
      {/* Fast units during the climb */}
      {Array.from({ length: 22 }).map((_, i) => (
        <Sfx key={`v${i}`} sound={i % 2 ? "glass_001.ogg" : "glass_002.ogg"} at={44 + i * 10} volume={0.16} />
      ))}

      {/* Reference 1 */}
      <Sfx sound="whoosh.wav" at={86} volume={0.4} />
      <Sfx sound="pluck_002.ogg" at={90} volume={0.45} />
      <CountTicks from={94} dur={28} n={12} />
      <Sfx sound="bong_001.ogg" at={122} volume={0.45} />
      <Sfx sound="pluck_001.ogg" at={122} volume={0.4} />
      <Sfx sound="click_002.ogg" at={134} volume={0.4} />

      {/* Reference 2 */}
      <Sfx sound="whoosh.wav" at={176} volume={0.4} />
      <Sfx sound="pluck_002.ogg" at={180} volume={0.45} />
      <CountTicks from={184} dur={24} n={10} />
      <Sfx sound="bong_001.ogg" at={208} volume={0.45} />
      <Sfx sound="pluck_001.ogg" at={212} volume={0.4} />
      <Sfx sound="click_002.ogg" at={224} volume={0.4} />

      {/* Goal */}
      <Sfx sound="swoosh_down.wav" at={END - 4} volume={0.6} />
      <Sfx sound="pluck_002.ogg" at={END + 4} volume={0.45} />
      <CountTicks from={END + 8} dur={36} n={14} />
      <Sfx sound="subhit.wav" at={END + 44} volume={0.75} />
      <Sfx sound="shimmer.wav" at={END + 44} volume={0.3} />
      <Sfx sound="select_004.ogg" at={END + 50} volume={0.35} />
      <Sfx sound="click_003.ogg" at={END + 60} volume={0.4} />
    </Stage>
  );
};
