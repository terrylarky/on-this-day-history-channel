import React from "react";
import { Composition } from "remotion";
import { OnThisDay, OnThisDayProps } from "./OnThisDay";
import defaultProps from "./data/may-11.json";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="OnThisDay"
      component={OnThisDay}
      durationInFrames={1800} // 60 seconds at 30fps
      fps={30}
      width={1080}
      height={1920}
      defaultProps={defaultProps as OnThisDayProps}
    />
  );
};
