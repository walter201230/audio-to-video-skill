# 场景视觉设计模式

每个场景组件的基础结构：内容垂直居中，底部留空给字幕。

```tsx
<div style={{
  width: "100%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "0 60px",
  paddingBottom: 180, // 给字幕留空间
}}>
  {/* 场景内容 */}
</div>
```

## 常见场景类型

### 1. 标题型（Hook / 开场）
大号标题居中，关键词变色或带发光效果。适合：开场、转折、金句。

```tsx
<div style={{ fontSize: 110, fontWeight: 900, color: "#FFFFFF", textAlign: "center" }}>
  主标题文字
</div>
<div style={{ fontSize: 110, fontWeight: 900 }}>
  <span style={{ color: "#FF4444", textShadow: "0 0 30px rgba(255,68,68,0.6)" }}>
    高亮词
  </span>
</div>
```

### 2. 编号要点型（[01] 焦虑大可不必）
左对齐标题 + 分隔线 + 内容区。适合：分点论述。

```tsx
{/* 标题 */}
<div style={{ display: "flex", alignItems: "baseline", gap: 20, alignSelf: "flex-start" }}>
  <span style={{ fontSize: 40, color: "#00D47E", fontFamily: "monospace" }}>[01]</span>
  <span style={{ fontSize: 76, color: "#FFFFFF", fontWeight: 900 }}>标题</span>
</div>
{/* 分隔线 */}
<div style={{ width: "100%", height: 2, background: "linear-gradient(90deg, #00D47E, transparent)" }} />
```

### 3. 对比型（A vs B）
两列卡片并排，中间 VS 标签。适合：优劣对比、选择对比。

```tsx
<div style={{ display: "flex", gap: 30, width: "100%" }}>
  <div style={{ flex: 1, background: "#1A1A1A", borderRadius: 24, padding: 30, textAlign: "center" }}>
    {/* A 选项 */}
  </div>
  <div style={{ display: "flex", alignItems: "center", fontSize: 48, color: "#00D47E" }}>VS</div>
  <div style={{ flex: 1, background: "rgba(0,212,126,0.08)", border: "2px solid #00D47E", borderRadius: 24, padding: 30, textAlign: "center" }}>
    {/* B 选项（推荐） */}
  </div>
</div>
```

### 4. 列表型（工具/步骤列表）
左边框绿色的卡片逐个滑入。适合：工具推荐、步骤列表。

```tsx
{items.map((item, i) => {
  const itemSpring = spring({ frame: Math.max(0, frame - delay - i * 25), fps });
  return (
    <div key={i} style={{
      display: "flex", alignItems: "center", gap: 28, padding: "28px 32px",
      background: "#1A1A1A", borderRadius: 20,
      border: "1px solid rgba(255,255,255,0.08)",
      borderLeft: "5px solid #00D47E",
      transform: `translateX(${interpolate(itemSpring, [0, 1], [100, 0])}px)`,
      opacity: itemSpring,
    }}>
      <div style={{ fontSize: 56 }}>{item.icon}</div>
      <div>
        <div style={{ fontSize: 42, color: "#00D47E", fontWeight: 700 }}>{item.name}</div>
        <div style={{ fontSize: 30, color: "#A0A0A0" }}>{item.desc}</div>
      </div>
    </div>
  );
})}
```

### 5. 时间线型（成长历程）
左侧进度条 + 圆点节点 + 右侧文字。适合：经历回顾、发展过程。

进度条用绝对定位，节点用 flex column 排列，间距 gap: 48。

### 6. 金句渐显型（总结升华）
多条金句从上到下依次出现，背景有淡绿光晕。适合：总结、升华。

### 7. CTA型（结尾号召）
居中大字 + 按钮组（点赞/转发/关注）。关注按钮加心跳动画。

### 8. 警告/负面型
红色边框卡片，内容描述骗局或风险。仅在此场景使用红色 #FF4D4D。

---

## 动画速查

```tsx
// 弹性入场
spring({ frame, fps, config: { damping: 12, stiffness: 120 } })

// 淡入
interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })

// 上移入场
transform: `translateY(${interpolate(frame, [0, 15], [30, 0])}px)`

// 循环脉冲
const pulse = interpolate(frame % 30, [0, 15, 30], [1, 1.15, 1]);

// 循环浮动
const floatY = interpolate(frame % 40, [0, 20, 40], [0, -15, 0]);

// 延迟出现（列表项）
const itemFrame = Math.max(0, frame - baseDelay - i * 25);
```
