import React from "react";
import { Composition, Folder } from "remotion";
import { durationOf, sceneId, SceneView, TOTAL_DURATION, Wrapped } from "./Wrapped";
import { scenes } from "./data";
import { FPS, H, W } from "./theme";

// "Wrapped" is the full video. Each scene is also registered alone (folder
// "Scenes") so you can preview and render stills of a single slide.
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Wrapped" component={Wrapped} width={W} height={H} fps={FPS} durationInFrames={TOTAL_DURATION} />
    <Folder name="Scenes">
      {scenes.map((s, i) => (
        <Composition
          key={sceneId(s, i)}
          id={sceneId(s, i)}
          component={() => <SceneView data={s} />}
          width={W}
          height={H}
          fps={FPS}
          durationInFrames={durationOf(s)}
        />
      ))}
    </Folder>
  </>
);
