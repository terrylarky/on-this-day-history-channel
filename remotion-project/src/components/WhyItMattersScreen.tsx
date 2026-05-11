import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { COLOURS } from "../OnThisDay";

interface Props {
  text: string;
}

export const WhyItMattersScreen: React.FC<Props> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOpacity = spring({ frame, fps, from: 0, to: 1, config: { damping: 20 } });
  const headerY = spring({ frame, fps, from: -30, to: 0, config: { damping: 18 } });

  const textOpacity = spring({ frame: frame - 18, fps, from: 0, to: 1, config: { damping: 20 } });
  const textY = spring({ frame: frame - 18, fps, from: 30, to: 0, config: { damping: 18 } });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 70px",
        gap: 48,
        background: `linear-gradient(180deg, ${COLOURS.bg} 0%, #1a1100 100%)`,
      }}
    >
      {/* Header */}
      <div
        style={{
          opacity: headerOpacity,
          transform: `translateY(${headerY}px)`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 32,
            fontFamily: "sans-serif",
            color: COLOURS.gold,
            letterSpacing: 6,
            fontWeight: 700,
            textTransform: "uppercase",
          }}
        >
          Why It Mattered
        </div>
        <div
          style={{
            marginTop: 20,
            height: 4,
            backgroundColor: COLOURS.gold,
            borderRadius: 2,
          }}
        />
      </div>

      {/* Body text */}
      <div
        style={{
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
          fontSize: 56,
          fontFamily: "sans-serif",
          color: COLOURS.white,
          fontWeight: 600,
          lineHeight: 1.35,
          textAlign: "center",
          maxWidth: 920,
        }}
      >
        {text}
      </div>

      {/* Corner accents */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 60,
          width: 60,
          height: 60,
          borderTop: `6px solid ${COLOURS.gold}`,
          borderLeft: `6px solid ${COLOURS.gold}`,
          opacity: headerOpacity,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 60,
          right: 60,
          width: 60,
          height: 60,
          borderBottom: `6px solid ${COLOURS.gold}`,
          borderRight: `6px solid ${COLOURS.gold}`,
          opacity: headerOpacity,
        }}
      />
    </AbsoluteFill>
  );
};
