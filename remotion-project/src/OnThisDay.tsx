import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from "remotion";

// ─── Types ────────────────────────────────────────────────────────────────────

export type Fact = {
  number: number;
  heading: string;
  body: string;
};

export type OnThisDayProps = {
  date: string;
  year: string;
  hookText: string;
  eventTitle: string;
  facts: [Fact, Fact, Fact];
  legacyText: string;
  ctaLine1: string;
  ctaLine2: string;
  hashtag: string;
};

// ─── Shared colours ───────────────────────────────────────────────────────────

const GOLD = "#D4AF37";
const DARK = "#0D0D0D";
const PARCHMENT = "#F5E6C8";
const DIM = "#A89060";
const RED = "#8B0000";

// ─── Frame layout (30 fps) ────────────────────────────────────────────────────
// Hook      0–150    (5s)
// Fact 1  150–540   (13s)
// Fact 2  540–930   (13s)
// Fact 3  930–1320  (13s)
// Legacy 1320–1620  (10s)
// CTA    1620–1800   (6s)

const HOOK_END = 150;
const FACT1_END = 540;
const FACT2_END = 930;
const FACT3_END = 1320;
const LEGACY_END = 1620;

// ─── Utility: fade-in + slide-up on enter, fade-out on exit ──────────────────

function useSectionAnim(
  startFrame: number,
  endFrame: number,
  slideDistance = 40
) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - startFrame;
  const localEnd = endFrame - startFrame;

  const enterProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 120, mass: 0.6 },
  });

  const exitOpacity = interpolate(localFrame, [localEnd - 15, localEnd], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = interpolate(localFrame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }) * exitOpacity;

  const translateY = interpolate(enterProgress, [0, 1], [slideDistance, 0]);

  return { opacity, translateY, enterProgress };
}

// ─── Background (always visible) ─────────────────────────────────────────────

const Background: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 20%, #1a1206 0%, ${DARK} 70%)`,
    }}
  >
    {/* Subtle grain overlay via repeating SVG pattern */}
    <AbsoluteFill
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
        backgroundSize: "200px 200px",
        opacity: 0.4,
      }}
    />
    {/* Gold top rule */}
    <div
      style={{
        position: "absolute",
        top: 80,
        left: 80,
        right: 80,
        height: 2,
        background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
      }}
    />
    {/* Gold bottom rule */}
    <div
      style={{
        position: "absolute",
        bottom: 80,
        left: 80,
        right: 80,
        height: 2,
        background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
      }}
    />
  </AbsoluteFill>
);

// ─── Hook section ─────────────────────────────────────────────────────────────

const HookSection: React.FC<Pick<OnThisDayProps, "date" | "year" | "hookText" | "eventTitle">> = ({
  date,
  year,
  hookText,
  eventTitle,
}) => {
  const { opacity, translateY, enterProgress } = useSectionAnim(0, HOOK_END, 60);

  const dateScale = interpolate(enterProgress, [0, 1], [0.7, 1]);

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 80px",
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      {/* "ON THIS DAY" label */}
      <p
        style={{
          fontFamily: "'Georgia', serif",
          fontSize: 36,
          color: DIM,
          letterSpacing: 8,
          textTransform: "uppercase",
          margin: 0,
          marginBottom: 24,
        }}
      >
        On This Day
      </p>

      {/* Date */}
      <h1
        style={{
          fontFamily: "'Georgia', serif",
          fontSize: 120,
          fontWeight: 700,
          color: GOLD,
          margin: 0,
          lineHeight: 1,
          transform: `scale(${dateScale})`,
          textShadow: `0 0 60px rgba(212,175,55,0.4)`,
        }}
      >
        {date}
      </h1>

      {/* Year */}
      <p
        style={{
          fontFamily: "'Georgia', serif",
          fontSize: 64,
          color: PARCHMENT,
          margin: "12px 0 48px",
          opacity: 0.8,
        }}
      >
        {year}
      </p>

      {/* Divider */}
      <div
        style={{
          width: 120,
          height: 3,
          background: RED,
          marginBottom: 48,
        }}
      />

      {/* Hook text */}
      <p
        style={{
          fontFamily: "'Georgia', serif",
          fontSize: 46,
          color: PARCHMENT,
          textAlign: "center",
          lineHeight: 1.45,
          margin: 0,
          marginBottom: 40,
        }}
      >
        {hookText}
      </p>

      {/* Event title badge */}
      <div
        style={{
          background: `rgba(212,175,55,0.12)`,
          border: `1px solid ${GOLD}`,
          borderRadius: 6,
          padding: "12px 32px",
        }}
      >
        <p
          style={{
            fontFamily: "'Georgia', serif",
            fontSize: 30,
            color: GOLD,
            margin: 0,
            letterSpacing: 2,
          }}
        >
          {eventTitle}
        </p>
      </div>
    </AbsoluteFill>
  );
};

// ─── Fact section ─────────────────────────────────────────────────────────────

const FactSection: React.FC<{
  fact: Fact;
  startFrame: number;
  endFrame: number;
}> = ({ fact, startFrame, endFrame }) => {
  const { opacity, translateY } = useSectionAnim(startFrame, endFrame);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bodyDelay = 20;
  const bodyEnter = spring({
    frame: frame - startFrame - bodyDelay,
    fps,
    config: { damping: 20, stiffness: 100, mass: 0.8 },
  });
  const bodyOpacity = interpolate(frame - startFrame - bodyDelay, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bodyY = interpolate(bodyEnter, [0, 1], [30, 0]);

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 80px",
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      {/* Fact number */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: 32 }}>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: "50%",
            border: `3px solid ${GOLD}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 28,
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: 36,
              fontWeight: 700,
              color: GOLD,
            }}
          >
            {fact.number}
          </span>
        </div>
        {/* Timeline line extending right */}
        <div
          style={{
            flex: 1,
            height: 2,
            background: `linear-gradient(90deg, ${GOLD}, transparent)`,
          }}
        />
      </div>

      {/* Heading */}
      <h2
        style={{
          fontFamily: "'Georgia', serif",
          fontSize: 62,
          fontWeight: 700,
          color: GOLD,
          margin: "0 0 32px 0",
          lineHeight: 1.2,
        }}
      >
        {fact.heading}
      </h2>

      {/* Red accent line */}
      <div
        style={{
          width: 80,
          height: 4,
          background: RED,
          marginBottom: 40,
        }}
      />

      {/* Body text */}
      <p
        style={{
          fontFamily: "'Georgia', serif",
          fontSize: 50,
          color: PARCHMENT,
          lineHeight: 1.55,
          margin: 0,
          opacity: bodyOpacity,
          transform: `translateY(${bodyY}px)`,
        }}
      >
        {fact.body}
      </p>
    </AbsoluteFill>
  );
};

// ─── Legacy section ───────────────────────────────────────────────────────────

const LegacySection: React.FC<Pick<OnThisDayProps, "legacyText">> = ({ legacyText }) => {
  const { opacity, translateY } = useSectionAnim(FACT3_END, LEGACY_END);

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 80px",
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      {/* Gavel / legacy icon (unicode) */}
      <div
        style={{
          fontSize: 96,
          marginBottom: 40,
          filter: `drop-shadow(0 0 20px ${GOLD})`,
        }}
      >
        ⚖️
      </div>

      <p
        style={{
          fontFamily: "'Georgia', serif",
          fontSize: 36,
          color: DIM,
          letterSpacing: 6,
          textTransform: "uppercase",
          margin: "0 0 32px",
        }}
      >
        Why It Matters
      </p>

      {/* Decorative quote marks */}
      <div
        style={{
          fontFamily: "'Georgia', serif",
          fontSize: 160,
          color: GOLD,
          opacity: 0.2,
          lineHeight: 0.5,
          alignSelf: "flex-start",
          marginLeft: 20,
        }}
      >
        "
      </div>

      <p
        style={{
          fontFamily: "'Georgia', serif",
          fontSize: 52,
          color: PARCHMENT,
          textAlign: "center",
          lineHeight: 1.5,
          margin: "0 0 40px",
        }}
      >
        {legacyText}
      </p>

      <div
        style={{
          width: 200,
          height: 3,
          background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
        }}
      />
    </AbsoluteFill>
  );
};

// ─── CTA section ─────────────────────────────────────────────────────────────

const CTASection: React.FC<Pick<OnThisDayProps, "ctaLine1" | "ctaLine2" | "hashtag">> = ({
  ctaLine1,
  ctaLine2,
  hashtag,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - LEGACY_END;

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 15, stiffness: 100, mass: 0.7 },
  });

  const opacity = interpolate(localFrame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = interpolate(enter, [0, 1], [0.85, 1]);

  // Pulsing glow on hashtag
  const pulse = interpolate(
    Math.sin((localFrame / fps) * Math.PI * 2),
    [-1, 1],
    [0.6, 1]
  );

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 80px",
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <p
        style={{
          fontFamily: "'Georgia', serif",
          fontSize: 56,
          color: PARCHMENT,
          textAlign: "center",
          margin: "0 0 24px",
          lineHeight: 1.4,
        }}
      >
        {ctaLine1}
      </p>

      <p
        style={{
          fontFamily: "'Georgia', serif",
          fontSize: 44,
          color: DIM,
          textAlign: "center",
          margin: "0 0 64px",
          lineHeight: 1.4,
        }}
      >
        {ctaLine2}
      </p>

      {/* Subscribe pill */}
      <div
        style={{
          background: RED,
          borderRadius: 60,
          padding: "24px 80px",
          marginBottom: 48,
        }}
      >
        <p
          style={{
            fontFamily: "'Georgia', serif",
            fontSize: 48,
            fontWeight: 700,
            color: "#fff",
            margin: 0,
            letterSpacing: 2,
          }}
        >
          SUBSCRIBE
        </p>
      </div>

      <p
        style={{
          fontFamily: "'Georgia', serif",
          fontSize: 52,
          fontWeight: 700,
          color: GOLD,
          margin: 0,
          opacity: pulse,
          textShadow: `0 0 30px rgba(212,175,55,0.6)`,
        }}
      >
        {hashtag}
      </p>
    </AbsoluteFill>
  );
};

// ─── Main composition ─────────────────────────────────────────────────────────

export const OnThisDay: React.FC<OnThisDayProps> = (props) => {
  const { date, year, hookText, eventTitle, facts, legacyText, ctaLine1, ctaLine2, hashtag } = props;

  return (
    <AbsoluteFill style={{ background: DARK, fontFamily: "'Georgia', serif" }}>
      <Background />

      {/* Hook */}
      <Sequence from={0} durationInFrames={HOOK_END}>
        <HookSection date={date} year={year} hookText={hookText} eventTitle={eventTitle} />
      </Sequence>

      {/* Fact 1 */}
      <Sequence from={HOOK_END} durationInFrames={FACT1_END - HOOK_END}>
        <FactSection fact={facts[0]} startFrame={HOOK_END} endFrame={FACT1_END} />
      </Sequence>

      {/* Fact 2 */}
      <Sequence from={FACT1_END} durationInFrames={FACT2_END - FACT1_END}>
        <FactSection fact={facts[1]} startFrame={FACT1_END} endFrame={FACT2_END} />
      </Sequence>

      {/* Fact 3 */}
      <Sequence from={FACT2_END} durationInFrames={FACT3_END - FACT2_END}>
        <FactSection fact={facts[2]} startFrame={FACT2_END} endFrame={FACT3_END} />
      </Sequence>

      {/* Legacy */}
      <Sequence from={FACT3_END} durationInFrames={LEGACY_END - FACT3_END}>
        <LegacySection legacyText={legacyText} />
      </Sequence>

      {/* CTA */}
      <Sequence from={LEGACY_END} durationInFrames={1800 - LEGACY_END}>
        <CTASection ctaLine1={ctaLine1} ctaLine2={ctaLine2} hashtag={hashtag} />
      </Sequence>
    </AbsoluteFill>
  );
};
