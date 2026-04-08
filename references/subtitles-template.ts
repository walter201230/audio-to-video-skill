// 字幕数据模板 — 根据 Whisper 转录结果填充

export interface SubtitleSegment {
  id: number;
  start: number; // 秒
  end: number;
  text: string;
  scene: string; // 场景ID
  highlight?: string[]; // 需要高亮的关键词
}

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
// DURATION_IN_SECONDS 根据音频实际时长设置
export const DURATION_IN_SECONDS = 120;
export const TOTAL_FRAMES = FPS * DURATION_IN_SECONDS;

// 字幕数据 — 每条对应 Whisper 的一个 segment，校正后填入
export const subtitles: SubtitleSegment[] = [
  // 示例：
  // { id: 0, start: 0.0, end: 2.8, text: "开场第一句话", scene: "hook", highlight: ["关键词"] },
  // { id: 1, start: 3.4, end: 7.5, text: "第二段内容", scene: "background", highlight: ["重点"] },
];

// 场景配置 — 每个场景的时间范围
export interface SceneConfig {
  id: string;
  name: string;
  startTime: number;
  endTime: number;
}

export const scenes: SceneConfig[] = [
  // 示例：
  // { id: "hook", name: "开场Hook", startTime: 0, endTime: 3.4 },
  // { id: "background", name: "背景铺垫", startTime: 3.4, endTime: 10.8 },
];
