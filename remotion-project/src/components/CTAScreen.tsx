import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLOURS } from "../OnThisDay";

interface Props {
  text: string;
}

export const CTAScreen: React.FC<Props> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const scale = spring({ frame, fps, from: 0.7, to: 1, config: { damping: 16, stiffness: 180 } });
  const opacity = spring({ frame, fps, from: 0, to: 1, config: { damping: 20 } });

  // Pulse animation for the subscribe button
  const pulse = interpolate(
    Math.sin((frame / fps) * Math.PI * 2),
    [-1, 1],
    [0.97, 1.03]
  );

  // Fade out in last 20 frames
  const fadeOut = interpolate(frame, [durationInFrames - 20, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 60px",
        gap: 60,
        opacity: fadeOut,
        background: `radial-gradient(ellipse at center, #1a1000 0%, ${COLOURS.bg} 70%)`,
      }}
    >
      {/* ON THIS DAY branding */}
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontFamily: "sans-serif",
            color: COLOURS.gold,
            letterSpacing: 8,
            fontWeight: 700,
            textTransform: "uppercase",
          }}
        >
          On This Day
        </div>
        <div
          style={{
            marginTop: 12,
            height: 3,
            backgroundColor: COLOURS.gold,
            borderRadius: 2,
          }}
        />
      </div>

      {/* Subscribe button */}
      <div
        style={{
          transform: `scale(${pulse})`,
          backgroundColor: COLOURS.gold,
          paddingTop: 36,
          paddingBottom: 36,
          paddingLeft: 80,
          paddingRight: 80,
          borderRadius: 20,
          opacity,
        }}
      >
        <span
          style={{
            fontSize: 52,
            fontFamily: "sans-serif",
            fontWeight: 900,
            color: COLOURS.bg,
            textTransform: "uppercase",
            letterSpacing: 4,
          }}
        >
          Subscribe
        </span>
      </div>

      {/* CTA text */}
      <div
        style={{
          opacity,
          fontSize: 44,
          fontFamily: "sans-serif",
          color: COLOURS.dimWhite,
          fontWeight: 500,
          textAlign: "center",
          lineHeight: 1.4,
          maxWidth: 860,
        }}
      >
        {text}
      </div>

      {/* History drops daily */}
      <div
        style={{
          opacity,
          fontSize: 28,
          fontFamily: "sans-serif",
          color: COLOURS.gold,
          letterSpacing: 3,
          fontWeight: 600,
          textTransform: "uppercase",
        }}
      >
        History drops daily
      </div>
    </AbsoluteFill>
  );
};
