import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { secToFrames } from "../data/timeline";
import { FONT_FAMILY } from "../fonts";

const overlayZoneStyle: React.CSSProperties = {
  position: "absolute",
  left: 90,
  width: 900,
  top: 260,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  pointerEvents: "none",
  fontFamily: FONT_FAMILY,
};

const fadeEnvelope = (
  localFrame: number,
  durationFrames: number,
  inFrames = 8,
  outFrames = 7
): number => {
  const fadeIn = interpolate(localFrame, [0, inFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    localFrame,
    [Math.max(0, durationFrames - outFrames), durationFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  return fadeIn * fadeOut;
};

const BrandLogosHeader: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      top: 240,
      display: "flex",
      justifyContent: "center",
      pointerEvents: "none",
      opacity,
      transform: `translateY(${interpolate(opacity, [0, 1], [-12, 0])}px)`,
    }}
  >
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 36,
        backgroundColor: "#FFFFFF",
        borderRadius: 34,
        padding: "24px 44px",
        boxShadow: "0 18px 44px rgba(0, 0, 0, 0.3)",
      }}
    >
      <Img
        src={staticFile("assets/images/logo_ou_stack.png")}
        style={{ height: 176, width: "auto", objectFit: "contain" }}
      />
      <div
        style={{
          width: 3,
          height: 150,
          backgroundColor: "rgba(19, 62, 48, 0.16)",
          borderRadius: 999,
        }}
      />
      <Img
        src={staticFile("assets/images/logo_ou_green.png")}
        style={{ height: 210, width: "auto", objectFit: "contain" }}
      />
    </div>
  </div>
);

const TopicQuestionBadge: React.FC<{
  subject: string;
  opacity: number;
  top?: number;
  animStyle?: React.CSSProperties;
}> = ({ subject, opacity, top = 210, animStyle }) => {
  if (opacity <= 0) return null;
  return (
    <div style={{ ...overlayZoneStyle, top, opacity }}>
      <div
        style={{
          display: "inline-block",
          maxWidth: 860,
          textAlign: "center",
          background: "rgba(13, 33, 25, 0.94)",
          border: "3px solid #A8DF9B",
          borderRadius: 28,
          padding: "22px 44px",
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.42)",
          ...animStyle,
        }}
      >
        <div
          style={{
            fontSize: 50,
            fontWeight: 800,
            lineHeight: 1.24,
            letterSpacing: "0.03em",
            textTransform: "uppercase",
            color: "#FFFFFF",
          }}
        >
          {subject} <span style={{ color: "#A8DF9B", whiteSpace: "nowrap" }}>CÓ XANH?</span>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
 * INTRO: Mở đầu - Xu hướng sống xanh & Đặt vấn đề (0.00s -> 18.80s)
 * ========================================================= */
export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Simple TV News lower-third banner active during spoken intro (0.00s -> 16.35s)
  const bannerOpacity =
    frame < secToFrames(16.35) ? fadeEnvelope(frame, secToFrames(16.35), 8, 8) : 0;
  const bannerSlideIn = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 170 },
  });
  const bannerTranslateY = interpolate(bannerSlideIn, [0, 1], [36, 0]);

  // 4 product chips in intro_1 (4.18s, 4.98s, 6.32s, 7.06s)
  const chipsLocal = frame - secToFrames(4.0);
  const chipsDur = secToFrames(4.2);
  const chipsOpacity =
    chipsLocal >= 0 && chipsLocal <= chipsDur ? fadeEnvelope(chipsLocal, chipsDur, 6, 7) : 0;

  const itemAnim = (atSec: number) => {
    const s = spring({
      frame: Math.max(0, frame - secToFrames(atSec)),
      fps,
      config: { damping: 12, stiffness: 220 },
    });
    return {
      opacity: frame >= secToFrames(atSec) ? s : 0,
      transform: `scale(${interpolate(s, [0, 1], [0.8, 1])}) translateY(${interpolate(s, [0, 1], [12, 0])}px)`,
    };
  };

  // Title card (16.40s -> 18.80s, after hand-cover wipe at end of intro_3)
  const titleFrame = frame - secToFrames(16.4);
  const titleIn = spring({
    frame: Math.max(0, titleFrame),
    fps,
    config: { damping: 14, stiffness: 190 },
  });
  const titleSubIn = interpolate(titleFrame, [4, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#133E30", fontFamily: FONT_FAMILY }}>
      <Sequence from={0} durationInFrames={secToFrames(8.3)}>
        <OffthreadVideo
          src={staticFile("assets/video/intro_1.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      <Sequence from={secToFrames(8.3)} durationInFrames={secToFrames(3.6)}>
        <OffthreadVideo
          src={staticFile("assets/video/intro_2.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      <Sequence from={secToFrames(11.9)} durationInFrames={secToFrames(4.5)}>
        <OffthreadVideo
          src={staticFile("assets/video/intro_3.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* Simple TV News Lower-Third Banner (0.00s -> 16.35s, sits cleanly BELOW CaptionOverlay y:1520..1700) */}
      {bannerOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1710,
            height: 178,
            opacity: bannerOpacity,
            transform: `translateY(${bannerTranslateY}px)`,
            pointerEvents: "none",
            filter: "drop-shadow(0 8px 20px rgba(0, 0, 0, 0.35))",
          }}
        >
          {/* Background SVG: white plate, slanted crimson gradient ribbon, bottom cobalt stripe */}
          <svg
            viewBox="0 0 1080 178"
            width={1080}
            height={178}
            style={{ position: "absolute", inset: 0, display: "block" }}
          >
            <defs>
              <linearGradient id="introNewsRedGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#B81212" />
                <stop offset="55%" stopColor="#8A0707" />
                <stop offset="100%" stopColor="#260202" />
              </linearGradient>
              <filter id="introRibbonShadow" x="-5%" y="-10%" width="110%" height="140%">
                <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.32" />
              </filter>
            </defs>

            {/* White backing panel */}
            <rect x="0" y="0" width="1080" height="164" fill="#FFFFFF" />

            {/* Subtle top hairline on white panel */}
            <rect x="0" y="0" width="220" height="2" fill="rgba(22, 68, 158, 0.14)" />

            {/* Red slanted gradient ribbon */}
            <path
              d="M 214 0 L 1080 0 L 1080 94 L 274 94 Q 254 94 244 76 Z"
              fill="url(#introNewsRedGrad)"
              filter="url(#introRibbonShadow)"
            />

            {/* Crisp light bevel along slanted left & bottom edge of red ribbon */}
            <path
              d="M 214 0 L 244 76 Q 254 94 274 94 L 1080 94"
              fill="none"
              stroke="rgba(255, 255, 255, 0.78)"
              strokeWidth="2.5"
            />

            {/* Bottom royal-blue accent bar */}
            <rect x="0" y="164" width="1080" height="14" fill="#16449E" />
          </svg>

          {/* Left Logo on White Background */}
          <div
            style={{
              position: "absolute",
              left: 16,
              top: 6,
              width: 194,
              height: 152,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Img
              src={staticFile("assets/images/logo_ou_green.png")}
              style={{ width: 174, height: 136, objectFit: "contain" }}
            />
          </div>

          {/* Red Ribbon Title */}
          <div
            style={{
              position: "absolute",
              left: 288,
              right: 32,
              top: 0,
              height: 94,
              display: "flex",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontSize: 52,
                fontWeight: 900,
                color: "#FFFFFF",
                letterSpacing: "0.02em",
                textTransform: "uppercase",
                lineHeight: 1,
                whiteSpace: "nowrap",
                textShadow: "0 2px 6px rgba(0, 0, 0, 0.45)",
              }}
            >
              THỜI SỰ XANH
            </span>
          </div>

          {/* White Strip Subtitle */}
          <div
            style={{
              position: "absolute",
              left: 288,
              right: 32,
              top: 94,
              height: 70,
              display: "flex",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontSize: 36,
                fontWeight: 800,
                color: "#0B2C75",
                letterSpacing: "0.015em",
                textTransform: "uppercase",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              SỐNG XANH HAY CHỈ LÀ MÀU XANH?
            </span>
          </div>
        </div>
      )}

      {/* 4 eco-product cutouts: bigger & max 1 item per hand at a time */}
      {chipsOpacity > 0 && (
        <AbsoluteFill style={{ pointerEvents: "none", opacity: chipsOpacity }}>
          {/* 1. Túi giấy -> right-side palm (4.18s -> 6.32s, replaced by Ly giấy) */}
          {frame >= secToFrames(4.18) && frame < secToFrames(6.32) && (
            <Img
              src={staticFile("assets/images/tui_giay.png")}
              style={{
                position: "absolute",
                left: 750,
                top: 668,
                width: 290,
                height: 290,
                objectFit: "contain",
                filter: "drop-shadow(0 14px 22px rgba(0, 0, 0, 0.45))",
                ...itemAnim(4.18),
              }}
            />
          )}

          {/* 2. Ống hút giấy -> left-side palm (5.35s -> 7.30s, replaced by Xe điện) */}
          {frame >= secToFrames(5.35) && frame < secToFrames(7.3) && (
            <Img
              src={staticFile("assets/images/ong_hut_giay.png")}
              style={{
                position: "absolute",
                left: 20,
                top: 678,
                width: 270,
                height: 270,
                objectFit: "contain",
                filter: "drop-shadow(0 14px 22px rgba(0, 0, 0, 0.45))",
                ...itemAnim(5.35),
                transform: `${itemAnim(5.35).transform} rotate(10deg)`,
              }}
            />
          )}

          {/* 3. Ly giấy -> replaces Túi giấy on right-side palm (6.32s -> end) */}
          {frame >= secToFrames(6.32) && (
            <Img
              src={staticFile("assets/images/ly_giay_2.png")}
              style={{
                position: "absolute",
                left: 735,
                top: 665,
                width: 320,
                height: 320,
                objectFit: "contain",
                filter: "drop-shadow(0 14px 22px rgba(0, 0, 0, 0.45))",
                ...itemAnim(6.32),
              }}
            />
          )}

          {/* 4. Xe điện -> replaces Ống hút giấy on left-side palm (7.30s -> end) */}
          {frame >= secToFrames(7.3) && (
            <Img
              src={staticFile("assets/images/xe_dien_2.png")}
              style={{
                position: "absolute",
                left: 25,
                top: 660,
                width: 310,
                height: 298,
                objectFit: "contain",
                filter: "drop-shadow(0 16px 24px rgba(0, 0, 0, 0.5))",
                ...itemAnim(7.3),
              }}
            />
          )}
        </AbsoluteFill>
      )}

      {/* Title Card after hand-cover wipe (16.40s -> 18.80s) */}
      <Sequence from={secToFrames(16.4)} durationInFrames={secToFrames(2.4)}>
        <AbsoluteFill style={{ backgroundColor: "#133E30" }}>
          <div
            style={{
              position: "absolute",
              width: 560,
              height: 560,
              borderRadius: "50%",
              backgroundColor: "#2E6248",
              opacity: 0.45,
              bottom: 140,
              left: -200,
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 520,
              height: 520,
              borderRadius: "50%",
              backgroundColor: "#2E6248",
              opacity: 0.45,
              top: -140,
              right: -180,
            }}
          />

          <BrandLogosHeader opacity={titleSubIn} />

          <div
            style={{
              position: "absolute",
              left: 90,
              width: 900,
              top: 0,
              bottom: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: "#B4D6B9",
                opacity: titleSubIn,
              }}
            >
              SPEAK GREEN — SHAPE THE FUTURE
            </div>
            <div
              style={{
                fontSize: 108,
                fontWeight: 800,
                lineHeight: 1.05,
                color: "#A8DF9B",
                opacity: titleIn,
                transform: `scale(${interpolate(titleIn, [0, 1], [0.9, 1])})`,
              }}
            >
              SỐNG XANH
            </div>
            <div
              style={{
                fontSize: 54,
                fontWeight: 800,
                lineHeight: 1.15,
                color: "#FFFFFF",
                opacity: titleIn,
              }}
            >
              HAY CHỈ LÀ MÀU XANH?
            </div>
            <div
              style={{
                width: 140,
                height: 4,
                backgroundColor: "#A8DF9B",
                borderRadius: 999,
                transform: `scaleX(${titleSubIn})`,
                opacity: titleSubIn,
              }}
            />
            <div
              style={{
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: "#E2F0DB",
                opacity: titleSubIn,
              }}
            >
              ĐỘI ĐI CHƠI GIẢI
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

/* =========================================================
 * PART 2: Túi giấy -> Túi vải (0.00s -> 53.50s local)
 * ========================================================= */
export const Part2Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const springPop = (atSec: number) => {
    const s = spring({
      frame: Math.max(0, frame - secToFrames(atSec)),
      fps,
      config: { damping: 13, stiffness: 210 },
    });
    const visible = frame >= secToFrames(atSec);
    return {
      opacity: visible ? s : 0,
      transform: `scale(${interpolate(s, [0, 1], [0.82, 1])}) translateY(${interpolate(s, [0, 1], [12, 0])}px)`,
    };
  };

  const windowOpacity = (startSec: number, endSec: number, inF = 7, outF = 7) => {
    const local = frame - secToFrames(startSec);
    const dur = secToFrames(endSec - startSec);
    return local >= 0 && local <= dur ? fadeEnvelope(local, dur, inF, outF) : 0;
  };

  // Cảnh 1 Topic Pill (0.25s -> 3.60s)
  const topicOpacity = windowOpacity(0.25, 3.6);

  // Cảnh 2 Bag Counter Montage (6.35s -> 12.50s)
  const tSec = frame / fps;
  const bagCountOpacity = windowOpacity(6.35, 12.5, 5, 5);
  const bagCount = tSec < 8.4 ? 1 : tSec < 10.55 ? 2 : 3;
  const bagStepPop = spring({
    frame: Math.max(0, frame - secToFrames(bagCount === 1 ? 6.4 : bagCount === 2 ? 8.4 : 10.55)),
    fps,
    config: { damping: 11, stiffness: 250 },
  });
  const bagScale = interpolate(bagStepPop, [0, 1], [0.8, 1]);

  // Cảnh 2 Confused Reveal Tag (12.15s -> 15.95s)
  const uaOpacity = windowOpacity(12.15, 15.95);

  // Cảnh 3A Resource Chips (19.30s -> 22.35s)
  const chipsOpacity = windowOpacity(19.3, 22.35, 6, 5);

  // Cảnh 3A Warning Card (22.65s -> 27.85s)
  const warnOpacity = windowOpacity(22.65, 27.85);
  const warnLine2In = spring({
    frame: Math.max(0, frame - secToFrames(25.0)),
    fps,
    config: { damping: 15, stiffness: 190 },
  });

  // Cảnh 3B Cloth Bag Card (28.35s -> 38.65s)
  const clothCardOpacity = windowOpacity(28.35, 38.65);
  const clothLine2In = spring({
    frame: Math.max(0, frame - secToFrames(35.0)),
    fps,
    config: { damping: 15, stiffness: 190 },
  });

  // Cảnh 4 Habit Pill (46.55s -> 50.70s)
  const habitOpacity = windowOpacity(46.55, 50.7);

  // Cảnh 5 REUSE End Card (50.90s -> 54.50s)
  const reuseFrame = frame - secToFrames(50.9);
  const reuseH1 = spring({
    frame: Math.max(0, reuseFrame),
    fps,
    config: { damping: 13, stiffness: 185 },
  });
  const reuseBar = spring({
    frame: Math.max(0, reuseFrame - 4),
    fps,
    config: { damping: 15, stiffness: 180 },
  });
  const reuseBody = spring({
    frame: Math.max(0, reuseFrame - 8),
    fps,
    config: { damping: 15, stiffness: 170 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D1D17", fontFamily: FONT_FAMILY }}>
      {/* Cảnh 1: Direct speech (0.00s -> 6.30s) */}
      <Sequence from={0} durationInFrames={secToFrames(6.3)}>
        <OffthreadVideo
          src={staticFile("assets/video/p2_c1_direct_6s.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* Cảnh 2: Shopping montage + confused reveal (6.30s -> 16.20s) */}
      <Sequence from={secToFrames(6.3)} durationInFrames={secToFrames(2.1)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p2_c2_shop1_v4.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>
      <Sequence from={secToFrames(8.4)} durationInFrames={secToFrames(2.15)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p2_c2_shop2_v5.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>
      <Sequence from={secToFrames(10.55)} durationInFrames={secToFrames(2.05)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p2_c2_shop3_v4.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>
      <Sequence from={secToFrames(12.6)} durationInFrames={secToFrames(3.6)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p2_c2_thinking.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* Cảnh 3A: Paper bag facts (16.20s -> 28.00s) */}
      <Sequence from={secToFrames(16.2)} durationInFrames={secToFrames(6.2)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p2_c3_bags_cu.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>
      <Sequence from={secToFrames(22.4)} durationInFrames={secToFrames(5.6)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p2_c3_table_upset.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* Cảnh 3B: Cloth bag comparison (28.00s -> 38.90s) */}
      <Sequence from={secToFrames(28.0)} durationInFrames={secToFrames(5.4)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p2_c3_cloth_cu.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>
      <Sequence from={secToFrames(33.4)} durationInFrames={secToFrames(5.5)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p2_c3_cloth_turn.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* Cảnh 4: 3-shop cloth bag montage (38.90s -> 50.90s) */}
      <Sequence from={secToFrames(38.9)} durationInFrames={secToFrames(3.0)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p2_c4_shop1.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>
      <Sequence from={secToFrames(41.9)} durationInFrames={secToFrames(3.0)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p2_c4_bagcheck.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>
      <Sequence from={secToFrames(44.9)} durationInFrames={secToFrames(3.0)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p2_c4_shop2.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>
      <Sequence from={secToFrames(47.9)} durationInFrames={secToFrames(3.0)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p2_c4_shop3.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* Cảnh 1 Topic Pill */}
      <TopicQuestionBadge subject="TÚI GIẤY" opacity={topicOpacity} top={210} animStyle={springPop(0.25)} />

      {/* Cảnh 2 Animated Bag Counter (1 -> 2 -> 3 túi giấy) */}
      {bagCountOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 145,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            pointerEvents: "none",
            opacity: bagCountOpacity,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(13, 29, 23, 0.90)",
              border: `2.5px solid ${bagCount === 3 ? "#E9C46A" : "#A7D793"}`,
              borderRadius: 28,
              padding: "16px 34px",
              display: "flex",
              alignItems: "center",
              gap: 22,
              boxShadow: "0 14px 34px rgba(0,0,0,0.45)",
              transform: `scale(${bagScale})`,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  color: bagCount === 3 ? "#E9C46A" : "#A7D793",
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 1.8,
                }}
              >
                {`CỬA HÀNG ${bagCount}`}
              </span>
              <span
                style={{
                  color: "#FFFFFF",
                  fontSize: 44,
                  fontWeight: 900,
                  lineHeight: 1.05,
                }}
              >
                {`${bagCount} TÚI GIẤY`}
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {[1, 2, 3].map((idx) => {
                const active = idx <= bagCount;
                const isLatest = idx === bagCount;
                const accent = bagCount === 3 ? "#E9C46A" : "#A7D793";
                return (
                  <div
                    key={idx}
                    style={{
                      width: 50,
                      height: 58,
                      borderRadius: 12,
                      backgroundColor: active ? accent : "rgba(255,255,255,0.10)",
                      border: `2px solid ${active ? accent : "rgba(255,255,255,0.28)"}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: isLatest ? `scale(${interpolate(bagStepPop, [0, 1], [1.28, 1])})` : "scale(1)",
                      boxShadow: active ? `0 0 18px ${bagCount === 3 ? "rgba(233,196,106,0.45)" : "rgba(167,215,147,0.4)"}` : "none",
                    }}
                  >
                    <svg width="24" height="26" viewBox="0 0 24 26" fill="none">
                      <path
                        d="M8 8V6C8 3.8 9.8 2 12 2C14.2 2 16 3.8 16 6V8"
                        stroke={active ? "#0D1D17" : "rgba(255,255,255,0.5)"}
                        strokeWidth="2.3"
                        strokeLinecap="round"
                      />
                      <rect
                        x="3.5"
                        y="8"
                        width="17"
                        height="15.5"
                        rx="3"
                        fill={active ? "#0D1D17" : "none"}
                        stroke={active ? "#0D1D17" : "rgba(255,255,255,0.5)"}
                        strokeWidth="2.1"
                      />
                    </svg>
                    <span
                      style={{
                        position: "absolute",
                        bottom: 8,
                        fontSize: 16,
                        fontWeight: 900,
                        color: active ? "#FFFFFF" : "rgba(255,255,255,0.55)",
                      }}
                    >
                      {idx}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Cảnh 2 Thought Bubble ("bong bóng suy nghĩ") */}
      {uaOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 620,
            pointerEvents: "none",
            opacity: uaOpacity,
            fontFamily: FONT_FAMILY,
          }}
        >
          {/* Main thought cloud SVG + text */}
          <div
            style={{
              position: "absolute",
              left: 170,
              top: 155,
              width: 740,
              height: 270,
              transformOrigin: "62% 100%",
              ...springPop(12.25),
            }}
          >
            <svg
              width="740"
              height="270"
              viewBox="0 0 740 270"
              style={{
                position: "absolute",
                inset: 0,
                filter: "drop-shadow(0 12px 26px rgba(10, 28, 20, 0.34))",
              }}
            >
              <path
                d="M170 215
                   C105 215, 60 175, 70 128
                   C55 82, 102 42, 165 52
                   C195 16, 268 12, 310 42
                   C352 10, 438 14, 470 48
                   C530 22, 618 48, 622 98
                   C678 112, 682 178, 622 198
                   C605 232, 535 236, 488 214
                   C445 242, 360 242, 315 216
                   C265 240, 200 236, 170 215 Z"
                fill="#FFFFFF"
                stroke="#1F513B"
                strokeWidth="5"
                strokeLinejoin="round"
              />
            </svg>
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                padding: "20px 115px 26px",
                boxSizing: "border-box",
              }}
            >
              <div style={{ fontSize: 31, fontWeight: 800, color: "#133E30", lineHeight: 1.3 }}>
                Ủa? Sao mới đi vài cửa hàng
              </div>
              <div style={{ fontSize: 31, fontWeight: 800, color: "#1D6B48", lineHeight: 1.3 }}>
                mà nhiều túi thế này rồi?!
              </div>
            </div>
          </div>

          {/* Trailing thought bubble circles toward presenter's head */}
          <div
            style={{
              position: "absolute",
              left: 558,
              top: 405,
              width: 34,
              height: 34,
              borderRadius: "50%",
              backgroundColor: "#FFFFFF",
              border: "4px solid #1F513B",
              boxShadow: "0 6px 14px rgba(10, 28, 20, 0.25)",
              ...springPop(12.15),
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 588,
              top: 452,
              width: 22,
              height: 22,
              borderRadius: "50%",
              backgroundColor: "#FFFFFF",
              border: "3.5px solid #1F513B",
              boxShadow: "0 4px 10px rgba(10, 28, 20, 0.25)",
              ...springPop(12.08),
            }}
          />
        </div>
      )}

      {/* Cảnh 3A Resource Chips: Gỗ, Nước, Năng lượng */}
      {chipsOpacity > 0 && (
        <div style={{ ...overlayZoneStyle, top: 240, opacity: chipsOpacity }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <div
              style={{
                background: "rgba(12, 24, 19, 0.88)",
                border: "1.5px solid rgba(168, 223, 155, 0.45)",
                borderRadius: 999,
                padding: "10px 26px",
                fontSize: 28,
                fontWeight: 700,
                color: "#F6F2E9",
              }}
            >
              Sản xuất túi giấy vẫn tiêu tốn:
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  background: "rgba(19, 62, 48, 0.93)",
                  border: "2px solid #A8DF9B",
                  borderRadius: 16,
                  padding: "12px 20px",
                  color: "#FFFFFF",
                  fontSize: 30,
                  fontWeight: 800,
                  boxShadow: "0 10px 24px rgba(0, 0, 0, 0.26)",
                  ...springPop(20.75),
                }}
              >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#A8DF9B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22v-7" />
                  <path d="M17 14c2.2 0 4-1.8 4-4 0-2-1.5-3.6-3.4-3.9A5 5 0 0 0 7.4 6.1C5.5 6.4 4 8 4 10c0 2.2 1.8 4 4 4h9z" />
                </svg>
                <span>Gỗ</span>
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  background: "rgba(19, 62, 48, 0.93)",
                  border: "2px solid #A8DF9B",
                  borderRadius: 16,
                  padding: "12px 20px",
                  color: "#FFFFFF",
                  fontSize: 30,
                  fontWeight: 800,
                  boxShadow: "0 10px 24px rgba(0, 0, 0, 0.26)",
                  ...springPop(21.37),
                }}
              >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#7DD3FC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                </svg>
                <span>Nước</span>
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  background: "rgba(19, 62, 48, 0.93)",
                  border: "2px solid #A8DF9B",
                  borderRadius: 16,
                  padding: "12px 20px",
                  color: "#FFFFFF",
                  fontSize: 30,
                  fontWeight: 800,
                  boxShadow: "0 10px 24px rgba(0, 0, 0, 0.26)",
                  ...springPop(21.77),
                }}
              >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FCD34D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                <span>Năng lượng</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cảnh 3A Warning Card */}
      {warnOpacity > 0 && (
        <div style={{ ...overlayZoneStyle, top: 130, opacity: warnOpacity }}>
          <div
            style={{
              width: "100%",
              maxWidth: 760,
              textAlign: "center",
              background: "rgba(15, 28, 23, 0.91)",
              border: "2px solid rgba(252, 211, 77, 0.58)",
              borderRadius: 22,
              padding: "18px 28px",
              boxShadow: "0 14px 32px rgba(0, 0, 0, 0.3)",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: "#FCD34D",
                marginBottom: 8,
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FCD34D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              <span>TÚI GIẤY • DÙNG 1 LẦN</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{ fontSize: 35, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.25 }}>
                Liên tục sử dụng rồi vứt bỏ
              </div>
              {frame >= secToFrames(25.0) && (
                <div
                  style={{
                    fontSize: 29,
                    fontWeight: 700,
                    color: "#F6F2E9",
                    opacity: warnLine2In * 0.94,
                    transform: `translateY(${interpolate(warnLine2In, [0, 1], [8, 0])}px)`,
                  }}
                >
                  → Tác động tiêu cực đến môi trường
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Cảnh 3B Cloth Bag Comparison Card */}
      {clothCardOpacity > 0 && (
        <div style={{ ...overlayZoneStyle, top: 130, opacity: clothCardOpacity }}>
          <div
            style={{
              width: "100%",
              maxWidth: 760,
              textAlign: "center",
              background: "rgba(19, 62, 48, 0.92)",
              border: "2px solid rgba(168, 223, 155, 0.62)",
              borderRadius: 22,
              padding: "18px 28px",
              boxShadow: "0 14px 32px rgba(0, 0, 0, 0.3)",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: "#A8DF9B",
                marginBottom: 8,
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#A8DF9B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span>TÚI VẢI • TÁI SỬ DỤNG</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{ fontSize: 35, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.25 }}>
                Độ bền cao – Sử dụng nhiều lần
              </div>
              {frame >= secToFrames(35.0) && (
                <div
                  style={{
                    fontSize: 29,
                    fontWeight: 700,
                    color: "#E2F0DB",
                    opacity: clothLine2In * 0.95,
                    transform: `translateY(${interpolate(clothLine2In, [0, 1], [8, 0])}px)`,
                  }}
                >
                  → Giảm nhu cầu túi dùng một lần
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Cảnh 4 Habit Pill */}
      {habitOpacity > 0 && (
        <div style={{ ...overlayZoneStyle, top: 220, opacity: habitOpacity }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              background: "rgba(19, 62, 48, 0.93)",
              border: "2px solid #A8DF9B",
              borderRadius: 999,
              padding: "14px 32px",
              color: "#FFFFFF",
              fontSize: 30,
              fontWeight: 800,
              boxShadow: "0 12px 30px rgba(0, 0, 0, 0.3)",
              ...springPop(46.55),
            }}
          >
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#A8DF9B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
            <span>Thay đổi chất liệu → Thay đổi thói quen</span>
          </div>
        </div>
      )}

      {/* Cảnh 5: REUSE End Card (50.90s -> 54.50s) */}
      <Sequence from={secToFrames(50.9)} durationInFrames={secToFrames(3.6)}>
        <AbsoluteFill style={{ backgroundColor: "#133E30" }}>
          <div
            style={{
              position: "absolute",
              width: 620,
              height: 620,
              borderRadius: "50%",
              backgroundColor: "#2C5C43",
              opacity: 0.5,
              top: -180,
              right: -200,
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 680,
              height: 680,
              borderRadius: "50%",
              backgroundColor: "#2C5C43",
              opacity: 0.5,
              bottom: 180,
              left: -240,
            }}
          />

          <div
            style={{
              position: "absolute",
              left: 90,
              width: 900,
              top: 0,
              bottom: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                fontSize: 120,
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: "0.08em",
                color: "#B6DFA3",
                opacity: reuseH1,
                transform: `translateY(${interpolate(reuseH1, [0, 1], [18, 0])}px) scale(${interpolate(
                  reuseH1,
                  [0, 1],
                  [0.94, 1]
                )})`,
              }}
            >
              REUSE
            </div>

            <div
              style={{
                width: 140,
                height: 5,
                backgroundColor: "#B6DFA3",
                borderRadius: 999,
                transform: `scaleX(${reuseBar})`,
                opacity: reuseBar,
              }}
            />

            <div
              style={{
                fontSize: 44,
                fontWeight: 700,
                lineHeight: 1.35,
                color: "#FFFFFF",
                opacity: reuseBody,
                transform: `translateY(${interpolate(reuseBody, [0, 1], [12, 0])}px)`,
              }}
            >
              Tái sử dụng những gì đang có
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

/* =========================================================
 * SCENE 1: Đối thoại mở đầu tại bàn nước (0.00s -> 17.60s)
 * ========================================================= */
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Gentle push-in toward Bạn 3 starting at 10.1s (frame 303 -> 528)
  const pushProgress = interpolate(frame, [secToFrames(10.1), secToFrames(17.3)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stageScale = interpolate(pushProgress, [0, 1], [1, 1.06]);
  const stageX = interpolate(pushProgress, [0, 1], [0, 22]);
  const stageY = interpolate(pushProgress, [0, 1], [0, 12]);

  // Topic card (0.25s -> 3.85s)
  const topicStart = secToFrames(0.25);
  const topicDur = secToFrames(3.6);
  const topicLocal = frame - topicStart;
  const topicIn = spring({
    frame: Math.max(0, topicLocal),
    fps,
    config: { damping: 15, stiffness: 170 },
  });
  const topicOpacity =
    topicLocal >= 0 && topicLocal <= topicDur
      ? fadeEnvelope(topicLocal, topicDur, 8, 8)
      : 0;
  const topicY = interpolate(topicIn, [0, 1], [22, 0]);

  // Resource chips (13.40s -> 17.45s)
  const chipsStart = secToFrames(13.4);
  const chipsDur = secToFrames(4.05);
  const chipsLocal = frame - chipsStart;
  const chipsOpacity =
    chipsLocal >= 0 && chipsLocal <= chipsDur
      ? fadeEnvelope(chipsLocal, chipsDur, 7, 7)
      : 0;

  const chipAnim = (atSec: number) => {
    const s = spring({
      frame: Math.max(0, frame - secToFrames(atSec)),
      fps,
      config: { damping: 12, stiffness: 220 },
    });
    const visible = frame >= secToFrames(atSec);
    return {
      opacity: visible ? s : 0,
      transform: `scale(${interpolate(s, [0, 1], [0.78, 1])}) translateY(${interpolate(s, [0, 1], [14, 0])}px)`,
    };
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D1D17" }}>
      <AbsoluteFill
        style={{
          transformOrigin: "35% 44%",
          transform: `translate(${stageX}px, ${stageY}px) scale(${stageScale})`,
        }}
      >
        <OffthreadVideo
          src={staticFile("assets/video/c1_dialogue.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* Topic Card */}
      <TopicQuestionBadge
        subject="CỐC GIẤY & ỐNG HÚT GIẤY"
        opacity={topicOpacity}
        top={230}
        animStyle={{ transform: `translateY(${topicY}px)` }}
      />

      {/* Resource Chips: Gỗ, Nước, Năng lượng */}
      {chipsOpacity > 0 && (
        <div style={{ ...overlayZoneStyle, top: 270, opacity: chipsOpacity }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <div
              style={{
                background: "rgba(12, 24, 19, 0.88)",
                border: "1.5px solid rgba(168, 223, 155, 0.45)",
                borderRadius: 999,
                padding: "10px 26px",
                fontSize: 28,
                fontWeight: 700,
                color: "#F6F2E9",
              }}
            >
              Sản xuất giấy vẫn cần:
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    background: "rgba(19, 62, 48, 0.93)",
                    border: "2px solid #A8DF9B",
                    borderRadius: 16,
                    padding: "12px 20px",
                    color: "#FFFFFF",
                    fontSize: 30,
                    fontWeight: 800,
                    boxShadow: "0 10px 24px rgba(0, 0, 0, 0.26)",
                    ...chipAnim(15.45),
                  }}
                >
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#A8DF9B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22v-7" />
                    <path d="M17 14c2.2 0 4-1.8 4-4 0-2-1.5-3.6-3.4-3.9A5 5 0 0 0 7.4 6.1C5.5 6.4 4 8 4 10c0 2.2 1.8 4 4 4h9z" />
                  </svg>
                  <span>Gỗ</span>
                </div>

                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    background: "rgba(19, 62, 48, 0.93)",
                    border: "2px solid #A8DF9B",
                    borderRadius: 16,
                    padding: "12px 20px",
                    color: "#FFFFFF",
                    fontSize: 30,
                    fontWeight: 800,
                    boxShadow: "0 10px 24px rgba(0, 0, 0, 0.26)",
                    ...chipAnim(16.18),
                  }}
                >
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#7DD3FC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                  </svg>
                  <span>Nước</span>
                </div>

                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    background: "rgba(19, 62, 48, 0.93)",
                    border: "2px solid #A8DF9B",
                    borderRadius: 16,
                    padding: "12px 20px",
                    color: "#FFFFFF",
                    fontSize: 30,
                    fontWeight: 800,
                    boxShadow: "0 10px 24px rgba(0, 0, 0, 0.26)",
                    ...chipAnim(16.55),
                  }}
                >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FCD34D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                <span>Năng lượng</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* =========================================================
 * SCENE 2A: Hạn chế ống hút giấy (17.60s -> 24.10s)
 * ========================================================= */
export const Scene2A: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoomScale = interpolate(frame, [secToFrames(3.5), secToFrames(6.4)], [1, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardDur = secToFrames(6.05);
  const cardLocal = frame - secToFrames(0.25);
  const cardOpacity =
    cardLocal >= 0 && cardLocal <= cardDur ? fadeEnvelope(cardLocal, cardDur, 8, 7) : 0;

  const line1Spring = spring({
    frame: Math.max(0, frame - secToFrames(0.85)),
    fps,
    config: { damping: 15, stiffness: 200 },
  });
  const line2Spring = spring({
    frame: Math.max(0, frame - secToFrames(3.8)),
    fps,
    config: { damping: 15, stiffness: 200 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D1D17" }}>
      <AbsoluteFill style={{ transformOrigin: "50% 58%", transform: `scale(${zoomScale})` }}>
        <Sequence from={0} durationInFrames={secToFrames(3.5)}>
          <OffthreadVideo
            muted
            src={staticFile("assets/video/c2_straw_react.mp4")}
            style={{ width: 1080, height: 1920, objectFit: "cover" }}
          />
        </Sequence>
        <Sequence from={secToFrames(3.5)} durationInFrames={secToFrames(3.0)}>
          <OffthreadVideo
            muted
            src={staticFile("assets/video/c2_straw_closeup.mp4")}
            style={{ width: 1080, height: 1920, objectFit: "cover" }}
          />
        </Sequence>
      </AbsoluteFill>

      {cardOpacity > 0 && (
        <div
          style={{
            ...overlayZoneStyle,
            top: 120,
            opacity: cardOpacity,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 760,
              textAlign: "center",
              background: "rgba(15, 28, 23, 0.91)",
              border: "2px solid rgba(252, 211, 77, 0.58)",
              borderRadius: 22,
              padding: "18px 28px",
              boxShadow: "0 14px 32px rgba(0, 0, 0, 0.3)",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: "#FCD34D",
                marginBottom: 8,
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FCD34D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              <span>HẠN CHẾ • ỐNG HÚT GIẤY</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 1.25,
                  opacity: frame >= secToFrames(0.85) ? line1Spring : 0,
                  transform: `translateY(${interpolate(line1Spring, [0, 1], [8, 0])}px)`,
                }}
              >
                Mềm &amp; nhiễm bẩn
              </div>
              {frame >= secToFrames(3.8) && (
                <div
                  style={{
                    fontSize: 30,
                    fontWeight: 700,
                    color: "#F6F2E9",
                    opacity: line2Spring * 0.94,
                    transform: `translateY(${interpolate(line2Spring, [0, 1], [8, 0])}px)`,
                  }}
                >
                  → Khó thu gom &amp; tái chế
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* =========================================================
 * SCENE 2B: Lớp phủ nhựa ly giấy (24.10s -> 32.40s)
 * ========================================================= */
export const Scene2B: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tagLocal = frame - secToFrames(0.3);
  const tagDur = secToFrames(7.75);
  const tagOpacity =
    tagLocal >= 0 && tagLocal <= tagDur ? fadeEnvelope(tagLocal, tagDur, 8, 7) : 0;

  const line2Spring = spring({
    frame: Math.max(0, frame - secToFrames(5.2)),
    fps,
    config: { damping: 15, stiffness: 190 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D1D17" }}>
      <Sequence from={0} durationInFrames={132}>
        <OffthreadVideo
          muted
          playbackRate={0.875}
          src={staticFile("assets/video/c2_cup_inside.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>
      <Sequence from={132} durationInFrames={117}>
        <OffthreadVideo
          muted
          playbackRate={0.795}
          src={staticFile("assets/video/c2_cup_rotate.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {tagOpacity > 0 && (
        <div
          style={{
            ...overlayZoneStyle,
            top: 120,
            opacity: tagOpacity,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 760,
              textAlign: "center",
              background: "rgba(15, 28, 23, 0.91)",
              border: "2px solid rgba(168, 223, 155, 0.52)",
              borderRadius: 22,
              padding: "18px 28px",
              boxShadow: "0 14px 32px rgba(0, 0, 0, 0.3)",
            }}
          >
            <div
              style={{
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: "#A8DF9B",
                marginBottom: 8,
              }}
            >
              HẠN CHẾ • LY GIẤY
            </div>
            <div
              style={{
                fontSize: 34,
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 1.25,
              }}
            >
              Lớp phủ nhựa chống thấm bên trong
            </div>
            {frame >= secToFrames(5.2) && (
              <div
                style={{
                  marginTop: 6,
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#FCD34D",
                  opacity: line2Spring,
                  transform: `translateY(${interpolate(line2Spring, [0, 1], [8, 0])}px)`,
                }}
              >
                → Tái chế phức tạp hơn
              </div>
            )}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* =========================================================
 * SCENE 2C: Infographic 500+ TỶ ly (32.40s -> 38.00s)
 * ========================================================= */
export const Scene2C: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cupSpring = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: { damping: 13, stiffness: 170 },
  });

  // Counter animates from 0 -> 500 over 0.4s -> 1.65s (lands right on "500 tỷ")
  const countProgress = interpolate(frame, [secToFrames(0.35), secToFrames(1.6)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const easedCount = 1 - Math.pow(1 - countProgress, 3);
  const displayNumber = Math.round(easedCount * 500);

  const labelIn = interpolate(frame, [secToFrames(0.65), secToFrames(1.0)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const metaIn = interpolate(frame, [secToFrames(1.1), secToFrames(1.55)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#133E30", fontFamily: FONT_FAMILY }}>
      <div
        style={{
          position: "absolute",
          width: 560,
          height: 560,
          borderRadius: "50%",
          backgroundColor: "#2E6248",
          opacity: 0.45,
          top: -160,
          left: -180,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 640,
          height: 640,
          borderRadius: "50%",
          backgroundColor: "#2E6248",
          opacity: 0.45,
          bottom: 220,
          right: -220,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 140,
          width: 800,
          top: 330,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            opacity: cupSpring,
            transform: `scale(${interpolate(cupSpring, [0, 1], [0.8, 1])}) translateY(${interpolate(
              cupSpring,
              [0, 1],
              [18, 0]
            )}px)`,
          }}
        >
          <svg width="130" height="130" viewBox="0 0 100 100">
            <path d="M22 25 L32 91 H68 L78 25" fill="#d9bb90" stroke="#f6f2e9" strokeWidth="2.2" />
            <ellipse cx="50" cy="25" rx="28" ry="8" fill="#f6f2e9" stroke="#d9bb90" strokeWidth="2" />
            <ellipse cx="50" cy="25" rx="23" ry="5" fill="#c4cbd0" />
            <path d="M35 20 L42 5" stroke="#e2f0db" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M64 28 L88 12" stroke="#a8df9b" strokeWidth="1.5" strokeDasharray="3 2" />
            <circle cx="88" cy="12" r="3.5" fill="#a8df9b" />
          </svg>
        </div>

        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.06em",
            color: "#B4D6B9",
            opacity: labelIn,
          }}
        >
          ƯỚC TÍNH TOÀN CẦU MỖI NĂM
        </div>

        <div
          style={{
            fontSize: 118,
            fontWeight: 800,
            lineHeight: 1,
            color: "#A8DF9B",
            letterSpacing: "-0.02em",
          }}
        >
          {displayNumber}+ TỶ
        </div>

        <div
          style={{
            fontSize: 38,
            fontWeight: 800,
            lineHeight: 1.28,
            color: "#FFFFFF",
            opacity: labelIn,
          }}
        >
          Chiếc ly dùng một lần
          <br />
          được tiêu thụ
        </div>

        <div
          style={{
            width: 140,
            height: 4,
            borderRadius: 999,
            backgroundColor: "#A8DF9B",
            opacity: metaIn * 0.75,
          }}
        />

        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#E2F0DB",
            backgroundColor: "rgba(12, 24, 19, 0.45)",
            border: "1.5px solid rgba(168, 223, 155, 0.35)",
            borderRadius: 999,
            padding: "12px 24px",
            opacity: metaIn,
          }}
        >
          Nguồn: Resources, Conservation &amp; Recycling (2023)
        </div>

        <div
          style={{
            fontSize: 28,
            fontWeight: 500,
            lineHeight: 1.4,
            color: "#CDE3CF",
            maxWidth: 640,
            opacity: metaIn,
          }}
        >
          *Số liệu bao gồm các loại ly dùng một lần, không chỉ riêng ly giấy.
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* =========================================================
 * SCENE 3: Giải pháp & Thay đổi thói quen (38.00s -> 63.30s)
 * ========================================================= */
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgesLocal = frame - secToFrames(12.6);
  const badgesDur = secToFrames(5.7);
  const badgesOpacity =
    badgesLocal >= 0 && badgesLocal <= badgesDur ? fadeEnvelope(badgesLocal, badgesDur, 6, 7) : 0;

  const strawSpring = spring({
    frame: Math.max(0, frame - secToFrames(12.9)),
    fps,
    config: { damping: 13, stiffness: 200 },
  });
  const bottleSpring = spring({
    frame: Math.max(0, frame - secToFrames(15.5)),
    fps,
    config: { damping: 13, stiffness: 200 },
  });

  const insightLocal = frame - secToFrames(18.8);
  const insightDur = secToFrames(6.2);
  const insightOpacity =
    insightLocal >= 0 && insightLocal <= insightDur
      ? fadeEnvelope(insightLocal, insightDur, 8, 7)
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D1D17" }}>
      <Sequence from={0} durationInFrames={secToFrames(18.5)}>
        <OffthreadVideo
          src={staticFile("assets/video/c3_solution_talk.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>
      <Sequence from={secToFrames(18.5)} durationInFrames={secToFrames(6.8)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/c3_drink_direct.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {badgesOpacity > 0 && (
        <div style={{ ...overlayZoneStyle, top: 280, opacity: badgesOpacity }}>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              gap: 16,
              width: "100%",
            }}
          >
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: 12,
                background: "rgba(19, 62, 48, 0.93)",
                border: "2px solid #A8DF9B",
                borderRadius: 20,
                padding: "16px 20px",
                boxShadow: "0 12px 28px rgba(0, 0, 0, 0.28)",
                opacity: frame >= secToFrames(12.9) ? strawSpring : 0,
                transform: `scale(${interpolate(strawSpring, [0, 1], [0.85, 1])}) translateY(${interpolate(
                  strawSpring,
                  [0, 1],
                  [16, 0]
                )}px)`,
              }}
            >
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#A8DF9B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <path d="M20 6L9 17l-5-5" />
              </svg>
              <div>
                <div style={{ fontSize: 30, fontWeight: 800, color: "#FFFFFF" }}>
                  Ống hút Inox
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, color: "#A8DF9B" }}>
                  Tái sử dụng nhiều lần
                </div>
              </div>
            </div>

            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: 12,
                background: "rgba(19, 62, 48, 0.93)",
                border: "2px solid #A8DF9B",
                borderRadius: 20,
                padding: "16px 20px",
                boxShadow: "0 12px 28px rgba(0, 0, 0, 0.28)",
                opacity: frame >= secToFrames(15.5) ? bottleSpring : 0,
                transform: `scale(${interpolate(bottleSpring, [0, 1], [0.85, 1])}) translateY(${interpolate(
                  bottleSpring,
                  [0, 1],
                  [16, 0]
                )}px)`,
              }}
            >
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#A8DF9B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <path d="M9 3h6v3l2 3v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l2-3V3z" />
                <line x1="9" y1="6" x2="15" y2="6" />
              </svg>
              <div>
                <div style={{ fontSize: 30, fontWeight: 800, color: "#FFFFFF" }}>
                  Bình nước cá nhân
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, color: "#A8DF9B" }}>
                  Mang theo mỗi ngày
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {insightOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            left: 140,
            width: 800,
            top: 990,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
            fontFamily: FONT_FAMILY,
            opacity: insightOpacity,
          }}
        >
          <div
            style={{
              background: "rgba(19, 62, 48, 0.93)",
              border: "2px solid #A8DF9B",
              borderRadius: 999,
              padding: "12px 28px",
              boxShadow: "0 10px 24px rgba(0, 0, 0, 0.28)",
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: "0.04em",
              color: "#A8DF9B",
            }}
          >
            HẠN CHẾ ĐỒ DÙNG MỘT LẦN
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* =========================================================
 * SCENE 4: Tổng kết & End Card (63.30s -> 74.00s)
 * ========================================================= */
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pillLocal = frame - secToFrames(3.95);
  const pillDur = secToFrames(1.9);
  const pillSpring = spring({
    frame: Math.max(0, pillLocal),
    fps,
    config: { damping: 12, stiffness: 210 },
  });
  const pillOpacity =
    pillLocal >= 0 && pillLocal <= pillDur
      ? pillSpring * fadeEnvelope(pillLocal, pillDur, 4, 6)
      : 0;

  const endFrame = frame - secToFrames(5.9);
  const endTagIn = interpolate(endFrame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const endH1In = spring({
    frame: Math.max(0, endFrame - 2),
    fps,
    config: { damping: 16, stiffness: 180 },
  });
  const endH2In = spring({
    frame: Math.max(0, endFrame - 5),
    fps,
    config: { damping: 16, stiffness: 180 },
  });
  const endBodyIn = interpolate(endFrame, [7, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#133E30", fontFamily: FONT_FAMILY }}>
      <Sequence from={0} durationInFrames={secToFrames(5.9)}>
        <OffthreadVideo
          src={staticFile("assets/video/c4_outro_cheers.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {pillOpacity > 0 && (
        <div
          style={{
            ...overlayZoneStyle,
            top: 290,
            opacity: pillOpacity,
            transform: `scale(${interpolate(pillSpring, [0, 1], [0.78, 1])})`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              background: "rgba(19, 62, 48, 0.94)",
              border: "2.5px solid #A8DF9B",
              borderRadius: 999,
              padding: "16px 28px",
              color: "#FFFFFF",
              fontSize: 32,
              fontWeight: 800,
              boxShadow: "0 12px 30px rgba(0, 0, 0, 0.3)",
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#A8DF9B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
            <span>Lựa chọn xanh bền vững!</span>
          </div>
        </div>
      )}

      {/* End Card (5.90s -> 10.70s) */}
      <Sequence from={secToFrames(5.9)} durationInFrames={secToFrames(4.8)}>
        <AbsoluteFill style={{ backgroundColor: "#133E30" }}>
          <div
            style={{
              position: "absolute",
              width: 620,
              height: 620,
              borderRadius: "50%",
              backgroundColor: "#2C5C43",
              opacity: 0.5,
              top: -180,
              right: -200,
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 680,
              height: 680,
              borderRadius: "50%",
              backgroundColor: "#2C5C43",
              opacity: 0.5,
              bottom: 180,
              left: -240,
            }}
          />

          <div
            style={{
              position: "absolute",
              left: 90,
              width: 900,
              top: 0,
              bottom: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                fontSize: 120,
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: "0.08em",
                color: "#B6DFA3",
                opacity: endH1In,
                transform: `translateY(${interpolate(endH1In, [0, 1], [18, 0])}px) scale(${interpolate(
                  endH1In,
                  [0, 1],
                  [0.94, 1]
                )})`,
              }}
            >
              REDUCE
            </div>

            <div
              style={{
                width: 140,
                height: 5,
                backgroundColor: "#B6DFA3",
                borderRadius: 999,
                transform: `scaleX(${endH2In})`,
                opacity: endH2In,
              }}
            />

            <div
              style={{
                fontSize: 44,
                fontWeight: 700,
                lineHeight: 1.35,
                color: "#FFFFFF",
                opacity: endBodyIn,
                transform: `translateY(${interpolate(endBodyIn, [0, 1], [12, 0])}px)`,
              }}
            >
              Giảm sử dụng đồ dùng một lần
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

/* =========================================================
 * PART 4: Xe điện -> Giao thông công cộng, Đi bộ & Xe đạp (0.00s -> 63.30s local)
 * ========================================================= */
export const Part4Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const springPop = (atSec: number) => {
    const s = spring({
      frame: Math.max(0, frame - secToFrames(atSec)),
      fps,
      config: { damping: 13, stiffness: 210 },
    });
    const visible = frame >= secToFrames(atSec);
    return {
      opacity: visible ? s : 0,
      transform: `scale(${interpolate(s, [0, 1], [0.82, 1])}) translateY(${interpolate(s, [0, 1], [12, 0])}px)`,
    };
  };

  const windowOpacity = (startSec: number, endSec: number, inF = 7, outF = 7) => {
    const local = frame - secToFrames(startSec);
    const dur = secToFrames(endSec - startSec);
    return local >= 0 && local <= dur ? fadeEnvelope(local, dur, inF, outF) : 0;
  };

  // 4.1 Topic Pill (0.25s -> 3.60s)
  const topicOpacity = windowOpacity(0.25, 3.6);

  // 4.2 UNEP CO2 Stat Card (8.80s -> 15.65s)
  const statOpacity = windowOpacity(8.8, 15.65);

  // 4.3 Production Impact Chips (19.60s -> 25.80s)
  const prodChipsOpacity = windowOpacity(19.6, 25.8, 6, 6);

  // 4.3 Charging Electricity Warning Card (26.35s -> 32.10s)
  const gridOpacity = windowOpacity(26.35, 32.1);

  // 4.4 Public Transport Card (34.60s -> 41.55s)
  const metroOpacity = windowOpacity(34.6, 41.55);

  // 4.5 Walk & Bike Chips (43.80s -> 49.50s)
  const walkOpacity = windowOpacity(43.8, 49.5);

  // 4.6 Summary Pill (56.60s -> 59.60s)
  const summaryPillOpacity = windowOpacity(56.6, 59.6);

  // 4.6 RETHINK End Card (59.70s -> 63.30s)
  const endFrame = frame - secToFrames(59.7);
  const endH1 = spring({
    frame: Math.max(0, endFrame),
    fps,
    config: { damping: 13, stiffness: 185 },
  });
  const endBar = spring({
    frame: Math.max(0, endFrame - 4),
    fps,
    config: { damping: 15, stiffness: 180 },
  });
  const endBody = spring({
    frame: Math.max(0, endFrame - 8),
    fps,
    config: { damping: 15, stiffness: 170 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D1D17", fontFamily: FONT_FAMILY }}>
      {/* Shot 1 (0.00s -> 4.80s): Xe điện đi tới (cắt trước lúc xa mờ ở 2:32) */}
      <Sequence from={0} durationInFrames={secToFrames(4.8)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p4_long_1_front.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* Shot 2 (4.80s -> 15.90s): Ngoại thất & động cơ điện xe dien.mp4 (UNEP -30% CO2) */}
      <Sequence from={secToFrames(4.8)} durationInFrames={secToFrames(11.1)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p4_xedien_ext.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* Shot 3 (15.90s -> 26.30s): Đồng hồ, cốp pin lithium & động cơ sau (Sản xuất & Pin) */}
      <Sequence from={secToFrames(15.9)} durationInFrames={secToFrames(10.4)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p4_xedien_prod.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* Shot 4 (26.30s -> 32.30s): Khai thác khoáng sản / nhiên liệu hóa thạch (khaithac.mp4 - 3 cú máy nối mượt) */}
      {[
        { from: 26.3, dur: 2.1, start: 14.45 },
        { from: 28.4, dur: 1.8, start: 17.35 },
        { from: 30.2, dur: 2.1, start: 21.55 },
      ].map((seg) => (
        <Sequence
          key={`p4-khaithac-${seg.from}`}
          from={secToFrames(seg.from)}
          durationInFrames={secToFrames(seg.dur)}
        >
          <OffthreadVideo
            muted
            startFrom={secToFrames(seg.start)}
            src={staticFile("assets/video/khaithac.mp4")}
            style={{
              width: 1080,
              height: 1920,
              objectFit: "cover",
              filter: "contrast(1.06) saturate(1.08)",
            }}
          />
        </Sequence>
      ))}

      {/* Shot 5 (32.30s -> 37.30s): Ga Ba Son — Metro tới & mở cửa */}
      <Sequence from={secToFrames(32.3)} durationInFrames={secToFrames(5.0)}>
        <OffthreadVideo
          muted
          startFrom={secToFrames(3.0)}
          src={staticFile("assets/video/p4_long_5_station.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* Shot 6 (37.30s -> 44.00s): Ngồi trên tàu Metro */}
      <Sequence from={secToFrames(37.3)} durationInFrames={secToFrames(6.7)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p4_long_6_inside.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* Shot 7 (44.00s -> 59.70s): Cảnh đi bộ đoạn sau (9.00s -> 22.00s, bỏ khúc đầu Public Bank) */}
      <Sequence from={secToFrames(44.0)} durationInFrames={secToFrames(15.7)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p4_long_7_walk_later.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* 4.1 Topic Pill */}
      <TopicQuestionBadge subject="XE ĐIỆN" opacity={topicOpacity} top={210} animStyle={springPop(0.25)} />

      {/* 4.2 UNEP Stat Card */}
      {statOpacity > 0 && (
        <div style={{ ...overlayZoneStyle, top: 150, opacity: statOpacity }}>
          <div
            style={{
              width: "100%",
              maxWidth: 740,
              textAlign: "center",
              background: "rgba(15, 28, 23, 0.92)",
              border: "2px solid rgba(168, 223, 155, 0.6)",
              borderRadius: 24,
              padding: "20px 30px",
              boxShadow: "0 16px 36px rgba(0, 0, 0, 0.35)",
              ...springPop(8.8),
            }}
          >
            <div
              style={{
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: "#B4D6B9",
                marginBottom: 4,
              }}
            >
              NGHIÊN CỨU HỖ TRỢ BỞI UNEP • VIỆT NAM
            </div>
            <div
              style={{
                fontSize: 82,
                fontWeight: 800,
                lineHeight: 1.05,
                color: "#A8DF9B",
                margin: "6px 0",
                ...springPop(13.25),
              }}
            >
              -30% CO₂
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.3 }}>
              Khi thay xe máy xăng bằng xe máy điện
            </div>
          </div>
        </div>
      )}

      {/* 4.3 Production Chips */}
      {prodChipsOpacity > 0 && (
        <div style={{ ...overlayZoneStyle, top: 210, opacity: prodChipsOpacity }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <div
              style={{
                background: "rgba(12, 24, 19, 0.88)",
                border: "1.5px solid rgba(252, 211, 77, 0.5)",
                borderRadius: 999,
                padding: "10px 26px",
                fontSize: 28,
                fontWeight: 700,
                color: "#FCD34D",
              }}
            >
              Toàn bộ quá trình sản xuất:
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  background: "rgba(19, 62, 48, 0.93)",
                  border: "2px solid #FCD34D",
                  borderRadius: 16,
                  padding: "12px 20px",
                  color: "#FFFFFF",
                  fontSize: 29,
                  fontWeight: 800,
                  boxShadow: "0 10px 24px rgba(0, 0, 0, 0.28)",
                  ...springPop(20.85),
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FCD34D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
                <span>Lithium</span>
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  background: "rgba(19, 62, 48, 0.93)",
                  border: "2px solid #FCD34D",
                  borderRadius: 16,
                  padding: "12px 20px",
                  color: "#FFFFFF",
                  fontSize: 29,
                  fontWeight: 800,
                  boxShadow: "0 10px 24px rgba(0, 0, 0, 0.28)",
                  ...springPop(21.69),
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#A8DF9B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="16" height="10" rx="2" ry="2" />
                  <line x1="22" y1="11" x2="22" y2="13" />
                </svg>
                <span>Sản xuất pin</span>
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  background: "rgba(19, 62, 48, 0.93)",
                  border: "2px solid #FCD34D",
                  borderRadius: 16,
                  padding: "12px 20px",
                  color: "#FFFFFF",
                  fontSize: 29,
                  fontWeight: 800,
                  boxShadow: "0 10px 24px rgba(0, 0, 0, 0.28)",
                  ...springPop(22.53),
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7DD3FC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                <span>Nguồn điện sạc</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4.3 Fossil Fuel Grid Warning Card */}
      {gridOpacity > 0 && (
        <div style={{ ...overlayZoneStyle, top: 130, opacity: gridOpacity }}>
          <div
            style={{
              width: "100%",
              maxWidth: 760,
              textAlign: "center",
              background: "rgba(15, 28, 23, 0.91)",
              border: "2px solid rgba(252, 211, 77, 0.58)",
              borderRadius: 22,
              padding: "18px 28px",
              boxShadow: "0 14px 32px rgba(0, 0, 0, 0.3)",
              ...springPop(26.35),
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: "#FCD34D",
                marginBottom: 8,
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FCD34D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              <span>NGUỒN ĐIỆN SẠC XE</span>
            </div>
            <div style={{ fontSize: 34, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.25 }}>
              Có thể đến từ nhiên liệu hóa thạch
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, color: "#F6F2E9", marginTop: 6 }}>
              → Tùy cơ cấu sản xuất điện từng quốc gia
            </div>
          </div>
        </div>
      )}

      {/* 4.4 Metro & Bus Card */}
      {metroOpacity > 0 && (
        <div style={{ ...overlayZoneStyle, top: 140, opacity: metroOpacity }}>
          <div
            style={{
              width: "100%",
              maxWidth: 760,
              textAlign: "center",
              background: "rgba(19, 62, 48, 0.92)",
              border: "2px solid rgba(168, 223, 155, 0.62)",
              borderRadius: 22,
              padding: "18px 28px",
              boxShadow: "0 14px 32px rgba(0, 0, 0, 0.3)",
              ...springPop(34.6),
            }}
          >
            <div
              style={{
                fontSize: 25,
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: "#A8DF9B",
                marginBottom: 8,
              }}
            >
              CÔNG CỘNG • XE BUÝT &amp; METRO
            </div>
            <div style={{ fontSize: 32, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.25 }}>
              Nhiều người di chuyển chung 1 phương tiện
            </div>
            <div style={{ fontSize: 29, fontWeight: 700, color: "#E2F0DB", marginTop: 6 }}>
              → Giảm phát thải bình quân / hành khách
            </div>
          </div>
        </div>
      )}

      {/* 4.5 Short Distance: Walk & Bike Chips */}
      {walkOpacity > 0 && (
        <div style={{ ...overlayZoneStyle, top: 115, opacity: walkOpacity }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <div
              style={{
                background: "rgba(12, 24, 19, 0.88)",
                border: "1.5px solid rgba(168, 223, 155, 0.48)",
                borderRadius: 999,
                padding: "10px 26px",
                fontSize: 28,
                fontWeight: 700,
                color: "#F6F2E9",
              }}
            >
              Quãng đường ngắn — Ưu tiên hàng đầu:
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 16 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  background: "rgba(19, 62, 48, 0.93)",
                  border: "2px solid #A8DF9B",
                  borderRadius: 18,
                  padding: "14px 26px",
                  color: "#FFFFFF",
                  fontSize: 32,
                  fontWeight: 800,
                  boxShadow: "0 10px 24px rgba(0, 0, 0, 0.28)",
                  ...springPop(44.0),
                }}
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#A8DF9B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="13" cy="4" r="2" />
                  <path d="M10 22l2-7 3 3v4" />
                  <path d="M9 11l3-3 4 2 2 3" />
                  <path d="M7 21l3-6" />
                </svg>
                <span>Đi bộ</span>
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  background: "rgba(19, 62, 48, 0.93)",
                  border: "2px solid #A8DF9B",
                  borderRadius: 18,
                  padding: "14px 26px",
                  color: "#FFFFFF",
                  fontSize: 32,
                  fontWeight: 800,
                  boxShadow: "0 10px 24px rgba(0, 0, 0, 0.28)",
                  ...springPop(44.6),
                }}
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7DD3FC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="5.5" cy="17.5" r="3.5" />
                  <circle cx="18.5" cy="17.5" r="3.5" />
                  <path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h2" />
                </svg>
                <span>Xe đạp</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4.6 Summary Pill */}
      {summaryPillOpacity > 0 && (
        <div style={{ ...overlayZoneStyle, top: 220, opacity: summaryPillOpacity }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              background: "rgba(19, 62, 48, 0.93)",
              border: "2px solid #A8DF9B",
              borderRadius: 999,
              padding: "14px 34px",
              color: "#FFFFFF",
              fontSize: 32,
              fontWeight: 800,
              boxShadow: "0 12px 30px rgba(0, 0, 0, 0.3)",
              ...springPop(56.6),
            }}
          >
            <span>Chọn cách di chuyển phù hợp hơn</span>
          </div>
        </div>
      )}

      {/* 4.6 End Card: RETHINK (59.70s -> 63.30s) */}
      <Sequence from={secToFrames(59.7)} durationInFrames={secToFrames(3.6)}>
        <AbsoluteFill style={{ backgroundColor: "#133E30" }}>
          <div
            style={{
              position: "absolute",
              width: 620,
              height: 620,
              borderRadius: "50%",
              backgroundColor: "#2C5C43",
              opacity: 0.5,
              top: -180,
              right: -200,
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 680,
              height: 680,
              borderRadius: "50%",
              backgroundColor: "#2C5C43",
              opacity: 0.5,
              bottom: 180,
              left: -240,
            }}
          />

          <div
            style={{
              position: "absolute",
              left: 90,
              width: 900,
              top: 0,
              bottom: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                fontSize: 120,
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: "0.08em",
                color: "#B6DFA3",
                opacity: endH1,
                transform: `translateY(${interpolate(endH1, [0, 1], [18, 0])}px) scale(${interpolate(
                  endH1,
                  [0, 1],
                  [0.94, 1]
                )})`,
              }}
            >
              RETHINK
            </div>

            <div
              style={{
                width: 140,
                height: 5,
                backgroundColor: "#B6DFA3",
                borderRadius: 999,
                transform: `scaleX(${endBar})`,
                opacity: endBar,
              }}
            />

            <div
              style={{
                fontSize: 44,
                fontWeight: 700,
                lineHeight: 1.35,
                color: "#FFFFFF",
                opacity: endBody,
                transform: `translateY(${interpolate(endBody, [0, 1], [12, 0])}px)`,
              }}
            >
              Suy nghĩ lại về cách di chuyển
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

/* =========================================================
 * PART 5: Kết thúc - Tổng kết 4 lựa chọn & Thông điệp (0.00s -> 33.10s local)
 * ========================================================= */
export const Part5Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const windowOpacity = (startSec: number, endSec: number, inF = 6, outF = 6) => {
    const local = frame - secToFrames(startSec);
    const dur = secToFrames(endSec - startSec);
    return local >= 0 && local <= dur ? fadeEnvelope(local, dur, inF, outF) : 0;
  };

  const springPop = (atSec: number) => {
    const s = spring({
      frame: Math.max(0, frame - secToFrames(atSec)),
      fps,
      config: { damping: 14, stiffness: 200 },
    });
    const visible = frame >= secToFrames(atSec);
    return {
      opacity: visible ? s : 0,
      transform: `scale(${interpolate(s, [0, 1], [0.88, 1])}) translateY(${interpolate(s, [0, 1], [10, 0])}px)`,
    };
  };

  const badges = [
    { start: 0.2, end: 6.25, step: "1 / 4 • TÁI SỬ DỤNG", title: "Túi giấy → Túi vải" },
    { start: 6.6, end: 12.05, step: "2 / 4 • HẠN CHẾ", title: "Ống hút giấy → Inox & uống trực tiếp" },
    { start: 12.4, end: 16.75, step: "3 / 4 • SỬ DỤNG LÂU DÀI", title: "Ly giấy → Bình nước cá nhân" },
    { start: 17.15, end: 24.05, step: "4 / 4 • CHỌN CÁCH DI CHUYỂN", title: "Xe điện → Metro, xe đạp & đi bộ" },
  ];

  // Final End Card (28.10s -> 33.10s)
  const endFrame = frame - secToFrames(28.1);
  const endH1 = spring({
    frame: Math.max(0, endFrame),
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const endH2 = spring({
    frame: Math.max(0, endFrame - 4),
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const endList = interpolate(endFrame, [8, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D1D17", fontFamily: FONT_FAMILY }}>
      {/* 1. Bạn 1: Túi vải (0.00s -> 6.45s) */}
      <Sequence from={0} durationInFrames={secToFrames(3.0)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p2_c4_bagcheck.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>
      <Sequence from={secToFrames(3.0)} durationInFrames={secToFrames(3.45)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/p2_c3_cloth_turn.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* 2. Bạn 2: Ống hút inox / uống trực tiếp (6.45s -> 12.25s) */}
      <Sequence from={secToFrames(6.45)} durationInFrames={secToFrames(5.8)}>
        <OffthreadVideo
          muted
          src={staticFile("assets/video/c3_drink_direct.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* 3. Bạn 3: Bình nước cá nhân (12.25s -> 16.95s) */}
      <Sequence from={secToFrames(12.25)} durationInFrames={secToFrames(4.7)}>
        <OffthreadVideo
          muted
          startFrom={secToFrames(1.1)}
          src={staticFile("assets/video/c4_outro_cheers.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* 4. Bạn 4: Metro & đi bộ (16.95s -> 24.30s) */}
      <Sequence from={secToFrames(16.95)} durationInFrames={secToFrames(3.5)}>
        <OffthreadVideo
          muted
          startFrom={secToFrames(3.5)}
          src={staticFile("assets/video/p4_long_5_station.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>
      <Sequence from={secToFrames(20.45)} durationInFrames={secToFrames(3.85)}>
        <OffthreadVideo
          muted
          startFrom={secToFrames(7.0)}
          src={staticFile("assets/video/p4_long_7_walk_later.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* Cảnh 2: Thông điệp đồng thanh của cả nhóm (24.30s -> 28.10s) */}
      <Sequence from={secToFrames(24.3)} durationInFrames={secToFrames(3.8)}>
        <OffthreadVideo
          src={staticFile("assets/video/p5_outro_team.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </Sequence>

      {/* Recap Step Badges */}
      {badges.map((b) => {
        const op = windowOpacity(b.start, b.end);
        if (op <= 0) return null;
        return (
          <div key={b.step} style={{ ...overlayZoneStyle, top: 120, opacity: op }}>
            <div
              style={{
                width: "100%",
                maxWidth: 780,
                textAlign: "center",
                background: "rgba(15, 28, 23, 0.91)",
                border: "2px solid rgba(168, 223, 155, 0.58)",
                borderRadius: 22,
                padding: "16px 28px",
                boxShadow: "0 14px 32px rgba(0, 0, 0, 0.3)",
                ...springPop(b.start),
              }}
            >
              <div
                style={{
                  fontSize: 25,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: "#A8DF9B",
                  marginBottom: 6,
                }}
              >
                {b.step}
              </div>
              <div style={{ fontSize: 34, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.25 }}>
                {b.title}
              </div>
            </div>
          </div>
        );
      })}

      {/* Grand Finale End Card (28.10s -> 33.10s) */}
      <Sequence from={secToFrames(28.1)} durationInFrames={secToFrames(5.0)}>
        <AbsoluteFill style={{ backgroundColor: "#133E30" }}>
          <div
            style={{
              position: "absolute",
              width: 680,
              height: 680,
              borderRadius: "50%",
              backgroundColor: "#2C5C43",
              opacity: 0.5,
              top: -190,
              right: -210,
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 720,
              height: 720,
              borderRadius: "50%",
              backgroundColor: "#2C5C43",
              opacity: 0.5,
              bottom: 140,
              left: -250,
            }}
          />

          <BrandLogosHeader opacity={endH2} />

          <div
            style={{
              position: "absolute",
              left: 90,
              width: 900,
              top: 0,
              bottom: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                fontSize: 108,
                fontWeight: 800,
                lineHeight: 1.04,
                color: "#B6DFA3",
                opacity: endH1,
                transform: `scale(${interpolate(endH1, [0, 1], [0.92, 1])})`,
              }}
            >
              SỐNG XANH
            </div>
            <div
              style={{
                fontSize: 52,
                fontWeight: 800,
                lineHeight: 1.15,
                color: "#FFFFFF",
                opacity: endH2,
                transform: `translateY(${interpolate(endH2, [0, 1], [12, 0])}px)`,
              }}
            >
              HAY CHỈ LÀ MÀU XANH?
            </div>

            <div
              style={{
                width: 150,
                height: 5,
                backgroundColor: "#B6DFA3",
                borderRadius: 999,
                margin: "6px 0",
                opacity: endList,
              }}
            />

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                fontSize: 36,
                fontWeight: 700,
                lineHeight: 1.35,
                color: "#E2F0DB",
                opacity: endList,
                transform: `translateY(${interpolate(endList, [0, 1], [12, 0])}px)`,
              }}
            >
              <div>Hãy lựa chọn thông minh</div>
              <div>Tiêu dùng có trách nhiệm</div>
              <div>Vì một môi trường bền vững</div>
            </div>

            <div
              style={{
                marginTop: 18,
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: "#B6DFA3",
                opacity: endList,
              }}
            >
              ĐỘI ĐI CHƠI GIẢI • SPEAK GREEN
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
