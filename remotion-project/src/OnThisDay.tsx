import React from "react";
import {
  AbsoluteFill,
  Series,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { HookScreen } from "./components/HookScreen";
import { FactScreen } from "./components/FactScreen";
import { WhyItMattersScreen } from "./components/WhyItMattersScreen";
import { CTAScreen } from "./components/CTAScreen";

export interface OnThisDayProps {
  date: string;
  hook: string;
  facts: [string, string, string];
  whyItMatters: string;
  cta: string;
}

export const defaultProps: OnThisDayProps = {
  date: "11 May 1969",
  hook: "On this day, humanity changed for ever.",
  facts: [
    "Apollo 10 launched, becoming the first mission to orbit the Moon.",
    "The crew flew to within 15 km of the lunar surface.",
    "The mission served as a full dress rehearsal for the Moon landing.",
  ],
  whyItMatters:
    "Apollo 10 proved every system was ready. Two months later, Apollo 11 landed on the Moon.",
  cta: "Follow for daily history.",
};

// Colour palette
export const COLOURS = {
  bg: "#0d0d0d",
  gold: "#FFD700",
  white: "#FFFFFF",
  dimWhite: "rgba(255,255,255,0.75)",
  overlay: "rgba(0,0,0,0.5)",
};

// 55 seconds at 30 fps = 1650 frames
// Sections (frames):  hook 270 | fact×3 270 each | whyItMatters 300 | cta 270
const HOOK_FRAMES = 270;
const FACT_FRAMES = 270;
const WHY_FRAMES = 300;
const CTA_FRAMES = 270;

export const OnThisDay: React.FC<OnThisDayProps> = ({
  date,
  hook,
  facts,
  whyItMatters,
  cta,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLOURS.bg }}>
      <Series>
        <Series.Sequence durationInFrames={HOOK_FRAMES}>
          <HookScreen date={date} hook={hook} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={FACT_FRAMES}>
          <FactScreen number={1} text={facts[0]} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={FACT_FRAMES}>
          <FactScreen number={2} text={facts[1]} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={FACT_FRAMES}>
          <FactScreen number={3} text={facts[2]} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={WHY_FRAMES}>
          <WhyItMattersScreen text={whyItMatters} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={CTA_FRAMES}>
          <CTAScreen text={cta} />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
