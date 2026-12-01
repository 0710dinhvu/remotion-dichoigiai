import React from "react";
import { useCurrentFrame } from "remotion";
import { CAPTIONS, CaptionItem, secToFrames } from "../data/timeline";
import { FONT_FAMILY } from "../fonts";

const renderHighlightedText = (item: CaptionItem): React.ReactNode => {
  if (!item.highlight || item.highlight.length === 0) {
    return item.text;
  }

  const accentColor =
    item.speaker === "b1" || item.speaker === "b2"
      ? "#A8DF9B"
      : item.speaker === "b3"
      ? "#FCD34D"
      : "#B6DFA3";

  const escaped = item.highlight.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = item.text.split(regex);

  return parts.map((part, idx) => {
    const isMatch = item.highlight!.some((h) => h.toLowerCase() === part.toLowerCase());
    if (isMatch) {
      return (
        <span key={idx} style={{ color: accentColor }}>
          {part}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
};

export const CaptionOverlay: React.FC = () => {
  const frame = useCurrentFrame();

  const active = CAPTIONS.find((c) => {
    const startF = secToFrames(c.startSec);
    const endF = secToFrames(c.endSec);
    return frame >= startF && frame < endF;
  });

  if (!active) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        width: 900,
        top: 1520,
        height: 180,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 30,
      }}
    >
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 42,
          fontWeight: 800,
          lineHeight: 1.28,
          textAlign: "center",
          maxWidth: 880,
          padding: "4px 12px",
          color: "#FFFFFF",
          WebkitTextStroke: "6px rgba(10, 20, 16, 0.9)",
          paintOrder: "stroke fill",
          textShadow: "0 4px 14px rgba(0, 0, 0, 0.85), 0 1px 4px rgba(0, 0, 0, 0.95)",
        }}
      >
        {renderHighlightedText(active)}
      </div>
    </div>
  );
};
