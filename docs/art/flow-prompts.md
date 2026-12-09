# Gravi · Flow 即拿即用提示词（简约深色像素 × 数码兽风格）

> 本文件由 `tools/art/build-flow-prompts.mjs` 自动生成，请勿手改；改提示词请改脚本后重新运行 `node tools/art/build-flow-prompts.mjs`。
> 设定说明见 [prompts.md](./prompts.md)。

## 使用方法

1. **按编号顺序做**，每个代码块就是一次完整输入，点右上角复制 → 粘贴到 Flow。
2. 🖼️ = 图片生成；🎬 = 视频「首尾帧生成」。
3. 比例建议：`01` 选 **16:9**；`02–04` / `27–30` / `71–79` 选 **1:1**；所有动作的 **① 首帧图** 选 **16:9**（对齐视频比例）。
4. 「参考图」= 在 Flow 中点该图的 **添加到提示**（或输入框左边的 `+`）。
5. 每次生成多张（x4 / x2），挑**轮廓简洁、耳朵/眼睛/宝石/色板一致**的；跑偏就重来。
6. 后期处理脚本抽帧后会自动做最近邻缩放还原真像素分辨率（如 48×48 / 64×64），保持硬朗像素感。

**进度建议**：第一阶段（01–20，19 图 + 16 视频）做完即可联调；第二、三阶段边开发边补。

## 🔄 第一阶段待重做清单（共 10 段视频，无需重画首帧图）

> 所有 19 张首帧图已全部通过；已自动生成 16:9 纯绿幕补边图放在 `assets/keyframes_16x9/`，直接上传到 Flow 视频模式的 **帧（首帧 + 尾帧）** 即可彻底避免上下裁切。

| 编号 | 目标视频 | 上传的首帧 / 尾帧（16:9 补边图） | 重做原因 |
|---|---|---|---|
| 09 | `assets/video/bit/think.mp4` | 首尾帧同用 `keyframes_16x9/bit/think.png` | 思考气泡顶部被裁 |
| 10 | `assets/video/bit/work.mp4` | 首尾帧同用 `keyframes_16x9/bit/work.png` | 底部按键被裁 + 跳起长出手脚（已改提示词锁定无手脚） |
| 12 | `assets/video/bit/error.mp4` | 首尾帧同用 `keyframes_16x9/bit/error.png` | 头顶灰烟被裁 |
| 14 | `assets/video/byte/idle.mp4` | 首尾帧同用 `keyframes_16x9/byte/idle.png` | 双脚被裁 |
| 15 | `assets/video/byte/think.mp4` | 首尾帧同用 `keyframes_16x9/byte/think.png` | 头顶气泡和双脚被裁 |
| 16 | `assets/video/byte/work.mp4` | 首尾帧同用 `keyframes_16x9/byte/work.png` | 双脚被裁 |
| 17 | `assets/video/byte/happy.mp4` | 首尾帧同用 `keyframes_16x9/byte/happy.png` | 起跳耳朵和双脚出画（已改提示词为原地轻跳） |
| 18 | `assets/video/byte/error.mp4` | 首尾帧同用 `keyframes_16x9/byte/error.png` | 头顶灰烟和双脚被裁 |
| 19 | `assets/video/byte/sleep.mp4` | 首尾帧同用 `keyframes_16x9/byte/sleep.png` | 底部轻微裁边 |
| 20 | `assets/video/bit/evolve.mp4` | 首帧 `keyframes_16x9/bit/idle.png` → 尾帧 `keyframes_16x9/byte/idle.png` | 变身成长期后双脚被裁 |

---

## 第一阶段 · MVP

### 设定图

### 01 · 物种总设定（最先做）
- 类型：🖼️ 图片　参考图：无　保存为：`assets/ref/gravi_ref.png`

```text
Minimalist pixel art sprite reference sheet of "Gravi Byte", an original cool-cute Rookie-stage dark little creature (classic Digimon / virtual pet GBA sprite feel, very clean and uncluttered, completely original). Show the same creature three times side by side: front view, 3/4 view, side view, identical in design and pixel scale. Gravi Byte has a compact deep charcoal-navy body, twin swept-back pointy ears, bright warm amber-gold eyes with crisp white shine, a tiny playful fang grin, short stubby arms, small tucked feet hovering slightly, a small pointed tail, a single small glowing cyan diamond gem on its chest, and one tiny floating golden pixel star beside it. Keep shapes simple and iconic, no armor, no circuits, no busy rings, no labels, no text.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: three minimalist pixel art sprites side by side (front view, 3/4 view, side view), evenly spaced, identical scale and proportions, generous margins.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 02 · 数码蛋 Egg
- 类型：🖼️ 图片　参考图：`gravi_ref.png`　保存为：`assets/ref/egg.png`

```text
A minimalist retro monster egg ("Digitama" feel) matching the reference pixel creature Gravi. Clean oval pixel egg hovering slightly: deep charcoal-navy shell with muted slate shading, decorated with just two simple bold cyan chevron bands and a tiny glowing crack in the middle, and one tiny floating golden star spark above it. Very clean, iconic, not cluttered.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 03 · 幼年期 Gravi Bit
- 类型：🖼️ 图片　参考图：`gravi_ref.png`　保存为：`assets/ref/bit.png`

```text
Minimalist In-Training (Baby) stage of the reference dark pixel creature Gravi: a tiny compact round charcoal-navy puff creature with no arms or legs, hovering slightly. Two small pointy ears, big expressive warm amber-gold eyes with crisp white shine, a tiny cheeky fang smile, and one tiny cyan gem dot on its belly. Super clean classic virtual-pet baby monster silhouette, no extra accessories.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 04 · 成长期 Gravi Byte
- 类型：🖼️ 图片　参考图：`gravi_ref.png`　保存为：`assets/ref/byte.png`

```text
Minimalist Rookie stage of the reference dark pixel creature Gravi matching the reference sheet: compact deep charcoal-navy little monster with twin swept-back pointy ears, bright amber-gold eyes, tiny fang grin, short stubby arms, small feet hovering slightly, a little tail, a single small cyan diamond gem on its chest, and one tiny floating golden pixel star beside it. Clean classic handheld monster RPG pose.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 数码蛋的动作

### 05 · 数码蛋 · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/egg.png`　保存为：`assets/keyframes/egg/idle.png`

```text
The minimalist dark pixel monster egg from the reference image, hovering upright, calm, cyan band softly lit.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/egg/idle.mp4`

```text
Simple classic virtual pet animation: the egg bobs gently up and down, the tiny floating star spark twinkles softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 06 · 数码蛋 · 活动时晃动（wobble）

**① 首帧图** 🖼️　参考图：`assets/ref/egg.png`　保存为：`assets/keyframes/egg/wobble.png`

```text
The minimalist dark pixel monster egg from the reference image, tilted to one side mid-wobble, center crack glowing slightly brighter, two tiny pixel motion lines beside it.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/egg/wobble.mp4`

```text
Simple classic virtual pet animation: the egg rocks side to side three times energetically, the tiny crack flickers softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 07 · 数码蛋 · 孵化（hatch）

**① 首帧图** 🖼️　参考图：`assets/ref/egg.png`　保存为：`assets/keyframes/egg/hatch.png`

```text
The minimalist dark pixel monster egg from the reference image, hovering upright, center crack glowing bright cyan, top shell starting to pop open.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**08 的 ① 首帧图**（`assets/keyframes/bit/idle.png`，锁死破壳后的幼年期形象）　保存为：`assets/video/egg/hatch.mp4`

```text
Classic virtual pet egg hatching animation: the dark pixel egg from the first frame wobbles and trembles, its cyan crack flares into a crisp white-cyan pixel flash, the shell halves pop apart and vanish into tiny cyan pixel sparks, smoothly revealing the exact tiny round charcoal-navy baby creature with pointy ears, amber-gold eyes and cyan belly gem shown in the last frame, which hops once and blinks curiously as it settles cleanly into the last frame pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. No text.
```

### 幼年期 Gravi Bit · 基础动作

### 08 · 幼年期 Gravi Bit · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/idle.png`

```text
The minimalist baby pixel art dark creature Gravi Bit from the reference image (tiny round charcoal-navy puff creature with no arms or legs, two small pointy ears, big amber-gold eyes, tiny fang smile, a small cyan gem dot on its belly), gentle bouncing idle pose, tiny cheeky fang smile, small pointy ears perked up.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/bit/idle.mp4`

```text
Simple classic handheld game idle animation: the creature bobs gently up and down, blinks once, ears twitch slightly, tail sways softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 09 · 幼年期 Gravi Bit · 思考（think） 🔄【待重做视频】
> 🔄 **重做说明**：原视频右上角思考气泡被裁 → 改用 `assets/keyframes_16x9/bit/think.png` 作首尾帧（首帧图已通过，**无需重画**，只重出 ② 视频）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/think.png`

```text
The minimalist baby pixel art dark creature Gravi Bit from the reference image (tiny round charcoal-navy puff creature with no arms or legs, two small pointy ears, big amber-gold eyes, tiny fang smile, a small cyan gem dot on its belly), thinking pose, tilted slightly to one side, eyes looking upward, a simple small pixel thought bubble with three dots above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：`assets/keyframes_16x9/bit/think.png`　尾帧：**同一张 16:9 补边图**　保存为：`assets/video/bit/think.mp4`

```text
Simple pixel animation: the little round limbless creature tilts gently left and right, ears wiggle, the three dots in the thought bubble appear one by one while keeping the entire thought bubble completely inside the frame.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 10 · 幼年期 Gravi Bit · 工作（work） 🔄【待重做视频】
> 🔄 **重做说明**：原视频底部按键被裁且跳起时长出手脚 → 改用 `assets/keyframes_16x9/bit/work.png` 作首尾帧，提示词已锁定无手脚（首帧图已通过，**无需重画**，只重出 ② 视频）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/work.png`

```text
The minimalist baby pixel art dark creature Gravi Bit from the reference image (tiny round charcoal-navy puff creature with no arms or legs, two small pointy ears, big amber-gold eyes, tiny fang smile, a small cyan gem dot on its belly), focused working pose, bouncing eagerly on a tiny dark pixel button/pad in front of it, determined eyes, tiny yellow spark.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：`assets/keyframes_16x9/bit/work.png`　尾帧：**同一张 16:9 补边图**　保存为：`assets/video/bit/work.mp4`

```text
Snappy retro pixel animation: the little round creature (STRICTLY no arms and no legs—keep its round limbless ball body throughout) makes small gentle bounces in place onto the tiny pad, little pixel sparks pop up on each bounce, keeping both ear tips and the entire pad well inside the frame.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 11 · 幼年期 Gravi Bit · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/happy.png`

```text
The minimalist baby pixel art dark creature Gravi Bit from the reference image (tiny round charcoal-navy puff creature with no arms or legs, two small pointy ears, big amber-gold eyes, tiny fang smile, a small cyan gem dot on its belly), happy victory hop, stretched upward joyfully, closed arc eyes, wide grin, a few crisp yellow pixel sparkles around it.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/bit/happy.mp4`

```text
Classic virtual pet happy animation: the little creature bounces up joyfully in place, does a cute spin, tiny yellow pixel stars pop around it, then settles back.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 12 · 幼年期 Gravi Bit · 报错（error） 🔄【待重做视频】
> 🔄 **重做说明**：原视频头顶灰烟被裁 → 改用 `assets/keyframes_16x9/bit/error.png` 作首尾帧（首帧图已通过，**无需重画**，只重出 ② 视频）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/error.png`

```text
The minimalist baby pixel art dark creature Gravi Bit from the reference image (tiny round charcoal-navy puff creature with no arms or legs, two small pointy ears, big amber-gold eyes, tiny fang smile, a small cyan gem dot on its belly), classic RPG dizzy pose, pixel spiral eyes, tilted slightly, a tiny pixel sweat drop and a small gray puff of smoke above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：`assets/keyframes_16x9/bit/error.png`　尾帧：**同一张 16:9 补边图**　保存为：`assets/video/bit/error.mp4`

```text
Classic RPG confused animation: the creature wobbles side to side dizzily with spiral eyes, a small compact gray smoke puff drifts slightly upward (staying well inside the top of the frame), then it shakes its head and recovers with feet fully visible.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 13 · 幼年期 Gravi Bit · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/sleep.png`

```text
The minimalist baby pixel art dark creature Gravi Bit from the reference image (tiny round charcoal-navy puff creature with no arms or legs, two small pointy ears, big amber-gold eyes, tiny fang smile, a small cyan gem dot on its belly), cozy sleeping pose resting low, curled slightly, eyes peacefully shut, simple small pixel "Z" letters floating above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/bit/sleep.mp4`

```text
Slow cozy virtual pet sleep animation: the creature gently breathes up and down, small pixel "Z" letters drift upward and fade one by one.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 成长期 Gravi Byte · 基础动作

### 14 · 成长期 Gravi Byte · 待机（idle） 🔄【待重做视频】
> 🔄 **重做说明**：原视频双脚被裁 → 改用 `assets/keyframes_16x9/byte/idle.png` 作首尾帧（首帧图已通过，**无需重画**，只重出 ② 视频）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/idle.png`

```text
The minimalist Rookie-stage pixel art dark creature Gravi Byte from the reference image (compact charcoal-navy little monster with twin swept-back pointy ears, bright amber-gold eyes, small fang grin, short stubby arms, small feet hovering slightly, a little tail, a small cyan diamond gem on its chest, and one tiny floating yellow star spark beside it), calm hovering idle pose, slight confident smile, ears perked up, chest gem softly lit.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：`assets/keyframes_16x9/byte/idle.png`　尾帧：**同一张 16:9 补边图**　保存为：`assets/video/byte/idle.mp4`

```text
Simple classic handheld game idle animation: the creature bobs gently up and down, blinks once, ears twitch slightly, tail sways softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 15 · 成长期 Gravi Byte · 思考（think） 🔄【待重做视频】
> 🔄 **重做说明**：原视频头顶气泡与双脚被裁 → 改用 `assets/keyframes_16x9/byte/think.png` 作首尾帧（首帧图已通过，**无需重画**，只重出 ② 视频）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/think.png`

```text
The minimalist Rookie-stage pixel art dark creature Gravi Byte from the reference image (compact charcoal-navy little monster with twin swept-back pointy ears, bright amber-gold eyes, small fang grin, short stubby arms, small feet hovering slightly, a little tail, a small cyan diamond gem on its chest, and one tiny floating yellow star spark beside it), thinking pose, one small hand on its chin, eyes looking upward, a simple small pixel thought bubble with three dots above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：`assets/keyframes_16x9/byte/think.png`　尾帧：**同一张 16:9 补边图**　保存为：`assets/video/byte/think.mp4`

```text
Simple pixel animation: the creature taps its chin (or tilts slightly) with small gentle motion, eyes glance sideways, the three dots in the thought bubble appear one by one while keeping the entire thought bubble and feet completely inside the frame.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 16 · 成长期 Gravi Byte · 工作（work） 🔄【待重做视频】
> 🔄 **重做说明**：原视频双脚被裁 → 改用 `assets/keyframes_16x9/byte/work.png` 作首尾帧（首帧图已通过，**无需重画**，只重出 ② 视频）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/work.png`

```text
The minimalist Rookie-stage pixel art dark creature Gravi Byte from the reference image (compact charcoal-navy little monster with twin swept-back pointy ears, bright amber-gold eyes, small fang grin, short stubby arms, small feet hovering slightly, a little tail, a small cyan diamond gem on its chest, and one tiny floating yellow star spark beside it), focused working pose, leaning forward tapping on a simple small dark pixel notepad/tablet floating in front of it, determined eyes, tiny yellow spark.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：`assets/keyframes_16x9/byte/work.png`　尾帧：**同一张 16:9 补边图**　保存为：`assets/video/byte/work.mp4`

```text
Snappy retro pixel animation: the creature stays in place and taps quickly and rhythmically on the small floating pad, little pixel sparks pop up gently, ears bounce slightly with focus, feet stay completely inside the frame.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 17 · 成长期 Gravi Byte · 完成·开心（happy） 🔄【待重做视频】
> 🔄 **重做说明**：原视频起跳时耳朵与双脚出画 → 改用 `assets/keyframes_16x9/byte/happy.png` 作首尾帧，提示词已改为原地轻跳（首帧图已通过，**无需重画**，只重出 ② 视频）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/happy.png`

```text
The minimalist Rookie-stage pixel art dark creature Gravi Byte from the reference image (compact charcoal-navy little monster with twin swept-back pointy ears, bright amber-gold eyes, small fang grin, short stubby arms, small feet hovering slightly, a little tail, a small cyan diamond gem on its chest, and one tiny floating yellow star spark beside it), happy victory pose, both arms raised up, joyful closed arc eyes, wide grin, a few crisp yellow pixel sparkles around it.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：`assets/keyframes_16x9/byte/happy.png`　尾帧：**同一张 16:9 补边图**　保存为：`assets/video/byte/happy.mp4`

```text
Classic virtual pet happy animation: the creature makes a small cheerful hop in place (staying low enough that ear tips and feet never leave the frame), waves its arms happily, tiny yellow pixel stars pop around it, then lands back to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 18 · 成长期 Gravi Byte · 报错（error） 🔄【待重做视频】
> 🔄 **重做说明**：原视频头顶灰烟与双脚被裁 → 改用 `assets/keyframes_16x9/byte/error.png` 作首尾帧（首帧图已通过，**无需重画**，只重出 ② 视频）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/error.png`

```text
The minimalist Rookie-stage pixel art dark creature Gravi Byte from the reference image (compact charcoal-navy little monster with twin swept-back pointy ears, bright amber-gold eyes, small fang grin, short stubby arms, small feet hovering slightly, a little tail, a small cyan diamond gem on its chest, and one tiny floating yellow star spark beside it), classic RPG dizzy pose, pixel spiral eyes, tilted slightly, a tiny pixel sweat drop and a small gray puff of smoke above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：`assets/keyframes_16x9/byte/error.png`　尾帧：**同一张 16:9 补边图**　保存为：`assets/video/byte/error.mp4`

```text
Classic RPG confused animation: the creature wobbles side to side dizzily with spiral eyes, a small compact gray smoke puff drifts slightly upward (staying well inside the top of the frame), then it shakes its head and recovers with feet fully visible.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 19 · 成长期 Gravi Byte · 睡觉（sleep） 🔄【待重做视频】
> 🔄 **重做说明**：原视频底部轻微裁边 → 改用 `assets/keyframes_16x9/byte/sleep.png` 作首尾帧（首帧图已通过，**无需重画**，只重出 ② 视频）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/sleep.png`

```text
The minimalist Rookie-stage pixel art dark creature Gravi Byte from the reference image (compact charcoal-navy little monster with twin swept-back pointy ears, bright amber-gold eyes, small fang grin, short stubby arms, small feet hovering slightly, a little tail, a small cyan diamond gem on its chest, and one tiny floating yellow star spark beside it), cozy sleeping pose resting low, curled slightly, eyes peacefully shut, simple small pixel "Z" letters floating above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：`assets/keyframes_16x9/byte/sleep.png`　尾帧：**同一张 16:9 补边图**　保存为：`assets/video/byte/sleep.mp4`

```text
Slow cozy virtual pet sleep animation: the creature gently breathes up and down, small pixel "Z" letters drift upward and fade one by one.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 进化过渡动画（幼年期 → 成长期）

### 20 · 进化动画：幼年期 Gravi Bit → 成长期 Gravi Byte 🔄【待重做视频】
> 🔄 **重做说明**：原视频结尾变身成长期后双脚被裁 → 首帧用 `assets/keyframes_16x9/bit/idle.png`，尾帧用 `assets/keyframes_16x9/byte/idle.png`
- 类型：🎬 视频（无需新画首帧图）　首帧：`assets/keyframes_16x9/bit/idle.png`　尾帧：`assets/keyframes_16x9/byte/idle.png`　保存为：`assets/video/bit/evolve.mp4`

```text
Classic digital monster evolution pixel animation: the tiny round baby dark creature from the first frame hops slightly in place as its cyan belly gem flares brightly, a clean swirling aura of white and cyan pixel light and rising pixel stars wraps around it, turning its body into a glowing white pixel silhouette that grows taller and sprouts stubby arms, feet and a tail, then the bright flash pops outward into pixel sparkles to cleanly reveal the exact Rookie-stage dark creature shown in the last frame, landing proudly into the last frame pose with both ears and feet staying completely inside the frame.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. No text.
```

---

## 第二阶段 · 补全幼年期 / 成长期动作

### 幼年期 Gravi Bit · 扩展动作

### 21 · 幼年期 Gravi Bit · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/drag.png`

```text
The minimalist baby pixel art dark creature Gravi Bit from the reference image (tiny round charcoal-navy puff creature with no arms or legs, two small pointy ears, big amber-gold eyes, tiny fang smile, a small cyan gem dot on its belly), surprised dangling pose as if lifted by the top of its head, ears drooping slightly, wide startled eyes and tiny "o" mouth.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/bit/drag.mp4`

```text
The little creature dangles and sways gently left and right, wiggling its ears, blinking in surprise.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 22 · 幼年期 Gravi Bit · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/alert.png`

```text
The minimalist baby pixel art dark creature Gravi Bit from the reference image (tiny round charcoal-navy puff creature with no arms or legs, two small pointy ears, big amber-gold eyes, tiny fang smile, a small cyan gem dot on its belly), attention pose, stretched upright with ears tall, wide eager eyes, a bold simple yellow pixel exclamation mark "!" above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/bit/alert.mp4`

```text
The little creature hops eagerly in place, ears flapping, the yellow pixel exclamation mark bounces up and down.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 23 · 幼年期 Gravi Bit · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/levelup.png`

```text
The minimalist baby pixel art dark creature Gravi Bit from the reference image (tiny round charcoal-navy puff creature with no arms or legs, two small pointy ears, big amber-gold eyes, tiny fang smile, a small cyan gem dot on its belly), proud level-up pose, puffed up happily, eyes shining, belly cyan gem glowing brightly, a few simple golden and cyan pixel stars rising upward.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/bit/levelup.mp4`

```text
Clean classic RPG level-up animation: the chest gem shines brightly, a simple ring of golden and cyan pixel stars spirals upward around the creature, it strikes a proud pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 成长期 Gravi Byte · 扩展动作

### 24 · 成长期 Gravi Byte · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/drag.png`

```text
The minimalist Rookie-stage pixel art dark creature Gravi Byte from the reference image (compact charcoal-navy little monster with twin swept-back pointy ears, bright amber-gold eyes, small fang grin, short stubby arms, small feet hovering slightly, a little tail, a small cyan diamond gem on its chest, and one tiny floating yellow star spark beside it), surprised dangling pose as if lifted by the top of its head, little legs kicking, wide startled eyes and tiny "o" mouth.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/byte/drag.mp4`

```text
The creature dangles and sways gently left and right, kicking its little feet (or wiggling ears), blinking in surprise.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 25 · 成长期 Gravi Byte · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/alert.png`

```text
The minimalist Rookie-stage pixel art dark creature Gravi Byte from the reference image (compact charcoal-navy little monster with twin swept-back pointy ears, bright amber-gold eyes, small fang grin, short stubby arms, small feet hovering slightly, a little tail, a small cyan diamond gem on its chest, and one tiny floating yellow star spark beside it), attention pose, one arm raised waving, wide eager eyes, a bold simple yellow pixel exclamation mark "!" above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/byte/alert.mp4`

```text
The creature waves eagerly and hops in place, the yellow pixel exclamation mark bounces up and down.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 26 · 成长期 Gravi Byte · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/levelup.png`

```text
The minimalist Rookie-stage pixel art dark creature Gravi Byte from the reference image (compact charcoal-navy little monster with twin swept-back pointy ears, bright amber-gold eyes, small fang grin, short stubby arms, small feet hovering slightly, a little tail, a small cyan diamond gem on its chest, and one tiny floating yellow star spark beside it), proud level-up pose, arms spread wide, eyes shining, chest cyan gem glowing brightly, a few simple golden and cyan pixel stars rising upward.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/byte/levelup.mp4`

```text
Clean classic RPG level-up animation: the chest gem shines brightly, a simple ring of golden and cyan pixel stars spirals upward around the creature, it strikes a proud pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

---

## 第三阶段 · 完全体进化分支

> 先把 4 个完全体的设定图（27–30）都做出来，确认简约像素风格统一后再做动作。

### 27 · 工程师 Gravi Kernel
- 类型：🖼️ 图片　参考图：`gravi_ref.png` + `byte.png`　保存为：`assets/ref/kernel.png`

```text
Minimalist evolved Engineer form of the reference dark pixel creature Gravi: sleek slightly taller dark charcoal-navy monster with larger swept-back ears, wearing a simple pair of dark brass-gold goggles resting on its forehead and a short dark slate scarf-cape, bright amber-gold eyes, glowing cyan diamond chest gem, and one small floating cyan cube beside it. Clean organic creature silhouette, no heavy armor.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 28 · 探险家 Gravi Voyager
- 类型：🖼️ 图片　参考图：`gravi_ref.png` + `byte.png`　保存为：`assets/ref/voyager.png`

```text
Minimalist evolved Explorer form of the reference dark pixel creature Gravi: agile dark charcoal-navy monster wearing a flowing deep-red pixel scarf, a pair of small dark bat-like wings on its back, bright amber-gold eyes, glowing cyan chest gem, holding a tiny brass spyglass in one hand. Clean classic adventure monster silhouette.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 29 · 书写者 Gravi Quill
- 类型：🖼️ 图片　参考图：`gravi_ref.png` + `byte.png`　保存为：`assets/ref/quill.png`

```text
Minimalist evolved Sage form of the reference dark pixel creature Gravi: mystic dark charcoal-navy little mage monster wearing a simple dark hooded mantle with thin gold trim and tiny round golden glasses, bright amber-gold eyes, glowing cyan chest gem, holding a small glowing feather quill. Clean classic RPG wizard-monster silhouette.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 30 · 均衡型 Gravi Core
- 类型：🖼️ 图片　参考图：`gravi_ref.png` + `byte.png`　保存为：`assets/ref/core.png`

```text
Minimalist evolved Balanced form of the reference dark pixel creature Gravi: noble sleek dark charcoal-navy monster with a pair of small golden horns, small glowing cyan energy wings on its back, bright amber-gold eyes, a brighter cyan diamond chest gem, and two tiny floating golden star sparks beside it. Clean heroic classic monster silhouette.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 完全体·工程师 Gravi Kernel · 动作

### 31 · 完全体·工程师 Gravi Kernel · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/idle.png`

```text
The minimalist evolved dark pixel creature Gravi Kernel from the reference image (sleek dark charcoal-navy monster wearing simple brass-gold goggles on its forehead and a short dark slate scarf-cape, bright amber eyes, glowing cyan chest gem, one small floating cyan cube beside it), calm hovering idle pose, slight confident smile, ears perked up, chest gem softly lit.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/idle.mp4`

```text
Simple classic handheld game idle animation: the creature bobs gently up and down, blinks once, ears twitch slightly, tail sways softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 32 · 完全体·工程师 Gravi Kernel · 思考（think）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/think.png`

```text
The minimalist evolved dark pixel creature Gravi Kernel from the reference image (sleek dark charcoal-navy monster wearing simple brass-gold goggles on its forehead and a short dark slate scarf-cape, bright amber eyes, glowing cyan chest gem, one small floating cyan cube beside it), thinking pose, one small hand on its chin, eyes looking upward, a simple small pixel thought bubble with three dots above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/think.mp4`

```text
Simple pixel animation: the creature taps its chin (or tilts slightly) with small gentle motion, eyes glance sideways, the three dots in the thought bubble appear one by one while keeping the entire thought bubble and feet completely inside the frame.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 33 · 完全体·工程师 Gravi Kernel · 工作（work）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/work.png`

```text
The minimalist evolved dark pixel creature Gravi Kernel from the reference image (sleek dark charcoal-navy monster wearing simple brass-gold goggles on its forehead and a short dark slate scarf-cape, bright amber eyes, glowing cyan chest gem, one small floating cyan cube beside it), focused working pose, leaning forward tapping on a simple small dark pixel notepad/tablet floating in front of it, determined eyes, tiny yellow spark.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/work.mp4`

```text
Snappy retro pixel animation: the creature stays in place and taps quickly and rhythmically on the small floating pad, little pixel sparks pop up gently, ears bounce slightly with focus, feet stay completely inside the frame.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 34 · 完全体·工程师 Gravi Kernel · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/happy.png`

```text
The minimalist evolved dark pixel creature Gravi Kernel from the reference image (sleek dark charcoal-navy monster wearing simple brass-gold goggles on its forehead and a short dark slate scarf-cape, bright amber eyes, glowing cyan chest gem, one small floating cyan cube beside it), happy victory pose, both arms raised up, joyful closed arc eyes, wide grin, a few crisp yellow pixel sparkles around it.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/kernel/happy.mp4`

```text
Classic virtual pet happy animation: the creature makes a small cheerful hop in place (staying low enough that ear tips and feet never leave the frame), waves its arms happily, tiny yellow pixel stars pop around it, then lands back to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 35 · 完全体·工程师 Gravi Kernel · 报错（error）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/error.png`

```text
The minimalist evolved dark pixel creature Gravi Kernel from the reference image (sleek dark charcoal-navy monster wearing simple brass-gold goggles on its forehead and a short dark slate scarf-cape, bright amber eyes, glowing cyan chest gem, one small floating cyan cube beside it), classic RPG dizzy pose, pixel spiral eyes, tilted slightly, a tiny pixel sweat drop and a small gray puff of smoke above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/kernel/error.mp4`

```text
Classic RPG confused animation: the creature wobbles side to side dizzily with spiral eyes, a small compact gray smoke puff drifts slightly upward (staying well inside the top of the frame), then it shakes its head and recovers with feet fully visible.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 36 · 完全体·工程师 Gravi Kernel · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/sleep.png`

```text
The minimalist evolved dark pixel creature Gravi Kernel from the reference image (sleek dark charcoal-navy monster wearing simple brass-gold goggles on its forehead and a short dark slate scarf-cape, bright amber eyes, glowing cyan chest gem, one small floating cyan cube beside it), cozy sleeping pose resting low, curled slightly, eyes peacefully shut, simple small pixel "Z" letters floating above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/sleep.mp4`

```text
Slow cozy virtual pet sleep animation: the creature gently breathes up and down, small pixel "Z" letters drift upward and fade one by one.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 37 · 完全体·工程师 Gravi Kernel · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/drag.png`

```text
The minimalist evolved dark pixel creature Gravi Kernel from the reference image (sleek dark charcoal-navy monster wearing simple brass-gold goggles on its forehead and a short dark slate scarf-cape, bright amber eyes, glowing cyan chest gem, one small floating cyan cube beside it), surprised dangling pose as if lifted by the top of its head, little legs kicking, wide startled eyes and tiny "o" mouth.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/drag.mp4`

```text
The creature dangles and sways gently left and right, kicking its little feet (or wiggling ears), blinking in surprise.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 38 · 完全体·工程师 Gravi Kernel · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/alert.png`

```text
The minimalist evolved dark pixel creature Gravi Kernel from the reference image (sleek dark charcoal-navy monster wearing simple brass-gold goggles on its forehead and a short dark slate scarf-cape, bright amber eyes, glowing cyan chest gem, one small floating cyan cube beside it), attention pose, one arm raised waving, wide eager eyes, a bold simple yellow pixel exclamation mark "!" above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/alert.mp4`

```text
The creature waves eagerly and hops in place, the yellow pixel exclamation mark bounces up and down.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 39 · 完全体·工程师 Gravi Kernel · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/levelup.png`

```text
The minimalist evolved dark pixel creature Gravi Kernel from the reference image (sleek dark charcoal-navy monster wearing simple brass-gold goggles on its forehead and a short dark slate scarf-cape, bright amber eyes, glowing cyan chest gem, one small floating cyan cube beside it), proud level-up pose, arms spread wide, eyes shining, chest cyan gem glowing brightly, a few simple golden and cyan pixel stars rising upward.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/kernel/levelup.mp4`

```text
Clean classic RPG level-up animation: the chest gem shines brightly, a simple ring of golden and cyan pixel stars spirals upward around the creature, it strikes a proud pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 完全体·探险家 Gravi Voyager · 动作

### 40 · 完全体·探险家 Gravi Voyager · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/idle.png`

```text
The minimalist evolved dark pixel creature Gravi Voyager from the reference image (agile dark charcoal-navy monster with a flowing deep-red pixel scarf, small dark bat-like wings on its back, bright amber eyes, cyan chest gem, holding a tiny brass spyglass), calm hovering idle pose, slight confident smile, ears perked up, chest gem softly lit.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/idle.mp4`

```text
Simple classic handheld game idle animation: the creature bobs gently up and down, blinks once, ears twitch slightly, tail sways softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 41 · 完全体·探险家 Gravi Voyager · 思考（think）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/think.png`

```text
The minimalist evolved dark pixel creature Gravi Voyager from the reference image (agile dark charcoal-navy monster with a flowing deep-red pixel scarf, small dark bat-like wings on its back, bright amber eyes, cyan chest gem, holding a tiny brass spyglass), thinking pose, one small hand on its chin, eyes looking upward, a simple small pixel thought bubble with three dots above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/think.mp4`

```text
Simple pixel animation: the creature taps its chin (or tilts slightly) with small gentle motion, eyes glance sideways, the three dots in the thought bubble appear one by one while keeping the entire thought bubble and feet completely inside the frame.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 42 · 完全体·探险家 Gravi Voyager · 工作（work）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/work.png`

```text
The minimalist evolved dark pixel creature Gravi Voyager from the reference image (agile dark charcoal-navy monster with a flowing deep-red pixel scarf, small dark bat-like wings on its back, bright amber eyes, cyan chest gem, holding a tiny brass spyglass), scouting pose, holding its tiny spyglass up to one eye looking ahead, red pixel scarf fluttering gently, excited expression.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/work.mp4`

```text
The creature peers through its spyglass, nods eagerly, small wings flap slowly and red scarf flutters.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 43 · 完全体·探险家 Gravi Voyager · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/happy.png`

```text
The minimalist evolved dark pixel creature Gravi Voyager from the reference image (agile dark charcoal-navy monster with a flowing deep-red pixel scarf, small dark bat-like wings on its back, bright amber eyes, cyan chest gem, holding a tiny brass spyglass), happy victory pose, both arms raised up, joyful closed arc eyes, wide grin, a few crisp yellow pixel sparkles around it.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/voyager/happy.mp4`

```text
Classic virtual pet happy animation: the creature makes a small cheerful hop in place (staying low enough that ear tips and feet never leave the frame), waves its arms happily, tiny yellow pixel stars pop around it, then lands back to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 44 · 完全体·探险家 Gravi Voyager · 报错（error）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/error.png`

```text
The minimalist evolved dark pixel creature Gravi Voyager from the reference image (agile dark charcoal-navy monster with a flowing deep-red pixel scarf, small dark bat-like wings on its back, bright amber eyes, cyan chest gem, holding a tiny brass spyglass), classic RPG dizzy pose, pixel spiral eyes, tilted slightly, a tiny pixel sweat drop and a small gray puff of smoke above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/voyager/error.mp4`

```text
Classic RPG confused animation: the creature wobbles side to side dizzily with spiral eyes, a small compact gray smoke puff drifts slightly upward (staying well inside the top of the frame), then it shakes its head and recovers with feet fully visible.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 45 · 完全体·探险家 Gravi Voyager · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/sleep.png`

```text
The minimalist evolved dark pixel creature Gravi Voyager from the reference image (agile dark charcoal-navy monster with a flowing deep-red pixel scarf, small dark bat-like wings on its back, bright amber eyes, cyan chest gem, holding a tiny brass spyglass), cozy sleeping pose resting low, curled slightly, eyes peacefully shut, simple small pixel "Z" letters floating above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/sleep.mp4`

```text
Slow cozy virtual pet sleep animation: the creature gently breathes up and down, small pixel "Z" letters drift upward and fade one by one.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 46 · 完全体·探险家 Gravi Voyager · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/drag.png`

```text
The minimalist evolved dark pixel creature Gravi Voyager from the reference image (agile dark charcoal-navy monster with a flowing deep-red pixel scarf, small dark bat-like wings on its back, bright amber eyes, cyan chest gem, holding a tiny brass spyglass), surprised dangling pose as if lifted by the top of its head, little legs kicking, wide startled eyes and tiny "o" mouth.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/drag.mp4`

```text
The creature dangles and sways gently left and right, kicking its little feet (or wiggling ears), blinking in surprise.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 47 · 完全体·探险家 Gravi Voyager · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/alert.png`

```text
The minimalist evolved dark pixel creature Gravi Voyager from the reference image (agile dark charcoal-navy monster with a flowing deep-red pixel scarf, small dark bat-like wings on its back, bright amber eyes, cyan chest gem, holding a tiny brass spyglass), attention pose, one arm raised waving, wide eager eyes, a bold simple yellow pixel exclamation mark "!" above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/alert.mp4`

```text
The creature waves eagerly and hops in place, the yellow pixel exclamation mark bounces up and down.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 48 · 完全体·探险家 Gravi Voyager · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/levelup.png`

```text
The minimalist evolved dark pixel creature Gravi Voyager from the reference image (agile dark charcoal-navy monster with a flowing deep-red pixel scarf, small dark bat-like wings on its back, bright amber eyes, cyan chest gem, holding a tiny brass spyglass), proud level-up pose, arms spread wide, eyes shining, chest cyan gem glowing brightly, a few simple golden and cyan pixel stars rising upward.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/voyager/levelup.mp4`

```text
Clean classic RPG level-up animation: the chest gem shines brightly, a simple ring of golden and cyan pixel stars spirals upward around the creature, it strikes a proud pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 完全体·书写者 Gravi Quill · 动作

### 49 · 完全体·书写者 Gravi Quill · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/idle.png`

```text
The minimalist evolved dark pixel creature Gravi Quill from the reference image (mystic dark charcoal-navy mage creature wearing a simple dark cloak with gold trim and tiny round glasses, bright amber eyes, cyan chest gem, holding a small glowing feather quill), calm hovering idle pose, slight confident smile, ears perked up, chest gem softly lit.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/idle.mp4`

```text
Simple classic handheld game idle animation: the creature bobs gently up and down, blinks once, ears twitch slightly, tail sways softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 50 · 完全体·书写者 Gravi Quill · 思考（think）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/think.png`

```text
The minimalist evolved dark pixel creature Gravi Quill from the reference image (mystic dark charcoal-navy mage creature wearing a simple dark cloak with gold trim and tiny round glasses, bright amber eyes, cyan chest gem, holding a small glowing feather quill), thinking pose, one small hand on its chin, eyes looking upward, a simple small pixel thought bubble with three dots above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/think.mp4`

```text
Simple pixel animation: the creature taps its chin (or tilts slightly) with small gentle motion, eyes glance sideways, the three dots in the thought bubble appear one by one while keeping the entire thought bubble and feet completely inside the frame.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 51 · 完全体·书写者 Gravi Quill · 工作（work）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/work.png`

```text
The minimalist evolved dark pixel creature Gravi Quill from the reference image (mystic dark charcoal-navy mage creature wearing a simple dark cloak with gold trim and tiny round glasses, bright amber eyes, cyan chest gem, holding a small glowing feather quill), writing pose, jotting on a small floating pixel parchment page with its glowing feather quill, calm focused expression.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/work.mp4`

```text
The creature moves its feather quill briskly across the small floating page, tiny light dots appear on the page, cloak hem sways softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 52 · 完全体·书写者 Gravi Quill · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/happy.png`

```text
The minimalist evolved dark pixel creature Gravi Quill from the reference image (mystic dark charcoal-navy mage creature wearing a simple dark cloak with gold trim and tiny round glasses, bright amber eyes, cyan chest gem, holding a small glowing feather quill), happy victory pose, both arms raised up, joyful closed arc eyes, wide grin, a few crisp yellow pixel sparkles around it.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/quill/happy.mp4`

```text
Classic virtual pet happy animation: the creature makes a small cheerful hop in place (staying low enough that ear tips and feet never leave the frame), waves its arms happily, tiny yellow pixel stars pop around it, then lands back to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 53 · 完全体·书写者 Gravi Quill · 报错（error）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/error.png`

```text
The minimalist evolved dark pixel creature Gravi Quill from the reference image (mystic dark charcoal-navy mage creature wearing a simple dark cloak with gold trim and tiny round glasses, bright amber eyes, cyan chest gem, holding a small glowing feather quill), classic RPG dizzy pose, pixel spiral eyes, tilted slightly, a tiny pixel sweat drop and a small gray puff of smoke above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/quill/error.mp4`

```text
Classic RPG confused animation: the creature wobbles side to side dizzily with spiral eyes, a small compact gray smoke puff drifts slightly upward (staying well inside the top of the frame), then it shakes its head and recovers with feet fully visible.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 54 · 完全体·书写者 Gravi Quill · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/sleep.png`

```text
The minimalist evolved dark pixel creature Gravi Quill from the reference image (mystic dark charcoal-navy mage creature wearing a simple dark cloak with gold trim and tiny round glasses, bright amber eyes, cyan chest gem, holding a small glowing feather quill), cozy sleeping pose resting low, curled slightly, eyes peacefully shut, simple small pixel "Z" letters floating above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/sleep.mp4`

```text
Slow cozy virtual pet sleep animation: the creature gently breathes up and down, small pixel "Z" letters drift upward and fade one by one.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 55 · 完全体·书写者 Gravi Quill · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/drag.png`

```text
The minimalist evolved dark pixel creature Gravi Quill from the reference image (mystic dark charcoal-navy mage creature wearing a simple dark cloak with gold trim and tiny round glasses, bright amber eyes, cyan chest gem, holding a small glowing feather quill), surprised dangling pose as if lifted by the top of its head, little legs kicking, wide startled eyes and tiny "o" mouth.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/drag.mp4`

```text
The creature dangles and sways gently left and right, kicking its little feet (or wiggling ears), blinking in surprise.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 56 · 完全体·书写者 Gravi Quill · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/alert.png`

```text
The minimalist evolved dark pixel creature Gravi Quill from the reference image (mystic dark charcoal-navy mage creature wearing a simple dark cloak with gold trim and tiny round glasses, bright amber eyes, cyan chest gem, holding a small glowing feather quill), attention pose, one arm raised waving, wide eager eyes, a bold simple yellow pixel exclamation mark "!" above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/alert.mp4`

```text
The creature waves eagerly and hops in place, the yellow pixel exclamation mark bounces up and down.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 57 · 完全体·书写者 Gravi Quill · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/levelup.png`

```text
The minimalist evolved dark pixel creature Gravi Quill from the reference image (mystic dark charcoal-navy mage creature wearing a simple dark cloak with gold trim and tiny round glasses, bright amber eyes, cyan chest gem, holding a small glowing feather quill), proud level-up pose, arms spread wide, eyes shining, chest cyan gem glowing brightly, a few simple golden and cyan pixel stars rising upward.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/quill/levelup.mp4`

```text
Clean classic RPG level-up animation: the chest gem shines brightly, a simple ring of golden and cyan pixel stars spirals upward around the creature, it strikes a proud pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 完全体·均衡型 Gravi Core · 动作

### 58 · 完全体·均衡型 Gravi Core · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/idle.png`

```text
The minimalist evolved dark pixel creature Gravi Core from the reference image (noble dark charcoal-navy creature with small golden horns, a pair of simple glowing cyan mini-wings, bright amber eyes, radiant cyan diamond chest gem, two tiny floating golden star sparks), calm hovering idle pose, slight confident smile, ears perked up, chest gem softly lit.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/idle.mp4`

```text
Simple classic handheld game idle animation: the creature bobs gently up and down, blinks once, ears twitch slightly, tail sways softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 59 · 完全体·均衡型 Gravi Core · 思考（think）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/think.png`

```text
The minimalist evolved dark pixel creature Gravi Core from the reference image (noble dark charcoal-navy creature with small golden horns, a pair of simple glowing cyan mini-wings, bright amber eyes, radiant cyan diamond chest gem, two tiny floating golden star sparks), thinking pose, one small hand on its chin, eyes looking upward, a simple small pixel thought bubble with three dots above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/think.mp4`

```text
Simple pixel animation: the creature taps its chin (or tilts slightly) with small gentle motion, eyes glance sideways, the three dots in the thought bubble appear one by one while keeping the entire thought bubble and feet completely inside the frame.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 60 · 完全体·均衡型 Gravi Core · 工作（work）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/work.png`

```text
The minimalist evolved dark pixel creature Gravi Core from the reference image (noble dark charcoal-navy creature with small golden horns, a pair of simple glowing cyan mini-wings, bright amber eyes, radiant cyan diamond chest gem, two tiny floating golden star sparks), focused working pose, leaning forward tapping on a simple small dark pixel notepad/tablet floating in front of it, determined eyes, tiny yellow spark.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/work.mp4`

```text
Snappy retro pixel animation: the creature stays in place and taps quickly and rhythmically on the small floating pad, little pixel sparks pop up gently, ears bounce slightly with focus, feet stay completely inside the frame.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 61 · 完全体·均衡型 Gravi Core · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/happy.png`

```text
The minimalist evolved dark pixel creature Gravi Core from the reference image (noble dark charcoal-navy creature with small golden horns, a pair of simple glowing cyan mini-wings, bright amber eyes, radiant cyan diamond chest gem, two tiny floating golden star sparks), happy victory pose, both arms raised up, joyful closed arc eyes, wide grin, a few crisp yellow pixel sparkles around it.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/core/happy.mp4`

```text
Classic virtual pet happy animation: the creature makes a small cheerful hop in place (staying low enough that ear tips and feet never leave the frame), waves its arms happily, tiny yellow pixel stars pop around it, then lands back to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 62 · 完全体·均衡型 Gravi Core · 报错（error）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/error.png`

```text
The minimalist evolved dark pixel creature Gravi Core from the reference image (noble dark charcoal-navy creature with small golden horns, a pair of simple glowing cyan mini-wings, bright amber eyes, radiant cyan diamond chest gem, two tiny floating golden star sparks), classic RPG dizzy pose, pixel spiral eyes, tilted slightly, a tiny pixel sweat drop and a small gray puff of smoke above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/core/error.mp4`

```text
Classic RPG confused animation: the creature wobbles side to side dizzily with spiral eyes, a small compact gray smoke puff drifts slightly upward (staying well inside the top of the frame), then it shakes its head and recovers with feet fully visible.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 63 · 完全体·均衡型 Gravi Core · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/sleep.png`

```text
The minimalist evolved dark pixel creature Gravi Core from the reference image (noble dark charcoal-navy creature with small golden horns, a pair of simple glowing cyan mini-wings, bright amber eyes, radiant cyan diamond chest gem, two tiny floating golden star sparks), cozy sleeping pose resting low, curled slightly, eyes peacefully shut, simple small pixel "Z" letters floating above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/sleep.mp4`

```text
Slow cozy virtual pet sleep animation: the creature gently breathes up and down, small pixel "Z" letters drift upward and fade one by one.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 64 · 完全体·均衡型 Gravi Core · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/drag.png`

```text
The minimalist evolved dark pixel creature Gravi Core from the reference image (noble dark charcoal-navy creature with small golden horns, a pair of simple glowing cyan mini-wings, bright amber eyes, radiant cyan diamond chest gem, two tiny floating golden star sparks), surprised dangling pose as if lifted by the top of its head, little legs kicking, wide startled eyes and tiny "o" mouth.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/drag.mp4`

```text
The creature dangles and sways gently left and right, kicking its little feet (or wiggling ears), blinking in surprise.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 65 · 完全体·均衡型 Gravi Core · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/alert.png`

```text
The minimalist evolved dark pixel creature Gravi Core from the reference image (noble dark charcoal-navy creature with small golden horns, a pair of simple glowing cyan mini-wings, bright amber eyes, radiant cyan diamond chest gem, two tiny floating golden star sparks), attention pose, one arm raised waving, wide eager eyes, a bold simple yellow pixel exclamation mark "!" above its head.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/alert.mp4`

```text
The creature waves eagerly and hops in place, the yellow pixel exclamation mark bounces up and down.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 66 · 完全体·均衡型 Gravi Core · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/levelup.png`

```text
The minimalist evolved dark pixel creature Gravi Core from the reference image (noble dark charcoal-navy creature with small golden horns, a pair of simple glowing cyan mini-wings, bright amber eyes, radiant cyan diamond chest gem, two tiny floating golden star sparks), proud level-up pose, arms spread wide, eyes shining, chest cyan gem glowing brightly, a few simple golden and cyan pixel stars rising upward.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/core/levelup.mp4`

```text
Clean classic RPG level-up animation: the chest gem shines brightly, a simple ring of golden and cyan pixel stars spirals upward around the creature, it strikes a proud pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 进化过渡动画（成长期 → 完全体四分支）

### 67 · 进化动画：成长期 Gravi Byte → 工程师 Gravi Kernel
- 类型：🎬 视频（无需新画首帧图）　首帧：`assets/keyframes/byte/idle.png`　尾帧：`assets/keyframes/kernel/idle.png`　保存为：`assets/video/byte/evolve_kernel.mp4`

```text
Classic digital monster evolution pixel animation: the Rookie-stage dark creature from the first frame raises its arms as its cyan chest gem blazes brightly, a clean swirling aura of white and cyan pixel light and rising golden pixel stars wraps around it, turning its body into a glowing white pixel silhouette that grows taller and takes on its evolved shape, then the bright flash bursts outward into crisp pixel sparkles to reveal the exact evolved dark creature shown in the last frame, settling proudly into the last frame pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. No text.
```

### 68 · 进化动画：成长期 Gravi Byte → 探险家 Gravi Voyager
- 类型：🎬 视频（无需新画首帧图）　首帧：`assets/keyframes/byte/idle.png`　尾帧：`assets/keyframes/voyager/idle.png`　保存为：`assets/video/byte/evolve_voyager.mp4`

```text
Classic digital monster evolution pixel animation: the Rookie-stage dark creature from the first frame raises its arms as its cyan chest gem blazes brightly, a clean swirling aura of white and cyan pixel light and rising golden pixel stars wraps around it, turning its body into a glowing white pixel silhouette that grows taller and takes on its evolved shape, then the bright flash bursts outward into crisp pixel sparkles to reveal the exact evolved dark creature shown in the last frame, settling proudly into the last frame pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. No text.
```

### 69 · 进化动画：成长期 Gravi Byte → 书写者 Gravi Quill
- 类型：🎬 视频（无需新画首帧图）　首帧：`assets/keyframes/byte/idle.png`　尾帧：`assets/keyframes/quill/idle.png`　保存为：`assets/video/byte/evolve_quill.mp4`

```text
Classic digital monster evolution pixel animation: the Rookie-stage dark creature from the first frame raises its arms as its cyan chest gem blazes brightly, a clean swirling aura of white and cyan pixel light and rising golden pixel stars wraps around it, turning its body into a glowing white pixel silhouette that grows taller and takes on its evolved shape, then the bright flash bursts outward into crisp pixel sparkles to reveal the exact evolved dark creature shown in the last frame, settling proudly into the last frame pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. No text.
```

### 70 · 进化动画：成长期 Gravi Byte → 均衡型 Gravi Core
- 类型：🎬 视频（无需新画首帧图）　首帧：`assets/keyframes/byte/idle.png`　尾帧：`assets/keyframes/core/idle.png`　保存为：`assets/video/byte/evolve_core.mp4`

```text
Classic digital monster evolution pixel animation: the Rookie-stage dark creature from the first frame raises its arms as its cyan chest gem blazes brightly, a clean swirling aura of white and cyan pixel light and rising golden pixel stars wraps around it, turning its body into a glowing white pixel silhouette that grows taller and takes on its evolved shape, then the bright flash bursts outward into crisp pixel sparkles to reveal the exact evolved dark creature shown in the last frame, settling proudly into the last frame pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame. No text.
```

---

## 附加 · 徽章 / UI / 特效

### 71 · Antigravity 伙伴徽章
- 类型：🖼️ 图片　保存为：`assets/emblems/antigravity.png`

```text
A tiny minimalist pixel art badge icon readable at 24px: a simple dark charcoal ring with one bright cyan gem and a tiny golden star. No logos.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single tiny minimalist pixel art icon centered, about 45% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 72 · Claude Code 伙伴徽章（后期）
- 类型：🖼️ 图片　保存为：`assets/emblems/claude-code.png`

```text
A tiny minimalist pixel art badge icon readable at 24px: a simple warm coral-orange pixel star emblem on a dark charcoal circle. No logos.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single tiny minimalist pixel art icon centered, about 45% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 73 · Codex 伙伴徽章（后期）
- 类型：🖼️ 图片　保存为：`assets/emblems/codex.png`

```text
A tiny minimalist pixel art badge icon readable at 24px: a simple dark charcoal square badge with a crisp white ">" pixel symbol. No logos.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single tiny minimalist pixel art icon centered, about 45% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 74 · 应用图标（参考图 byte.png）
- 类型：🖼️ 图片　保存为：`assets/ui/app-icon.png`

```text
Minimalist pixel art app icon of the dark creature Gravi Byte face close-up from the reference image, bright amber eyes, pointy ears, tiny fang smile, inside a clean rounded square.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single tiny minimalist pixel art icon centered, about 45% of the frame, generous empty margin on all sides.
BACKGROUND: solid deep midnight-navy #151624 inside the rounded square, plain white outside, no text.
```

### 75 · 托盘图标
- 类型：🖼️ 图片　保存为：`assets/ui/tray-icon.png`

```text
Ultra-minimal crisp 16x16 style pixel art icon of Gravi head silhouette with pointy ears and bright amber eyes, dark charcoal and gold, bold readable shape.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single tiny minimalist pixel art icon centered, about 45% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 76 · Token 经验粒子
- 类型：🖼️ 图片　保存为：`assets/ui/token-cube.png`

```text
A single tiny minimalist pixel art glowing cyan diamond spark with a crisp white center pixel.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single tiny minimalist pixel art icon centered, about 45% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 77 · 升级光环
- 类型：🖼️ 图片　保存为：`assets/ui/levelup-burst.png`

```text
A simple minimalist pixel art level-up sparkle burst: a clean ring of golden and cyan pixel stars, symmetric, no character.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single simple pixel art visual effect centered, about 65% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 78 · 进化白光剪影
- 类型：🖼️ 图片　保存为：`assets/ui/evolve-glow.png`

```text
A classic monster evolution silhouette: clean bright white-and-cyan glowing pixel silhouette of a small pointy-eared creature, simple aura, no inner details.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single simple pixel art visual effect centered, about 65% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 79 · 闪光色设定（可选，参考图 byte.png）
- 类型：🖼️ 图片　保存为：`assets/ref/byte_shiny.png`

```text
Rare shiny variant of the minimalist pixel creature Gravi Byte from the reference image, identical simple design and pose, but body in crisp snow-white and soft silver-gray with bright crimson-gold eyes and warm gold chest gem. Keep dark pixel outlines.

STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.
COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```
