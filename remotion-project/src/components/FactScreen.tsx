import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { COLOURS } from "../OnThisDay";

interface Props {
  number: 1 | 2 | 3;
  text: string;
}

export const FactScreen: React.FC<Props> = ({ number, text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeScale = spring({ frame, fps, from: 0, to: 1, config: { damping: 14, stiffness: 200 } });
  const textOpacity = spring({ frame: frame - 12, fps, from: 0, to: 1, config: { damping: 20 } });
  const textX = spring({ frame: frame - 12, fps, from: -40, to: 0, config: { damping: 18 } });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "80px 80px",
      }}
    >
      {/* Fact number badge */}
      <div
        style={{
          transform: `scale(${badgeScale})`,
          width: 100,
          height: 100,
          borderRadius: "50%",
          backgroundColor: COLOURS.gold,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 40,
        }}
      >
        <span
          style={{
            fontSize: 52,
            fontFamily: "sans-serif",
            fontWeight: 900,
            color: COLOURS.bg,
            lineHeight: 1,
          }}
        >
          {number}
        </span>
      </div>

      {/* Fact label */}
      <div
        style={{
          opacity: textOpacity,
          transform: `translateX(${textX}px)`,
          fontSize: 28,
          fontFamily: "sans-serif",
          color: COLOURS.gold,
          letterSpacing: 4,
          fontWeight: 700,
          textTransform: "uppercase",
          marginBottom: 24,
        }}
      >
        Fact {number}
      </div>

      {/* Fact text */}
      <div
        style={{
          opacity: textOpacity,
          transform: `translateX(${textX}px)`,
          fontSize: 58,
          fontFamily: "sans-serif",
          color: COLOURS.white,
          fontWeight: 700,
          lineHeight: 1.25,
          maxWidth: 900,
        }}
      >
        {text}
      </div>

      {/* Left gold accent line */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: "20%",
          bottom: "20%",
          width: 8,
          backgroundColor: COLOURS.gold,
          borderRadius: "0 4px 4px 0",
          opacity: badgeScale,
        }}
      />
    </AbsoluteFill>
  );
};
