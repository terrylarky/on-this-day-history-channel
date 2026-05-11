import React from "react";
import { Composition } from "remotion";
import { OnThisDay, defaultProps } from "./OnThisDay";

export const Root: React.FC = () => {
  return (
    <Composition
      id="OnThisDay"
      component={OnThisDay}
      durationInFrames={1650}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={defaultProps}
    />
  );
};
