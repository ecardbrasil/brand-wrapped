import React from "react";
import { smoothstep, ThermalField } from "../ThermalField";
import { brand } from "../brand";
import { color, palettes, type } from "../theme";
import { Center, Reveal, Sfx, Stage, Wordmark } from "../ui";
import type { OutroScene } from "../types";

// Closing screen: rings at the top with the brand inside, wide lavender title,
// site and a small disclaimer.
export const Outro: React.FC<{ data: OutroScene }> = ({ data }) => {
  const title: React.CSSProperties = { ...type.wide, fontSize: 112, color: color.lavender, lineHeight: 1.04, letterSpacing: "-0.02em" };
  return (
    <Stage>
      <ThermalField
        palette={palettes.violet}
        mode="rings"
        center={[0.5, 0.02]}
        freq={4.2}
        speed={0.7}
        warp={0.3}
        mask={(_x, y) => 1 - smoothstep(0.22, 0.42, y)}
      />
      <Reveal at={4} style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", justifyContent: "center" }}>
        <Wordmark tone="black" width={280} />
      </Reveal>

      <Center top={820}>
        <Reveal at={10}>
          <div style={title}>{data.line1}</div>
        </Reveal>
        <Reveal at={18}>
          <div style={title}>{data.line2}</div>
        </Reveal>
        <Reveal at={30}>
          <div style={{ ...type.wideMedium, fontSize: 56, color: color.lavender, marginTop: 70 }}>{data.site || brand.site}</div>
        </Reveal>
        {data.disclaimer && (
          <Reveal at={38}>
            <div style={{ ...type.body, fontSize: 44, color: color.white, marginTop: 26 }}>{data.disclaimer}</div>
          </Reveal>
        )}
      </Center>

      <Sfx sound="swoosh_down.wav" at={0} volume={0.5} />
      <Sfx sound="pluck_001.ogg" at={4} volume={0.4} />
      <Sfx sound="subhit.wav" at={10} volume={0.7} />
      <Sfx sound="pluck_002.ogg" at={18} volume={0.45} />
      <Sfx sound="click_002.ogg" at={30} volume={0.4} />
      <Sfx sound="click_003.ogg" at={38} volume={0.35} />
      <Sfx sound="shimmer.wav" at={40} volume={0.35} />
    </Stage>
  );
};
