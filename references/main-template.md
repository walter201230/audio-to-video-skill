# MainVideo.tsx 模板

```tsx
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { scenes, FPS } from "./data/subtitles";
import { Subtitle } from "./components/Subtitle";
// 导入所有场景组件...

const sceneComponents: Record<string, React.FC> = {
  // scene_id: SceneComponent,
};

// 场景过渡：淡入淡出
const SceneWithTransition: React.FC<{
  children: React.ReactNode;
  durationInFrames: number;
  isFirst?: boolean;
}> = ({ children, durationInFrames, isFirst }) => {
  const frame = useCurrentFrame();

  const fadeIn = isFirst
    ? 1
    : interpolate(frame, [0, 8], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut) }}>
      {children}
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0D0D0D" }}>
      {/* 音频 */}
      <Audio src={staticFile("audio.mp3")} />

      {/* 各场景按时间轴排列 */}
      {scenes.map((scene, index) => {
        const Component = sceneComponents[scene.id];
        if (!Component) return null;

        const fromFrame = Math.round(scene.startTime * FPS);
        const durationInFrames = Math.round((scene.endTime - scene.startTime) * FPS);

        return (
          <Sequence
            key={scene.id}
            from={fromFrame}
            durationInFrames={durationInFrames}
            name={scene.name}
          >
            <SceneWithTransition durationInFrames={durationInFrames} isFirst={index === 0}>
              <Component />
            </SceneWithTransition>
          </Sequence>
        );
      })}

      {/* 字幕层 - 始终显示在最上层 */}
      <Subtitle />

      {/* 底部信息栏 */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 40,
          right: 40,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 22, color: "#555555" }}>@作者名</div>
        <div style={{ fontSize: 22, color: "#555555" }}>标语</div>
      </div>
    </AbsoluteFill>
  );
};
```
