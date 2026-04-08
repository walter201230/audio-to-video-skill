// 字幕组件模板 — 直接复制使用

import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { subtitles, SubtitleSegment } from "../data/subtitles";

const HighlightedText: React.FC<{ text: string; highlights: string[] }> = ({ text, highlights }) => {
  if (!highlights.length) return <>{text}</>;

  let result: React.ReactNode[] = [];
  let remaining = text;
  let key = 0;

  while (remaining.length > 0) {
    let earliestIndex = remaining.length;
    let matchedHighlight = "";

    for (const h of highlights) {
      const idx = remaining.indexOf(h);
      if (idx !== -1 && idx < earliestIndex) {
        earliestIndex = idx;
        matchedHighlight = h;
      }
    }

    if (matchedHighlight) {
      if (earliestIndex > 0) {
        result.push(<span key={key++}>{remaining.slice(0, earliestIndex)}</span>);
      }
      result.push(
        <span key={key++} style={{ color: "#00D47E" }}>
          {matchedHighlight}
        </span>
      );
      remaining = remaining.slice(earliestIndex + matchedHighlight.length);
    } else {
      result.push(<span key={key++}>{remaining}</span>);
      break;
    }
  }

  return <>{result}</>;
};

export const Subtitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  const currentSub = subtitles.find((s) => currentTime >= s.start && currentTime < s.end);
  if (!currentSub) return null;

  const segmentStartFrame = Math.floor(currentSub.start * fps);
  const progress = spring({
    frame: frame - segmentStartFrame,
    fps,
    config: { damping: 15, stiffness: 200 },
  });

  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const translateY = interpolate(progress, [0, 1], [20, 0]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 140,
        left: 40,
        right: 40,
        display: "flex",
        justifyContent: "center",
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          fontSize: 42,
          fontWeight: 700,
          color: "#FFFFFF",
          textAlign: "center",
          lineHeight: 1.5,
          textShadow: "0 2px 20px rgba(0,0,0,0.8)",
          letterSpacing: 1,
        }}
      >
        <HighlightedText text={currentSub.text} highlights={currentSub.highlight || []} />
      </div>
    </div>
  );
};
