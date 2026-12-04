import React from "react";
import { useCurrentFrame } from "remotion";
import { blackBand, ThermalField } from "../ThermalField";
import { color, themes, type } from "../theme";
import { BigNumber, Center, CountTicks, fmt, Reveal, RichText, Sfx, Stage, useCount, usePop } from "../ui";
import type { NumberScene } from "../types";

// Number slide: rings above and below, label, giant number, name and caption
// in the black center band.
export const NumberSlide: React.FC<{ data: NumberScene }> = ({ data }) => {
  const frame = useCurrentFrame();
  const theme = themes[data.theme];
  const P = data.question ? 30 : 0; // delay when there is a setup question
  const START = P + 8;
  const DUR = 40;
  const HIT = START + DUR;

  const n = useCount(data.value, START, DUR);
  const hit = usePop(HIT, 9);
  const scale = frame < HIT ? 1 : 1 + (1 - hit) * 0.08;
  const ring = frame < HIT ? 0 : Math.min(1, (frame - HIT) / 18);

  return (
    <Stage>
      <ThermalField
        palette={theme.palette}
        mode="rings"
        center={[0.5, 0.5]}
        freq={3.4}
        speed={0.5 + ring * 0.4}
        warp={0.45}
        mask={blackBand(0.27, 0.73, 0.1)}
      />

      {data.question && frame < P + 4 && (
        <Center top={860}>
          <Reveal at={0}>
            <div style={{ ...type.wide, fontSize: 104, color: theme.text, letterSpacing: "-0.02em" }}>{data.question}</div>
          </Reveal>
        </Center>
      )}

      {frame >= P && (
        <Center top={600}>
          <Reveal at={P}>
            <div style={{ ...type.wide, fontSize: 60, color: theme.text, letterSpacing: "-0.02em", lineHeight: 1.1 }}>{data.label}</div>
          </Reveal>
          <div style={{ marginTop: 34, transform: `scale(${scale})` }}>
            <Reveal at={START} dur={6}>
              <BigNumber value={fmt(n)} size={data.size ?? 200} color={theme.text} />
            </Reveal>
          </div>
          <Reveal at={HIT + 2}>
            <div style={{ ...type.wide, fontSize: 64, color: theme.text, letterSpacing: "-0.02em", marginTop: 26 }}>{data.name}</div>
          </Reveal>
          <Reveal at={HIT + 12}>
            <div style={{ ...type.body, fontSize: 44, color: color.white, lineHeight: 1.3, marginTop: 40, maxWidth: 860 }}>
              <RichText text={data.caption} accent={theme.text} />
            </div>
          </Reveal>
          {data.extra && (
            <Reveal at={HIT + 34}>
              <div style={{ ...type.bodyBold, fontSize: 44, color: theme.text, marginTop: 16 }}>{data.extra}</div>
            </Reveal>
          )}
        </Center>
      )}

      {data.question && <Sfx sound="pluck_001.ogg" at={0} volume={0.5} />}
      {data.question && <Sfx sound="whoosh.wav" at={P - 4} volume={0.4} />}
      <Sfx sound="pluck_002.ogg" at={P} volume={0.5} />
      <Sfx sound="select_002.ogg" at={START} volume={0.35} />
      <CountTicks from={START} dur={DUR} />
      <Sfx sound="subhit.wav" at={HIT} volume={0.75} />
      <Sfx sound="shimmer.wav" at={HIT} volume={0.3} />
      <Sfx sound="pluck_001.ogg" at={HIT + 2} volume={0.45} />
      <Sfx sound="click_003.ogg" at={HIT + 12} volume={0.4} />
      {data.extra && <Sfx sound="pop.wav" at={HIT + 34} volume={0.6} />}
    </Stage>
  );
};
