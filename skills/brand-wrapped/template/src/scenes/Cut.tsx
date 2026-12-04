import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ThermalField } from "../ThermalField";
import { themes, type } from "../theme";
import { Center, Reveal, Sfx, Stage } from "../ui";
import type { CutScene } from "../types";

// Turn: the field closes into a thin strip and the text enters alone on black.
export const Cut: React.FC<{ data: CutScene }> = ({ data }) => {
  const frame = useCurrentFrame();
  const theme = themes[data.theme];
  const close = interpolate(frame, [0, 10], [0.5, 0], { extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  return (
    <Stage>
      <ThermalField palette={theme.palette} angle={0} freq={5} speed={1.2} mask={(_x, y) => (Math.abs(y - 0.5) < close ? 1 : 0)} />
      <Center top={850}>
        <Reveal at={8}>
          <div style={{ ...type.wide, fontSize: 84, color: theme.text, lineHeight: 1.08, letterSpacing: "-0.02em" }}>{data.text}</div>
        </Reveal>
      </Center>
      <Sfx sound="minimize_006.ogg" at={0} volume={0.5} />
      <Sfx sound="pluck_002.ogg" at={8} volume={0.5} />
    </Stage>
  );
};
