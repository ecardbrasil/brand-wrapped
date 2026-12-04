import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { smoothstep, ThermalField } from "../ThermalField";
import { brand } from "../brand";
import { color, themes, type } from "../theme";
import { Reveal, Sfx, Stage, Wordmark } from "../ui";
import type { ShareScene } from "../types";

// Share card: square photo (or a field) over the thermal gradient, two lists,
// two highlights and a footer with the brand and site.
const LIST = 26;

export const ShareCard: React.FC<{ data: ShareScene }> = ({ data }) => {
  const frame = useCurrentFrame();
  const theme = themes[data.theme];
  const photo = interpolate(frame, [4, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flash = interpolate(frame, [96, 98, 108], [0, 0.6, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const column = (title: string, items: string[], left: number, delay: number) => (
    <div style={{ position: "absolute", left, top: 1000, width: 440 }}>
      <Reveal at={LIST + delay}>
        <div style={{ ...type.body, fontSize: 36, color: theme.text }}>{title}</div>
      </Reveal>
      {items.map((t, i) => (
        <Reveal key={t} at={LIST + delay + 4 + i * 4}>
          <div style={{ ...type.bodyBold, fontSize: 42, color: theme.text, marginTop: 12, whiteSpace: "nowrap" }}>
            {i + 1}&nbsp;&nbsp;{t}
          </div>
        </Reveal>
      ))}
    </div>
  );

  return (
    <Stage bg={color.card}>
      <ThermalField palette={theme.palette} angle={-20} freq={2.6} speed={0.45} warp={0.9} mask={(_x, y) => 1 - smoothstep(0.36, 0.46, y)} />

      <div
        style={{
          position: "absolute",
          left: 160,
          top: 130,
          width: 760,
          height: 760,
          overflow: "hidden",
          opacity: photo,
          transform: `scale(${0.92 + photo * 0.08})`,
          filter: `blur(${(1 - photo) * 12}px)`,
          background: color.bg,
        }}
      >
        {brand.photo ? (
          <Img src={staticFile(brand.photo)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <ThermalField palette={theme.palette} mode="rings" freq={3} speed={0.5} seed={3} />
        )}
      </div>

      {column(data.leftTitle, data.left, 90, 0)}
      {column(data.rightTitle, data.right, 560, 8)}

      <div style={{ position: "absolute", left: 90, top: 1440 }}>
        <Reveal at={LIST + 34}>
          <div style={{ ...type.body, fontSize: 36, color: theme.text }}>{data.stat1.label}</div>
          <div style={{ ...type.wide, fontSize: 76, color: theme.text, marginTop: 6 }}>{data.stat1.value}</div>
        </Reveal>
      </div>
      <div style={{ position: "absolute", left: 560, top: 1440 }}>
        <Reveal at={LIST + 40}>
          <div style={{ ...type.body, fontSize: 36, color: theme.text }}>{data.stat2.label}</div>
          <div style={{ ...type.wide, fontSize: 60, color: theme.text, marginTop: 6, lineHeight: 1.05 }}>{data.stat2.value}</div>
        </Reveal>
      </div>

      <Reveal at={LIST + 50} style={{ position: "absolute", left: 90, right: 90, top: 1700, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Wordmark tone="white" width={brand.logo ? 230 : 150} />
        <div style={{ ...type.wide, fontSize: 40, color: theme.text }}>{brand.site.toUpperCase()}</div>
      </Reveal>

      <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: flash }} />

      <Sfx sound="maximize_006.ogg" at={2} volume={0.45} />
      <Sfx sound="pop.wav" at={4} volume={0.55} />
      {[0, 8].map((a) => (
        <React.Fragment key={a}>
          <Sfx sound="pluck_001.ogg" at={LIST + a} volume={0.35} />
          {[0, 1, 2, 3].map((i) => (
            <Sfx key={i} sound="select_004.ogg" at={LIST + a + 4 + i * 4} volume={0.22} />
          ))}
        </React.Fragment>
      ))}
      <Sfx sound="pluck_002.ogg" at={LIST + 34} volume={0.45} />
      <Sfx sound="pluck_002.ogg" at={LIST + 40} volume={0.45} />
      <Sfx sound="click_003.ogg" at={LIST + 50} volume={0.4} />
      <Sfx sound="confirmation_002.ogg" at={96} volume={0.4} />
    </Stage>
  );
};
