# Audio-to-Video Skill

> Claude Code Skill：给一段音频，自动生成带动画字幕的竖屏短视频。

<p align="center">
  <img src="assets/demo-preview.png" alt="效果预览" width="270" />
</p>

## 它能做什么

丢一段音频给 Claude Code，它会自动完成整个视频制作流程：

1. **Whisper 语音识别** — 提取每句话的精确时间戳
2. **AI 内容分析** — 校正文案、拆分场景、提取关键词
3. **Remotion 视频开发** — 为每个场景生成匹配内容的动画组件
4. **字幕系统** — 底部字幕跟随语音节奏，关键词高亮
5. **渲染输出** — 1080×1920 竖屏 MP4，可直接发抖音/小红书

## 效果展示

| 开场 Hook | 要点讲解 | 时间线 | 总结升华 |
|:---------:|:-------:|:------:|:-------:|
| ![hook](assets/frame-hook.png) | ![point](assets/frame-point.png) | ![timeline](assets/frame-timeline.png) | ![summary](assets/frame-summary.png) |

## 设计风格

借鉴 [Trae](https://trae.cn) 的极简科技美学：

- **单一强调色** `#00D47E` — 全片只用一个彩色
- **纯黑背景** `#0D0D0D` — 高对比度，适合手机屏幕
- **[01] [02] 编号标签** — 等宽字体，科技感
- **大字排版** — 场景标题 76px，远大于字幕 42px

## 安装

### 方式一：npx skills（推荐）

```bash
npx skills add your-username/audio-to-video-skill
```

### 方式二：手动安装

```bash
# 克隆到 Claude Code skills 目录
git clone https://github.com/your-username/audio-to-video-skill.git \
  ~/.claude/skills/audio-to-video
```

## 使用方法

安装后，在 Claude Code 中直接说：

```
把这段音频做成短视频：/path/to/your-audio.mp3
```

或者更具体地：

```
用 /Users/me/Downloads/podcast.mp3 这个音频，自动生成一个竖屏短视频，
带字幕和动画效果
```

Claude 会自动触发这个 skill，按照 7 步流程完成视频制作。

## 前置依赖

skill 会自动检查并安装缺失的依赖，但如果你想提前准备：

| 工具 | 用途 | 安装 |
|------|------|------|
| Node.js ≥ 18 | Remotion 运行环境 | [nodejs.org](https://nodejs.org) |
| ffmpeg | 音频处理 | `brew install ffmpeg` |
| Python 3 | Whisper 运行环境 | 系统自带或 `brew install python` |
| openai-whisper | 语音识别 | `pip3 install openai-whisper` |

## Skill 文件结构

```
audio-to-video-skill/
├── SKILL.md                          # 主指令文件（7步工作流 + 设计规范）
├── references/
│   ├── subtitles-template.ts         # 字幕数据结构模板
│   ├── subtitle-template.tsx         # 字幕 React 组件（可直接复制）
│   ├── project-template.md           # Remotion 项目基础文件模板
│   ├── main-template.md              # MainVideo.tsx 主合成模板
│   └── scene-patterns.md             # 8 种场景视觉设计模式 + 动画速查
├── assets/                           # README 展示图片
└── README.md
```

## 工作流详解

```
音频文件 (.mp3/.wav)
    │
    ▼
┌─────────────────┐
│  Whisper 语音识别  │  → 生成带时间戳的字幕 JSON
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  AI 内容分析      │  → 校正错别字、拆分场景、提取关键词
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Remotion 项目    │  → 初始化项目、安装依赖、复制音频
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  场景组件开发      │  → 每个场景一个 React 组件 + 动画
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  主合成串联       │  → Sequence 时间轴 + Audio + 字幕层
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  渲染输出 MP4     │  → 1080×1920, 30fps, H.264
└─────────────────┘
```

## 自定义

### 修改配色

编辑 `SKILL.md` 中的「设计规范 > 配色」表格，替换 `#00D47E` 为你喜欢的强调色。

### 修改视频尺寸

在 `references/subtitles-template.ts` 中修改 `WIDTH`、`HEIGHT`、`FPS`。

### 添加新的场景模式

在 `references/scene-patterns.md` 中添加新的模式，Claude 会在合适的内容上使用它。

## 技术栈

- [Remotion](https://www.remotion.dev/) — 用 React 创建视频
- [OpenAI Whisper](https://github.com/openai/whisper) — 语音识别
- React + TypeScript — 场景组件开发

## License

MIT
