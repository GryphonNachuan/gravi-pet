# Gravi 首版形象提示词（Google Flow）

> 适用：Google Flow（图片生成 + Veo 视频生成）。提示词统一用英文，模型理解更稳定；中文为说明。
> 版本：v0.1 · 2026-12-09

---

## 0. 角色设定（世界观）

**Gravi（小重力）** —— 诞生于 Antigravity 的“反重力”小精灵。

- 永远**漂浮**，没有腿（呼应 Antigravity）。
- 肚子里有一颗**发光的青色核心（Token Core）**，吃掉的 Token 会在核心里发光，等级越高越亮。
- 身边环绕着**发光的小方块（Token Cubes）**，数量随阶段增加。
- 头顶一根**弯弯的小天线**，顶端是暖黄色的星星。
- 性格：好奇、勤奋、有点呆萌；你的 Agent 干活时它也在“干活”。

### 色板（全系列固定，切勿出现绿色 —— 背景要用绿幕抠图）

| 用途 | 颜色 | HEX |
|---|---|---|
| 身体主色 | 长春花紫蓝 periwinkle | `#7B83EB` |
| 身体亮部 | 淡薰衣草 | `#B9BEFF` |
| 身体暗部 | 靛蓝 | `#4A4FB5` |
| Token 核心 / 方块 | 电光青 | `#3FE0FF` |
| 星星点缀 | 暖黄 | `#FFD25A` |
| 描边 | 深海军蓝 | `#232650` |
| 抠图背景 | 纯绿 | `#00FF00` |

### 进化路线

```
蛋 Egg (Lv1–4)
  └─ 幼年 Gravi Bit (Lv5–14)
       └─ 成长 Gravi Byte (Lv15–29)
            └─ 完全体 (Lv30+) —— 按使用习惯分支
                 ├─ Gravi Kernel  工程师（终端 run_command 最多）
                 ├─ Gravi Voyager 探险家（浏览器 browser_* 最多）
                 ├─ Gravi Quill   书写者（写文件 write/edit 最多）
                 └─ Gravi Core    均衡型（没有明显偏好）
```

> 平台差异（Antigravity / Claude Code / Codex）**不画进身体**，而是做成在宠物身边漂浮的“伙伴徽章”（见第 5 节），由程序叠加，避免组合爆炸。

---

## 1. 风格锁（STYLE LOCK）—— 每条提示词末尾都追加

> 选择理由：AI 视频生成的像素画会出现像素网格抖动，**干净描边的 2D 卡通赛璐璐风**在 Veo 中一致性最好、绿幕抠图边缘最干净，桌面上高 DPI 也清晰。

```text
STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**像素风备选**（如果你仍想做像素风，用这段替换上面的 STYLE 行）：

```text
STYLE: high quality 64x64 pixel art sprite upscaled with crisp nearest-neighbor pixels, limited palette, 1px dark navy outline, clean readable silhouette, no anti-aliasing, no dithering noise.
```

---

## 2. 制作流程（Flow）

1. **先做设定图**（第 3 节 #REF）→ 选出最满意的一张，**保存为 Ingredient（素材）**，命名 `gravi_ref`。
2. **各阶段设定图**（第 3 节）都带上 `gravi_ref` 作为参考，保证同一物种感。每个阶段定稿后也存为 Ingredient：`egg_ref`、`bit_ref`、`byte_ref`、`kernel_ref`……
3. **关键帧静态图**（第 4.1 节）：每个形态 × 每个动作，出一张“起始姿势”图。
4. **动画视频**（第 4.2 节）：用 Veo 的 **Frames to Video**，首帧 = 关键帧；**尾帧也设为同一张**，得到可无缝循环的动画。时长 2–4 秒，固定机位。
5. 下载 MP4 放到 `assets/raw/`，后续由项目里的脚本完成：抽帧（12fps）→ 绿幕抠图 → 裁切对齐 → 缩放 → 打包精灵图。

> 小技巧：每次生成出 4 张，挑**轮廓最接近设定图**的；只要天线、核心、眼睛、色板任一跑偏就重来，别凑合 —— 后期修比重来更贵。

---

## 3. 角色设定图（静态图）

### #REF 物种总设定（最先做）

```text
Character design reference sheet of "Gravi", an original cute floating creature mascot. Show the same character three times side by side: front view, 3/4 view, side view, all identical in design and size. Gravi has a soft round mochi-like body shaped like a slightly squashed droplet, no legs, it hovers in the air. Two tiny stubby rounded arms. Big glossy navy eyes, small happy mouth, faint pink blush. One thin curly antenna on top of the head ending in a small glowing warm-yellow five-point star. A glowing electric-cyan circular energy core visible on its belly like a soft gem. Three tiny glowing cyan cubes orbit around its body on a thin faint ring. Clean model sheet, evenly spaced, no labels, no text.
```
＋ STYLE LOCK（构图行改为：`three views side by side, evenly spaced, full body`）

### 3.1 蛋 Egg（Lv1–4）

```text
A cute floating creature egg from the same species as the reference character Gravi. Smooth oval egg in periwinkle with lavender highlights, a few thin glowing electric-cyan crack lines in a zigzag across the middle, cyan light softly leaking from the cracks. A tiny curly antenna with a small yellow star poking out from the top of the shell. One single small glowing cyan cube orbiting the egg on a faint ring. The egg hovers slightly above nothing, tilted a few degrees, looks alive and about to hatch.
```

### 3.2 幼年 Gravi Bit（Lv5–14）

```text
Baby stage of the reference character Gravi: a very small round chubby ball-shaped body, almost a perfect sphere, no arms yet, oversized glossy eyes taking up much of the face, tiny smile, rosy blush. A very short curly antenna with a small dim yellow star. A small faintly glowing cyan dot core on its belly. One tiny glowing cyan cube orbiting it. Hovering, innocent and sleepy-curious expression. Proportions: head and body are one ball, extremely cute baby creature.
```

### 3.3 成长 Gravi Byte（Lv15–29）

```text
Juvenile stage of the reference character Gravi: bigger droplet-shaped mochi body, two tiny stubby arms, confident cheerful expression, longer curly antenna ending in a bright glowing yellow star. A clearly glowing electric-cyan circular core on its belly. Three glowing cyan cubes orbiting on a faint thin ring. A small soft fin-like tuft at the back of the head. Energetic, ready to work.
```

### 3.4 完全体 · 工程师 Gravi Kernel（Lv30+，终端偏好）

```text
Adult engineer evolution of the reference character Gravi: slightly larger and sleeker droplet body, two small arms, a sleek translucent visor goggles over its eyes showing tiny scrolling amber code lines, the antenna tip is a glowing yellow star with a tiny blinking cursor shape beside it. A bright intense electric-cyan core on its belly with a subtle hexagon pattern. Five glowing cyan cubes orbiting, some shaped like tiny curly brace symbols { }. A small floating holographic cyan keyboard hovering in front of it. Focused, smart, cool expression.
```

### 3.5 完全体 · 探险家 Gravi Voyager（Lv30+，浏览器偏好）

```text
Adult explorer evolution of the reference character Gravi: slightly larger droplet body, two small arms, wearing a flowing warm red scarf and a tiny brown explorer satchel strap, the antenna tip is a glowing yellow star inside a small compass ring. A bright electric-cyan core on its belly. Five glowing cyan cubes orbiting. Holding a tiny brass spyglass in one hand. Adventurous, curious, excited expression.
```

### 3.6 完全体 · 书写者 Gravi Quill（Lv30+，写文件偏好）

```text
Adult scribe evolution of the reference character Gravi: slightly larger droplet body, two small arms, wearing small round golden glasses, the antenna curls into the shape of a feather quill pen with a glowing yellow star at its tip. A bright electric-cyan core on its belly. Instead of cubes, three small floating parchment pages and two glowing cyan cubes orbit around it. Holding a tiny open book. Gentle, wise, thoughtful expression.
```

### 3.7 完全体 · 均衡型 Gravi Core（Lv30+，无明显偏好）

```text
Adult balanced evolution of the reference character Gravi: slightly larger droplet body, two small arms, a radiant electric-cyan core on its belly that glows strongly with soft light rays, two thin glowing orbit rings crossing each other like an atom with six glowing cyan cubes, the antenna tip is a big bright yellow star with a tiny sparkle. A short lavender cape-like fin flowing behind its head. Calm, confident, heroic but cute expression.
```

### 3.8 闪光色（稀有，可选）

> 稀有色主要由程序做调色板替换；如果想要官方闪光版设定图：

```text
Shiny rare color variant of the reference character, identical design and pose, but body in pearl white with soft pastel rainbow iridescent highlights, core glowing warm gold instead of cyan, orbiting cubes gold. Keep navy outlines.
```

---

## 4. 动作（每个形态都要做）

### 动作清单

| 动作 ID | 触发场景 | 时长 | 循环 |
|---|---|---|---|
| `idle` | 空闲 | 3s | ✅ |
| `think` | 模型思考中（PreInvocation） | 3s | ✅ |
| `work` | 工具执行中（PreToolUse） | 2s | ✅ |
| `happy` | 任务完成（Stop） | 2s | ❌ |
| `error` | 工具报错（PostToolUse error） | 2s | ❌ |
| `sleep` | 长时间无活动 | 4s | ✅ |
| `drag` | 被鼠标拖拽 | 2s | ✅ |
| `alert` | 需要你确认 / 审批 | 2s | ✅ |
| `levelup` | 升级 | 2s | ❌ |

蛋阶段只需：`idle`、`wobble`（有活动时晃动）、`hatch`（孵化）。

MVP 建议优先级：**Bit 与 Byte 的 idle / think / work / happy / error / sleep** → 其余后补。

### 4.1 关键帧静态图提示词（作为 Veo 首帧）

用法：带上该形态的 Ingredient（如 `byte_ref`），把 `{FORM}` 替换为形态描述，例如 `the juvenile Gravi Byte from the reference`。全部追加 STYLE LOCK。

| 动作 | 提示词 |
|---|---|
| idle | `{FORM}, neutral relaxed hovering pose, arms at its sides, soft content smile, eyes open looking at the viewer.` |
| think | `{FORM}, thinking pose, one tiny arm raised to its chin, eyes looking up, a small glowing cyan thought bubble with three dots above its head, antenna star glowing brighter.` |
| work | `{FORM}, busy working pose, leaning slightly forward, both tiny arms typing on a small floating holographic cyan keyboard in front of it, determined focused expression.` |
| happy | `{FORM}, joyful celebrating pose, both arms raised up, eyes closed in happy upside-down U shapes, wide open smile, small yellow sparkles around it.` |
| error | `{FORM}, dizzy confused pose, swirly spiral eyes, a small sweat drop, tilted body, a tiny gray smoke puff from the antenna, the cyan core dimmed.` |
| sleep | `{FORM}, sleeping while floating lower, curled slightly, eyes closed peacefully, small "z" shapes drawn as simple cyan symbols above its head, core glowing very softly, orbit cubes resting close.` |
| drag | `{FORM}, being picked up from the top of its head, body stretched slightly like soft mochi, arms dangling, surprised round eyes and small open mouth.` |
| alert | `{FORM}, attention pose, one arm raised high waving, eyes wide and eager, a small bold yellow exclamation mark above its head, antenna star flashing.` |
| levelup | `{FORM}, power up pose, arms spread wide, eyes shining with star highlights, the cyan core blazing bright, upward rising cyan light particles and cubes around it.` |

蛋阶段：

| 动作 | 提示词 |
|---|---|
| idle | `The Gravi egg from the reference, floating upright, calm, cracks glowing softly.` |
| wobble | `The Gravi egg from the reference, tilted to one side mid-wobble, cracks glowing brighter, tiny motion lines beside it.` |
| hatch | `The Gravi egg from the reference cracked open at the top, shell pieces floating apart, the baby Gravi Bit peeking out with big curious eyes, bright cyan light bursting from inside.` |

### 4.2 动画视频提示词（Veo · Frames to Video）

**通用约束（每条视频提示词末尾追加）：**

```text
CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text, no sound needed.
```

| 动作 | 视频提示词 |
|---|---|
| idle | `The character gently bobs up and down while floating, blinks once, the antenna sways softly, the orbiting cyan cubes circle slowly around it, the belly core pulses gently.` |
| think | `The character taps its chin with its tiny arm, eyes glance left and right, the three dots in the thought bubble light up one after another, the antenna star twinkles.` |
| work | `The character types rapidly on the floating holographic keyboard, tiny arms moving quickly, small cyan light particles flicker from the keys, the orbit cubes spin faster, slight focused nodding.` |
| happy | `The character jumps up in the air with both arms raised, does a small spin, sparkles pop around it, then settles back down to the starting position smiling.` |
| error | `The character wobbles dizzily side to side with spiral eyes, a small gray smoke puff rises from the antenna, then it shakes its head and recovers to the starting pose.` |
| sleep | `The character slowly breathes while asleep, the body gently expands and contracts, floating up and down very slowly, the z symbols drift upward and fade, the core glows softly.` |
| drag | `The character dangles and sways like soft mochi as if held from the top, arms swinging gently, little surprised blinks.` |
| alert | `The character waves its raised arm eagerly, bouncing slightly, the exclamation mark above its head pulses bigger and smaller, the antenna star flashes.` |
| levelup | `The cyan core flares brightly, light particles and glowing cubes spiral upward around the character, a ring of light expands outward and fades, the character strikes a proud pose, then returns to the starting pose.` |
| egg wobble | `The egg rocks side to side three times, cyan light flickers in the cracks, the orbiting cube circles once.` |
| egg hatch | `The egg trembles, cracks spread and glow brighter, the top of the shell pops off and floats away, bright cyan light bursts out, the baby creature pops out and blinks curiously.`（不循环，尾帧不用设） |

---

## 5. 平台伙伴徽章（静态，程序叠加漂浮）

用于区分当前正在工作的 Agent 平台。小物件，单独生成。**不要使用任何官方 Logo**，只用原创符号与配色。

```text
A tiny cute floating companion emblem item for a mascot game, simple iconic shape, centered, small, readable at 32px.
```
＋ STYLE LOCK（构图改为：`single small object centered, about 40% of the frame`）

| 平台 | 追加描述 |
|---|---|
| Antigravity | `a small glowing periwinkle and cyan orbit ring around a tiny floating star, like a mini planet ring defying gravity` |
| Claude Code（后期） | `a small warm coral-orange eight-ray starburst badge with a soft glow, rounded rays` |
| Codex（后期） | `a small monochrome black and white rounded terminal window badge with a tiny glowing prompt cursor` |

---

## 6. UI 与特效素材（静态）

| 素材 | 提示词（＋ STYLE LOCK） |
|---|---|
| 应用图标 | `App icon of the juvenile Gravi Byte face close-up, smiling, antenna star glowing, inside a rounded square with a soft periwinkle to indigo gradient background.`（此条**不用绿幕**，改为图标背景） |
| 托盘图标 | `Minimal simplified icon of Gravi head silhouette with antenna star, two-color periwinkle and cyan, bold shapes, readable at 16px.` |
| Token 经验粒子 | `A single tiny glowing electric-cyan cube with a bright white highlight and soft cyan glow, isometric view.` |
| 升级光环 | `A circular burst of cyan and yellow light rays and small star sparkles, radial, symmetric, no character.` |
| 进化白光 | `A bright radiant white and cyan light silhouette of a round floating creature, glowing, energy aura, no details inside.` |

---

## 7. 交付规范（放进仓库的文件）

```
assets/
  raw/                       # Flow 原始下载（不入库，体积大，已在 .gitignore）
  ref/                       # 定稿设定图 PNG
    gravi_ref.png  egg.png  bit.png  byte.png  kernel.png  voyager.png  quill.png  core.png
  keyframes/{form}/{anim}.png
  video/{form}/{anim}.mp4    # 定稿视频，交给处理脚本
  emblems/{platform}.png
  ui/...
```

- `form` 取值：`egg` `bit` `byte` `kernel` `voyager` `quill` `core`
- `anim` 取值：见第 4 节动作 ID
- 图片尽量导出最高分辨率；视频保持 Flow 原始分辨率，不要二次压缩。
