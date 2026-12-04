import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import { StoryChrome } from "./StoryChrome";
import { Opener } from "./scenes/Opener";
import { NumberSlide } from "./scenes/NumberSlide";
import { Scale } from "./scenes/Scale";
import { Cut } from "./scenes/Cut";
import { TopList } from "./scenes/TopList";
import { ShareCard } from "./scenes/ShareCard";
import { Outro } from "./scenes/Outro";
import { scenes } from "./data";
import type { SceneData } from "./types";

// Frames at 30 fps. Hard cuts, like stories.
export const durationOf = (s: SceneData): number => {
  switch (s.kind) {
    case "opener":
      return 105;
    case "number":
      return s.question ? 135 : 105;
    case "scale":
      return 360;
    case "cut":
      return 45;
    case "top":
      return 120;
    case "share":
      return 120;
    case "outro":
      return 90;
  }
};

export const SceneView: React.FC<{ data: SceneData }> = ({ data }) => {
  switch (data.kind) {
    case "opener":
      return <Opener data={data} />;
    case "number":
      return <NumberSlide data={data} />;
    case "scale":
      return <Scale data={data} />;
    case "cut":
      return <Cut data={data} />;
    case "top":
      return <TopList data={data} />;
    case "share":
      return <ShareCard data={data} />;
    case "outro":
      return <Outro data={data} />;
  }
};

export const sceneId = (s: SceneData, i: number) => `${String(i + 1).padStart(2, "0")}-${s.kind}`;

const durations = scenes.map(durationOf);
const starts = durations.map((_, i) => durations.slice(0, i).reduce((a, b) => a + b, 0));
export const TOTAL_DURATION = durations.reduce((a, b) => a + b, 0);

// No story interface on the opener, the share card and the outro.
const hasChrome = (i: number) => !["opener", "share", "outro"].includes(scenes[i].kind);

export const Wrapped: React.FC = () => (
  <AbsoluteFill>
    <TransitionSeries>
      {scenes.map((s, i) => (
        <TransitionSeries.Sequence key={sceneId(s, i)} name={sceneId(s, i)} durationInFrames={durations[i]}>
          <SceneView data={s} />
        </TransitionSeries.Sequence>
      ))}
    </TransitionSeries>
    <StoryChrome starts={starts} durations={durations} visible={hasChrome} />
  </AbsoluteFill>
);
