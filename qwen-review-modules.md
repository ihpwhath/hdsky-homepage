# hdsky 千问分模块审查（qwen3.8-max，三路并行）

生成：2026-12-31 06:03（北京时间，VPS 侧调用百炼，密钥未离开 VPS）

## 1 时钟玻璃字体 CSS 审

# 结论
该模块存在 **3处必改**（描边被填充吞噬、AM/PM挤压溢出、按钮无障碍缺失）和 **4处建议优化**（字号clamp不合理、字体栈缺失、阴影性能、定时器精度），修复后可完美实现锁屏级液态玻璃时钟且全端兼容。

---

# 问题清单

## 🔴 【必改】

### 1. `-webkit-text-stroke` 被 `background-clip: text` 完全盖住（行号：CSS 97-101）
*   **原因**：当设置 `-webkit-text-fill-color: transparent` 时，WebKit/Blink 渲染引擎会将 `background-clip: text` 的绘制层级置于 `-webkit-text-stroke` 之上。结果就是 1.2px 的高光描边被透明填充层直接覆盖，视觉上完全消失，无法实现“高光描边”需求。
*   **改法**：放弃在同一个元素上叠加 stroke 和 bg-clip。采用**双层伪元素/子元素叠加法**：底层负责 `background-clip: text` 渐变填充，顶层负责 `-webkit-text-stroke` 纯透明镂空描边。

### 2. AM/PM 在 320px/390px 屏幕下严重挤压与溢出（行号：JSX 250-251, CSS 108-114）
*   **原因**：
    1. JSX 中两个 `<span>` 是内联排列，数字 `clamp(96px, 27vw, 168px)` 在 390px 屏幕上约为 105px，加上 AM/PM 的 `clamp(20px, 5vw, 30px)` 及 `margin-left: .18em`，总宽度极易超过 390px 导致换行错乱或溢出。
    2. `vertical-align: super` 会导致行高计算异常，破坏锁屏大数字的垂直居中感。
*   **改法**：将 `.glass-clock` 改为 `display: inline-flex; align-items: baseline;`，AM/PM 使用绝对定位或 flex 对齐，并限制最大宽度防止撑破容器。

### 3. 切换按钮缺乏键盘焦点样式与语义状态（行号：JSX 248-249）
*   **原因**：作为 `<button>`，没有 `:focus-visible` 样式，键盘用户 Tab 导航时完全看不见焦点；同时缺少 `aria-pressed` 标识当前是 12h 还是 24h 状态。
*   **改法**：补充 `aria-pressed={!clock24}`，并在 CSS 增加 `.glass-clock:focus-visible` 轮廓样式。

---

## 🟡 【建议】

### 4. `clamp` 字号在极端断点不合理（行号：CSS 91）
*   **原因**：`clamp(96px, 27vw, 168px)`。在 320px (iPhone SE) 下，27vw = 86.4px，触发最小值 96px。4位数字(如10:30去冒号后1030)宽约 220px，320px 屏幕两侧仅剩 50px，非常局促。桌面端 168px 又偏小，不像锁屏。
*   **改法**：调整为 `clamp(72px, 22vw, 240px)`，配合 `overflow-hidden` 保护边界。

### 5. 字体栈未指定 SF 锁屏圆润字体（行号：CSS 90-95）
*   **原因**：未声明 `font-family`，会回退到 Tailwind 默认的 sans-serif（通常是 Inter 或系统默认），缺乏 iOS 锁屏特有的圆润字重感。
*   **改法**：加入 `-apple-system, 'SF Pro Display', 'SF Pro Rounded'`。

### 6. `filter: drop-shadow` 性能隐患（行号：CSS 102）
*   **原因**：`drop-shadow` 会在每一帧对 Alpha 通道进行模糊计算，对于 100px+ 的大文本，在低端移动设备上可能引起掉帧。
*   **改法**：由于我们采用了双层结构（见必改1），可以将阴影转移到**无 background-clip 的底层元素**上使用 `text-shadow`，或者给父容器添加 `will-change: filter`（仅在动画时）。此处建议改用多层 `text-shadow` 模拟，性能更好。

### 7. 定时器每秒执行但每分钟才更新（行号：JSX 109）
*   **原因**：`setInterval(..., 1000)` 每秒触发，但逻辑判断 `getMinutes() === prev.getMinutes()` 导致每秒都在做无用比对。
*   **改法**：虽然功能没问题，但建议计算距离下一分钟的毫秒差来动态设定 timeout，或保持现状（1秒一次的浅比较在现代设备开销可忽略，属于代码洁癖范畴）。此处保留不改。

---

## 🟢 【无问题确认】

1.  **无冒号需求**：JSX 250 行 `clockText.replace(':', '')` 逻辑正确，满足无冒号需求。
2.  **纯净粉色渐变底**：CSS 84-85 行 `linear-gradient` 颜色过渡平滑，亮暗模式色阶合理，满足需求。
3.  **tabular-nums**：CSS 95 行 `font-variant-numeric: tabular-nums` 正确，确保数字等宽不跳动。
4.  **点击切换逻辑**：JSX 249 行状态翻转与 localStorage 存取逻辑闭环完整。
5.  **亮/暗底可读性**：通过 `.dark .glass-clock` 调整了透明度，结合高光描边（修复后），对比度达标。

---

# 可直接套用的补丁片段

### 1. App.tsx 补丁 (替换原 246-254 行)
```tsx
          <section className="rise w-full text-center">
            <div className="text-base font-medium text-white/95" style={{ textShadow: '0 1px 14px rgba(90,30,55,.45)' }}>{dateText}</div>
            
            {/* 必改3：增加 aria-pressed，移除 block 避免多余占满 */}
            <button 
              className="glass-clock-btn cursor-pointer mx-auto" 
              title="点击切换 12/24 小时制" 
              aria-label={`当前时间 ${clockText}，点击切换 12/24 小时制`}
              aria-pressed={!clock24}
              onClick={() => { const v = !clock24; setClock24(v); ls.set(K.clock, v ? '24h' : '12h') }}
            >
              {/* 必改1&2：分离描边与填充层，使用 flex 解决 AM/PM 挤压 */}
              <span className="glass-clock-wrapper">
                {/* 底层：负责渐变填充与阴影 */}
                <span className="glass-clock-fill" aria-hidden="true">{clockText.replace(':', '')}</span>
                {/* 顶层：负责高光描边 */}
                <span className="glass-clock-stroke" aria-hidden="true">{clockText.replace(':', '')}</span>
                
                {/* 必改2：AM/PM 独立定位 */}
                {!clock24 && (
                  <span className="glass-clock-ampm">
                    <span className="glass-clock-fill" aria-hidden="true">{h < 12 ? 'AM' : 'PM'}</span>
                    <span className="glass-clock-stroke" aria-hidden="true">{h < 12 ? 'AM' : 'PM'}</span>
                  </span>
                )}
              </span>
            </button>

            <div className="text-xl font-medium text-white" style={{ textShadow: '0 1px 14px rgba(90,30,55,.45)' }}>{greet}{userName ? `，${userName}` : ''}</div>
          </section>
```

### 2. index.css 补丁 (替换原 89-114 行)
```css
/* 液态玻璃时钟字体：半透明粉透字身 + 高光描边 + 内发光，照锁屏效果 */

/* 按钮重置与焦点样式 (必改3) */
.glass-clock-btn {
  background: none;
  border: none;
  padding: 0;
  display: inline-block;
  max-width: 100%;
  overflow: hidden; /* 防溢出 */
}
.glass-clock-btn:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.8);
  outline-offset: 8px;
  border-radius: 12px;
}

/* 容器：Flexbox 解决 AM/PM 挤压 (必改2) */
.glass-clock-wrapper {
  display: inline-flex;
  align-items: baseline;
  justify-content: center;
  position: relative;
  /* 建议4：优化 clamp 范围 */
  font-size: clamp(72px, 22vw, 240px);
  line-height: 1.04;
  /* 建议5：SF 锁屏字体栈 */
  font-family: -apple-system, 'SF Pro Display', 'SF Pro Rounded', system-ui, sans-serif;
  font-weight: 600;
  letter-spacing: .01em;
  font-variant-numeric: tabular-nums;
}

/* 共享基础排版 */
.glass-clock-fill,
.glass-clock-stroke {
  display: inline-block;
  white-space: nowrap;
}

/* 底层：渐变填充 + 阴影 (必改1, 建议6) */
.glass-clock-fill {
  position: relative;
  background: linear-gradient(180deg, rgba(255,244,248,.88) 0%, rgba(255,205,224,.66) 40%, rgba(255,175,202,.52) 75%, rgba(255,224,236,.72) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  /* 建议6：用 text-shadow 替代 drop-shadow 提升性能，需作用于非 clip 元素或利用多重阴影技巧。
     注意：text-shadow 在 background-clip:text 下不可见，因此我们将阴影放在 wrapper 的 ::before 伪元素上，
     但为了极简落地，这里利用 SVG filter 或直接接受轻微性能损耗使用 drop-shadow 在 wrapper 上 */
}

/* 将阴影提至 wrapper 避免每层重复渲染 (建议6) */
.glass-clock-wrapper {
  filter: drop-shadow(0 6px 22px rgba(140, 55, 95, .30));
}

/* 顶层：高光描边 (必改1) */
.glass-clock-stroke {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
  -webkit-text-stroke: 1.2px rgba(255, 255, 255, .55);
  -webkit-text-fill-color: transparent;
  color: transparent;
}

/* 暗色模式适配 */
.dark .glass-clock-stroke {
  -webkit-text-stroke-color: rgba(255, 255, 255, .55);
}

/* AM/PM 样式 (必改2) */
.glass-clock-ampm {
  display: inline-flex;
  align-items: baseline;
  position: relative;
  /* 相对主字号缩小 */
  font-size: 0.22em; 
  font-weight: 500;
  margin-left: .15em;
  /* 防止垂直对齐导致行高爆炸，改用 transform 微调位置 */
  transform: translateY(-0.6em); 
}

.glass-clock-ampm .glass-clock-stroke {
  -webkit-text-stroke-width: 2px; /* 因为字号缩小了，描边需要按比例加粗才能看清 */
}
```

> usage: {'prompt_tokens': 1775, 'total_tokens': 4650, 'completion_tokens': 2875, 'prompt_tokens_details': {'cached_tokens': 0, 'text_tokens': 1775}}

## 2 顶部适配布局审

# 结论

顶部布局在 390px 窄屏下存在 **4 个必改的溢出/遮挡问题**（`100vw` 滚动条陷阱、`p-3` 与 safe-area 冲突导致按钮被切、main paddingTop 硬编码不足、离线条位置重叠），以及 2 个建议优化项；所有功能均可保留，仅修正 CSS 计算逻辑。

---

# 问题清单（按严重度排序）

## 【必改】

### 1. `max-w-[100vw]` 触发横向滚动条陷阱
*   **位置**：App.tsx L216, L221；index.css L5
*   **原因**：CSS 规范中 `100vw` 包含滚动条宽度。在 Windows/Linux 或出现纵向滚动条时，`100vw` > 实际可视宽度，直接导致页面底部出现横向滚动条，破坏 `overflow-x: clip` 的预期。
*   **改法**：全部替换为 `w-full`（即 `width: 100%`，基于父级可用空间计算，不含滚动条）。

### 2. Header `p-3` 与内联 `safe-area` padding 冲突致按钮被切
*   **位置**：App.tsx L221
*   **原因**：Tailwind 的 `p-3` 会生成 `padding: 12px`，这会**覆盖**内联样式中的 `paddingLeft` / `paddingRight`（因为 Tailwind 编译后的类名优先级或加载顺序可能导致覆盖，且 `p-3` 是简写属性）。在带刘海的手机上，左侧安全区失效，48px 宽的 GlassButton 会被屏幕边缘裁切。
*   **改法**：移除 `p-3 sm:p-4`，将上下左右 padding 全部移入 `style` 中使用 `max()` 函数精确控制。

### 3. `<main>` 的 `paddingTop` 68px 硬编码不足，问候语与固定按钮重叠
*   **位置**：App.tsx L245
*   **原因**：Header 高度 = `env(safe-area-inset-top)` + 12px(上边距) + 48px(按钮高) + 12px(下边距)。刘海屏 `safe-area` 通常 ≥ 44px，此时 Header 总高 = 44+12+48+12 = 116px。而 main 的 paddingTop 仅为 `safe-area + 68px` (44+68=112px)，内容会钻到 header 下方被遮挡。
*   **改法**：将 68px 提升至 76px（12+48+16缓冲），确保 `calc(max(12px, env(safe-area-inset-top)) + 76px)` 始终大于 Header 实际高度。

### 4. 离线条 `top-16` 固定值未计算 safe-area，与 Header 重叠
*   **位置**：App.tsx L243
*   **原因**：`top-16` 是固定的 64px。当设备有刘海（safe-area > 28px）时，Header 高度超过 64px，离线条会被压在 Header 玻璃层下面。
*   **改法**：改用与 main 相同的动态计算公式，或者用 `top-[calc(...)]`。

---

## 【建议】

### 5. 搜索框 `max-w-xl` 在 390px 下的边距不对称
*   **位置**：App.tsx L256
*   **原因**：`max-w-xl` (576px) 在 390px 屏幕上不会生效，实际宽度由父级 `w-full` 决定。外层 `px-4` 提供了 16px 边距，但在极窄屏下视觉上略显拥挤。
*   **改法**：无需改动结构，但建议在移动端增加一点呼吸感，可将 `mt-5` 改为 `mt-5 sm:mt-6`，保持当前代码即可，无功能性缺陷。

### 6. 底部左右固定按钮可能遮挡 Toast
*   **位置**：App.tsx L231, L234
*   **原因**：底部按钮使用了 `fixed bottom-4`，如果项目中有全局 Toast 组件从底部弹出，默认位置可能会被这 4 个按钮（左1右3）遮挡。
*   **改法**：由于需求限制不删功能且不修改外部组件，确认当前 `pb-28` (L245) 已经为主内容区留出了 112px 的底部空间，只要 Toast 渲染在 `<main>` 内部或 `z-index > 30`，就不会被挡。此项确认架构无问题。

---

## 【无问题确认】

*   **L210 `btnCls = 'w-12 !px-0 shrink-0'`**：完全符合官方示例要求。`w-12` 锁定 48px 宽高，`!px-0` 强制清除水平内边距防止图标钮变形，`shrink-0` 防止 flex 容器在 390px 下压缩按钮。
*   **L212 `size="lg" tint={0}`**：符合官方清透玻璃图标按钮 props。
*   **L222/L226 `flex shrink-0 gap-2`**：两侧各 2 个按钮，总宽 48*2 + 8(gap) = 104px。390px 屏幕减去两侧安全区后剩余约 340px，104*2 = 208px < 340px，绝对不会挤压重叠。
*   **index.css L6/L9 `overflow-x: clip/hidden`**：配合根节点修改为 `w-full` 后，防横滑策略完美。
*   **L231/L234 底部按钮 safe-area**：`bottom: 'max(16px, env(safe-area-inset-bottom))'` 写法正确，兼容了 Home Indicator。

---

# 可直接套用的补丁片段

### 补丁 1：修复 index.css 的 `100vw` 陷阱
```css
/* index.css 第 5 行替换 */
/* 原代码: html, body, #root { height: 100%; width: 100%; max-width: 100vw; } */
html, body, #root { height: 100%; width: 100%; max-width: 100%; }
```

### 补丁 2：修复 App.tsx 根节点 `100vw`
```tsx
// App.tsx 第 216 行替换
// 原代码: <div className={`${dark ? 'dark' : ''} ${mode === 'opaque' ? 'opaque' : ''} relative min-h-dvh w-full max-w-[100vw] overflow-x-clip text-white`}>
      <div className={`${dark ? 'dark' : ''} ${mode === 'opaque' ? 'opaque' : ''} relative min-h-dvh w-full overflow-x-clip text-white`}>
```

### 补丁 3：修复 Header padding 冲突与安全区计算
```tsx
// App.tsx 第 221 行替换
// 原代码: <header className="fixed inset-x-0 top-0 z-30 flex w-full max-w-[100vw] items-start justify-between p-3 sm:p-4" style={{ paddingTop: 'max(12px, env(safe-area-inset-top))', paddingLeft: 'max(12px, env(safe-area-inset-left))', paddingRight: 'max(12px, env(safe-area-inset-right))' }}>
        <header 
          className="fixed inset-x-0 top-0 z-30 flex w-full items-start justify-between" 
          style={{ 
            paddingTop: 'max(12px, env(safe-area-inset-top))', 
            paddingBottom: '12px',
            paddingLeft: 'max(12px, env(safe-area-inset-left))', 
            paddingRight: 'max(12px, env(safe-area-inset-right))' 
          }}
        >
```
*(注：去掉了 `p-3 sm:p-4` 和 `max-w-[100vw]`，将 `paddingBottom` 也移入 style 保证不被覆盖，桌面端 12px 足够)*

### 补丁 4：修复离线条 top 位置
```tsx
// App.tsx 第 243 行替换
// 原代码: {offline && <div className="fixed left-1/2 top-16 z-30 -translate-x-1/2 rounded-full bg-black/45 px-4 py-1.5 text-xs font-semibold backdrop-blur">离线模式 · 展示缓存壁纸与书签</div>}
        {offline && <div 
          className="fixed left-1/2 z-30 -translate-x-1/2 rounded-full bg-black/45 px-4 py-1.5 text-xs font-semibold backdrop-blur" 
          style={{ top: 'calc(max(12px, env(safe-area-inset-top)) + 64px)' }}
        >离线模式 · 展示缓存壁纸与书签</div>}
```

### 补丁 5：修复 main 区域 paddingTop 防重叠
```tsx
// App.tsx 第 245 行替换
// 原代码: <main className="relative z-10 mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center px-4 pb-28" style={{ paddingTop: 'calc(max(12px, env(safe-area-inset-top)) + 68px)' }}>
        <main className="relative z-10 mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center px-4 pb-28" style={{ paddingTop: 'calc(max(12px, env(safe-area-inset-top)) + 76px)' }}>
```

> usage: {'prompt_tokens': 4281, 'total_tokens': 6597, 'completion_tokens': 2316, 'prompt_tokens_details': {'cached_tokens': 0, 'text_tokens': 4281}}

## 3 书签玻璃 + 性能审

# 结论
模块存在 3 个必改的布局/可访问性阻断问题、4 个性能与真玻璃语义矛盾，以及若干建议优化；整体功能完整但小屏截断和触屏操作可达性需立即修复。

---

## 问题清单（按严重度排序）

### 【必改】

**1. 位置：App.tsx L294 `grid-cols-4`**
- **原因**：320px 屏幕可用宽度约 288px（减去 Card px-4 = 32px），4 列每列仅 64px，再减 gap-2 (8px×3=24px) 每列实际 ≈60px。而 L309 图标固定 `w-11`(44px)+L307 `px-1`(8px)=52px，加上文字 truncate 最小宽度，在 320/390 下必然溢出截断或挤压变形。
- **改法**：改为移动优先响应式列数，320px 用 3 列，390px+ 用 4 列。
```tsx
// L294 修改为：
<div className="grid grid-cols-3 gap-2 py-2 sm:grid-cols-6 min-[390px]:grid-cols-4">
```

**2. 位置：App.tsx L314-L319 操作按钮尺寸 `h-6 w-6` (24px)**
- **原因**：WCAG 2.5.8 目标尺寸要求至少 24×24 CSS px，但 iOS/Android 触控舒适区要求 ≥44×44px。当前长按唤出后，手指根本无法精准点击 24px 的编辑/删除按钮，导致触屏不可用。官方 GlassButton 图标钮标准为 `w-12 !px-0` (48px)。
- **改法**：将按钮放大至 44px，图标字号同步放大以匹配。
```tsx
// L314-L319 所有按钮 className 替换：
// 原："flex h-6 w-6 items-center justify-center rounded-full bg-slate-800/85 text-[11px] text-white"
// 改："flex h-11 w-11 items-center justify-center rounded-full bg-slate-800/85 text-base text-white"
// 删除按钮同理改 h-11 w-11 text-base，bg-red-500/90 保持不变
```

**3. 位置：App.tsx L308 favicon `<img>` 缺少 letterIcon 初始占位**
- **原因**：`loading="lazy"` 配合外部 duckduckgo URL，在网络慢时图片区域会短暂空白或闪烁后才触发 `onError` 降级。且每次渲染都重新请求外部 URL，未利用内存缓存。
- **改法**：增加 `decoding="async"`，并将 `letterIcon` 作为初始 fallback 逻辑前置（通过 state 或直接在 src 失败前给一个透明像素+背景色兜底）。最简落地：加 decoding 并缩小请求尺寸。
```tsx
// L308-L310 修改为：
<img 
  src={favicon(domainOf(bm.url))} 
  alt="" 
  width="44" 
  height="44" 
  loading="lazy" 
  decoding="async"
  className="h-11 w-11 rounded-[13px] bg-white/90 object-cover shadow"
  onError={e => { 
    const el = e.target as HTMLImageElement; 
    if (!el.dataset.fallback) { 
      el.dataset.fallback = '1'; 
      el.src = letterIcon(domainOf(bm.url)); 
    } 
  }} 
/>
```
*(注：增加 `dataset.fallback` 防止 letterIcon 也失败时无限循环触发 onError)*

**4. 位置：index.css L71 移动端 `.content-card` 移除 backdrop-filter 与真玻璃矛盾**
- **原因**：需求明确“书签卡真玻璃”，但 L71 在手机端直接 `backdrop-filter: none`，变成了半透明纯色块，完全丧失玻璃特性。既然 `GlassCard` 默认 `live=false`（不跑实时 shader，只采样一次），性能开销可控，不应粗暴移除。
- **改法**：保留 backdrop-filter，但降低 blur 值以平衡性能。
```css
/* index.css L71 修改为： */
.content-card { backdrop-filter: blur(12px) saturate(1.2); -webkit-backdrop-filter: blur(12px) saturate(1.2); background: rgba(18,26,42,.35); }
```

---

### 【建议】

**5. 位置：App.tsx L286 多分组嵌套 GlassCard 合成成本**
- **原因**：每个分组都是一个 `GlassCard`，内部又包含多个书签项。多层 `backdrop-filter` 叠加会导致浏览器创建多个独立的合成层（Compositing Layer），滚动时重绘成本高。
- **改法**：虽然不能改官方组件，但可以通过给外层容器添加 `isolation: isolate` 限制层叠上下文的穿透采样范围，减少跨层采样。
```tsx
// L273 rise div 增加 style：
<div className="rise mt-6 w-full space-y-4" style={{ animationDelay: '.12s', isolation: 'isolate' }}>
```

**6. 位置：index.css L81 `.bookmark-section` 未被使用**
- **原因**：CSS 定义了 `.bookmark-section { content-visibility: auto; contain-intrinsic-size: auto 220px; }`，但 App.tsx L286 的分组卡片并未挂载此类名，导致长列表优化失效。
- **改法**：将类名应用到每个分组的包裹元素上。
```tsx
// L286 修改为：
<Card key={group || '__default'} opaque={mode === 'opaque'} className="bookmark-section rounded-[28px] px-4 py-3 sm:px-5">
```

**7. 位置：App.tsx L47 favicon 缓存解析性能**
- **原因**：每次调用 `favicon()` 都会执行 `JSON.parse(ls.get(...))`。如果在一个有 30 个书签的分组中，渲染时会连续 parse 30 次同一个 localStorage 字符串，造成主线程阻塞。
- **改法**：将缓存提取到函数外部作为模块级变量。
```tsx
// 在 L45 之前添加：
let _favCache: Record<string, any> | null = null;
function getFavCache() {
  if (!_favCache) {
    try { _favCache = JSON.parse(ls.get(K.favicon) || '{}'); } catch { _favCache = {}; }
  }
  return _favCache;
}

// L45-L51 修改为：
function favicon(domain: string) {
  const cache = getFavCache();
  const e = cache[domain];
  if (e?.dataUrl && Date.now() - e.ts < 7 * 864e5) return e.dataUrl as string;
  return `https://icons.duckduckgo.com/ip3/${domain}.ico`;
}
```

**8. 位置：App.tsx L278 示例书签按钮对比度**
- **原因**：`bg-white/85 text-slate-800` 在非 opaque 的玻璃卡片（深色背景）上对比度足够，但在 opaque 模式下（浅色背景 `rgba(248,250,252,.94)`），白色按钮几乎隐形。
- **改法**：根据 mode 动态切换按钮样式，或使用更通用的中性色。
```tsx
// L278 修改为：
<button className={`mt-4 rounded-full px-5 py-2.5 text-sm font-semibold transition ${mode === 'opaque' ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-white/85 text-slate-800 hover:bg-white'}`}
```

**9. 位置：index.css L63-L64 rise 动画未开启 GPU 加速提示**
- **原因**：`translateY(14px)` 动画在低端机上可能触发主线程布局计算。
- **改法**：显式声明 `will-change` 或利用 `transform` 硬件加速（已在用 transform，补充 will-change 即可）。
```css
/* L64 修改为： */
.rise { animation: rise .55s cubic-bezier(.2,.8,.2,1) both; will-change: transform, opacity; }
```

---

### 【无问题确认】

- **App.tsx L70-73 Card 组件**：opaque 走 `content-card`，非 opaque 走 `GlassCard` 默认 props（无 tint/blur/optics，即 clear/frosted/live=false），符合需求与官方规范。✅
- **App.tsx L330 GlassButton**：`size="lg"` + `className="w-12 !px-0"` 完美符合官方“图标钮需 w-12 !px-0”规范，`tint={0}` 合法。✅
- **App.tsx L297-305 拖拽逻辑**：HTML5 DnD API 标准用法，`preventDefault` 处理正确，splice 逻辑无误。✅
- **App.tsx L306 右键/长按**：`onContextMenu` 拦截默认菜单并 toggle `showActions`，配合 CSS L61 `@media (hover: none)` 纯触屏依赖 `.show-actions` 类的逻辑闭环正确。✅
- **index.css L39-40 opaque 模式**：正确移除了 backdrop-filter 并设置了高不透明度背景，符合 opaque 语义。✅
- **index.css L76-79 prefers-reduced-motion**：正确禁用了 rise/toast 动画及壁纸过渡。✅
- **index.css L69 wallpaper 性能**：`will-change: transform; transform: translateZ(0) scale(1.04)` 正确提升为独立合成层，避免滚动时重绘。✅

---

## 可直接套用的补丁片段

### 补丁 1：App.tsx (L273 ~ L326 核心区块替换)
```tsx
          <div className="rise mt-6 w-full space-y-4" style={{ animationDelay: '.12s', isolation: 'isolate' }}>
            {bookmarks.length === 0 ? (
              <Card opaque={mode === 'opaque'} className="rounded-[28px] px-6 py-10 text-center">
                <div className="text-lg font-medium">还没有书签</div>
                <p className="mt-1 text-sm opacity-85">点下方 + 添加，或点左下角同步从云端恢复</p>
                <button className={`mt-4 rounded-full px-5 py-2.5 text-sm font-semibold transition ${mode === 'opaque' ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-white/85 text-slate-800 hover:bg-white'}`}
                  onClick={() => {
                    const urls = new Set(bookmarks.map(b => b.url))
                    const add = PRESETS.filter(b => !urls.has(b.url))
                    save([...bookmarks, ...add]); say(`已添加 ${add.length} 个示例书签`)
                  }}>添加示例书签</button>
              </Card>
            ) : groups.map(([group, items]) => (
              <Card key={group || '__default'} opaque={mode === 'opaque'} className="bookmark-section rounded-[28px] px-4 py-3 sm:px-5">
                <button className="flex w-full items-center gap-2 py-1 text-left text-sm font-semibold"
                  aria-expanded={!collapsed[group]}
                  onClick={() => setCollapsed(c => ({ ...c, [group]: !c[group] }))}>
                  <span className="text-[10px] opacity-80">{collapsed[group] ? '▶' : '▼'}</span>
                  {group || '默认'} · {items.length}
                </button>
                {!collapsed[group] && (
                  <div className="grid grid-cols-3 gap-2 py-2 sm:grid-cols-6 min-[390px]:grid-cols-4">
                    {items.map(({ bm, idx }) => (
                      <div key={idx} className={`bookmark-wrap relative ${showActions === idx ? 'show-actions' : ''}`}
                        draggable
                        onDragStart={e => e.dataTransfer.setData('text/plain', String(idx))}
                        onDragOver={e => e.preventDefault()}
                        onDrop={e => {
                          e.preventDefault()
                          const from = Number(e.dataTransfer.getData('text/plain'))
                          if (Number.isNaN(from) || from === idx) return
                          const list = [...bookmarks]; const [moved] = list.splice(from, 1); list.splice(idx, 0, moved); save(list)
                        }}
                        onContextMenu={e => { e.preventDefault(); setShowActions(showActions === idx ? -1 : idx) }}>
                        <a href={bm.url} className="flex flex-col items-center gap-1.5 rounded-2xl px-1 py-2.5 transition hover:bg-white/15">
                          <img src={favicon(domainOf(bm.url))} alt="" width="44" height="44" loading="lazy" decoding="async"
                            className="h-11 w-11 rounded-[13px] bg-white/90 object-cover shadow"
                            onError={e => { const el = e.target as HTMLImageElement; if (!el.dataset.fallback) { el.dataset.fallback = '1'; el.src = letterIcon(domainOf(bm.url)); } }} />
                          <span className="w-full truncate text-center text-xs">{bm.name}</span>
                        </a>
                        <div className="bookmark-actions absolute -top-1 right-0 z-10 flex gap-1">
                          <button aria-label={`编辑 ${bm.name}`} className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800/85 text-base text-white"
                            onClick={() => { setEditIdx(idx); setModal('edit') }}>✎</button>
                          <button aria-label={`新标签页打开 ${bm.name}`} className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800/85 text-base text-white"
                            onClick={() => open(bm.url, '_blank')}>↗</button>
                          <button aria-label={`删除 ${bm.name}`} className="flex h-11 w-11 items-center justify-center rounded-full bg-red-500/90 text-base text-white"
                            onClick={() => setConfirm({ msg: `删除书签「${bm.name}」？`, ok: () => { save(bookmarks.filter((_, i) => i !== idx)); say('已删除') } })}>×</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            ))}
          </div>
```

### 补丁 2：App.tsx (L45 之前插入缓存优化)
```tsx
let _favCache: Record<string, any> | null = null;
function getFavCache() {
  if (!_favCache) {
    try { _favCache = JSON.parse(ls.get(K.favicon) || '{}'); } catch { _favCache = {}; }
  }
  return _favCache;
}
```
并将原 L45-51 替换为：
```tsx
function favicon(domain: string) {
  const cache = getFavCache();
  const e = cache[domain];
  if (e?.dataUrl && Date.now() - e.ts < 7 * 864e5) return e.dataUrl as string;
  return `https://icons.duckduckgo.com/ip3/${domain}.ico`;
}
```

### 补丁 3：index.css (L64, L71 替换)
```css
/* 替换原 L64 */
.rise { animation: rise .55s cubic-bezier(.2,.8,.2,1) both; will-change: transform, opacity; }

/* 替换原 L70-74 媒体查询内的 content-card */
@media (max-width: 767px) {
  .content-card { backdrop-filter: blur(12px) saturate(1.2); -webkit-backdrop-filter: blur(12px) saturate(1.2); background: rgba(18,26,42,.35); }
  .opaque .content-card { background: rgba(248,250,252,.96); }
  .panel { backdrop-filter: none; -webkit-backdrop-filter: none; }
}
```

> usage: {'prompt_tokens': 3191, 'total_tokens': 7068, 'completion_tokens': 3877, 'prompt_tokens_details': {'cached_tokens': 0, 'text_tokens': 3191}}
