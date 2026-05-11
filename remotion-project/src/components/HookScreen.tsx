import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { COLOURS } from "../OnThisDay";

interface Props {
  date: string;
  hook: string;
}

export const HookScreen: React.FC<Props> = ({ date, hook }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dateOpacity = spring({ frame, fps, from: 0, to: 1, config: { damping: 20 } });
  const dateY = spring({ frame, fps, from: -40, to: 0, config: { damping: 18 } });

  const hookOpacity = spring({ frame: frame - 15, fps, from: 0, to: 1, config: { damping: 20 } });
  const hookY = spring({ frame: frame - 15, fps, from: 30, to: 0, config: { damping: 18 } });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 60px",
        gap: 40,
      }}
    >
      {/* Decorative top bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          background: `linear-gradient(90deg, ${COLOURS.gold}, transparent)`,
        }}
      />

      {/* ON THIS DAY label */}
      <div
        style={{
          opacity: dateOpacity,
          transform: `translateY(${dateY}px)`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 36,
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
            fontSize: 72,
            fontFamily: "sans-serif",
            color: COLOURS.white,
            fontWeight: 900,
            lineHeight: 1.1,
            marginTop: 16,
          }}
        >
          {date}
        </div>
      </div>

      {/* Gold divider */}
      <div
        style={{
          width: 120,
          height: 4,
          backgroundColor: COLOURS.gold,
          borderRadius: 2,
          opacity: dateOpacity,
        }}
      />

      {/* Hook text */}
      <div
        style={{
          opacity: hookOpacity,
          transform: `translateY(${hookY}px)`,
          textAlign: "center",
          fontSize: 52,
          fontFamily: "sans-serif",
          color: COLOURS.white,
          fontWeight: 700,
          lineHeight: 1.3,
          maxWidth: 900,
        }}
      >
        {hook}
      </div>

      {/* Decorative bottom bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 8,
          background: `linear-gradient(90deg, transparent, ${COLOURS.gold})`,
        }}
      />
    </AbsoluteFill>
  );
};
