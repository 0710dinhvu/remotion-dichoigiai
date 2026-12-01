import React from "react";
import { Composition } from "remotion";
import { Phan3Video } from "./Phan3Video";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data/timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Phan3Vertical"
      component={Phan3Video}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
