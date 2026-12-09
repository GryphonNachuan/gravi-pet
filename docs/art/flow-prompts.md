# Gravi · Flow 即拿即用提示词（像素风 × 数码宝贝风格）

> 本文件由 `tools/art/build-flow-prompts.mjs` 自动生成，请勿手改；改提示词请改脚本后重新运行 `node tools/art/build-flow-prompts.mjs`。
> 设定说明见 [prompts.md](./prompts.md)。

## 使用方法

1. **按编号顺序做**，每个代码块就是一次完整输入，点右上角复制 → 粘贴到 Flow。
2. 🖼️ = 图片生成；🎬 = 视频「首尾帧生成」。
3. 比例建议：`01` 选 **16:9**；`02–04` / `26–29` / `66–74` 选 **1:1**；所有动作的 **① 首帧图** 选 **16:9**（对齐 Veo 视频比例）。
4. 「参考图」= 在 Flow 中点该图的 **添加到提示**（或输入框左边的 `+`）。
5. 每次生成多张（x4 / x2），挑**像素边缘干净、耳朵/天线/核心/色板与设定图一致**的；跑偏就重来。
6. 像素视频在 Veo 里可能会有轻微平滑感，属于正常现象——后期处理脚本抽帧后会自动缩放到真像素分辨率（如 64×64 / 96×96 最近邻缩放），立刻还原硬朗像素感。

**进度建议**：第一阶段（01–19）做完即可联调；第二、三阶段边开发边补。

---

## 第一阶段 · MVP

### 设定图

### 01 · 物种总设定（最先做）
- 类型：🖼️ 图片　参考图：无　保存为：`assets/ref/gravi_ref.png`

```text
Character sprite design reference sheet of "Gravi Byte", an original cool-cute Rookie-stage digital monster mascot (classic Digimon-inspired GBA/DS RPG style, completely original creature). Show the same character three times side by side: front view, 3/4 battle view, side view, identical in design and pixel scale. Gravi Byte is a compact hovering cyber-critter with a dark obsidian-navy body and cool steel-indigo accents, twin swept-back spiky-cute ear-fins, bold glowing amber-gold eyes with crisp white pixel shine, a confident little fang grin, two stubby clawed arms and small tucked feet floating off the ground. A zigzag curly antenna on top of its head ends in a bright glowing amber-gold pixel star. A glowing electric-cyan diamond energy core sits on its chest. A thin glowing cyan anti-gravity ring and three tiny glowing cyan pixel cubes orbit around it. Clean pixel model sheet, evenly spaced, no labels, no text.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: three pixel art sprites side by side (front view, 3/4 battle view, side view), evenly spaced, identical scale and proportions, generous margins.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 02 · 数码蛋 Egg
- 类型：🖼️ 图片　参考图：`gravi_ref.png`　保存为：`assets/ref/egg.png`

```text
A retro digital monster egg ("Digitama" style) matching the reference sprite Gravi. Crisp pixel art oval egg hovering slightly in mid-air: dark obsidian-navy shell with steel-indigo highlights, decorated with bold glowing electric-cyan geometric circuit stripes and pixel chevron patterns, subtle glowing cyan cracks across the center, a tiny amber-gold pixel antenna spark poking from the top, and one small glowing cyan pixel cube orbiting it. Classic dark-cyber monster-tamer egg aesthetic, sleek and mysterious.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 03 · 幼年期 Gravi Bit
- 类型：🖼️ 图片　参考图：`gravi_ref.png`　保存为：`assets/ref/bit.png`

```text
In-Training (Baby II) stage of the reference pixel art digital monster Gravi: a tiny compact round spiky-cute head-only digital critter with no arms or legs, hovering slightly. Features a dark obsidian-navy body, twin short swept-back dark ear-fins, oversized expressive glowing amber-gold eyes with crisp white pixel shine, a cheeky tiny fang smile, a short zigzag antenna with a small amber-gold pixel star, a tiny cyan diamond core dot on its front, and one small glowing cyan pixel cube orbiting it. Classic baby dark-cyber digital monster silhouette.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 04 · 成长期 Gravi Byte
- 类型：🖼️ 图片　参考图：`gravi_ref.png`　保存为：`assets/ref/byte.png`

```text
Rookie stage of the reference pixel art digital monster Gravi: energetic compact hovering cyber-critter matching the reference sheet, dark obsidian-navy body with cool steel-indigo highlights, twin swept-back ear-fins, confident glowing amber-gold eyes and small fang grin, two stubby clawed arms and small tucked feet levitating off the ground, zigzag antenna ending in a bright amber-gold pixel star, glowing electric-cyan diamond core on its chest, glowing cyan anti-gravity ring with three orbiting pixel data cubes. Classic Rookie digital monster RPG battle pose.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 数码蛋的动作

### 05 · 数码蛋 · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/egg.png`　保存为：`assets/keyframes/egg/idle.png`

```text
The pixel art digital monster egg from the reference image, hovering upright, calm, cyan circuit patterns glowing softly.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/egg/idle.mp4`

```text
Snappy pixel animation: the egg hovers gently up and down, the cyan pixel circuit stripes pulse softly, the orbiting pixel cube circles once around it.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 06 · 数码蛋 · 活动时晃动（wobble）

**① 首帧图** 🖼️　参考图：`assets/ref/egg.png`　保存为：`assets/keyframes/egg/wobble.png`

```text
The pixel art digital monster egg from the reference image, tilted to one side mid-wobble, cyan circuit cracks glowing brighter, crisp pixel motion lines beside it.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/egg/wobble.mp4`

```text
Snappy pixel animation: the egg rocks energetically side to side three times, cyan light flickers brightly in the circuit cracks, the orbiting pixel cube spins around it.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 07 · 数码蛋 · 孵化（hatch）

**① 首帧图** 🖼️　参考图：`assets/ref/egg.png`　保存为：`assets/keyframes/egg/hatch.png`

```text
The pixel art digital monster egg from the reference image, hovering upright, cyan cracks glowing intensely, top pixel shell pieces starting to burst apart with bright cyan pixel sparks.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：不设置　保存为：`assets/video/egg/hatch.mp4`

```text
Classic digital egg hatching pixel animation: the egg trembles, cyan cracks flare brightly, pixel shell shards pop off and dissolve into cyan data cubes, bright flash clears to reveal the tiny round spiky-cute baby monster Gravi Bit blinking curiously.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. No text.
```

### 幼年期 Gravi Bit · 基础动作

### 08 · 幼年期 Gravi Bit · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/idle.png`

```text
The In-Training pixel art digital monster Gravi Bit from the reference image (compact round spiky-cute head-body critter with no limbs, two short swept-back digital ear-fins, expressive sharp-cute eyes, tiny cheeky fang grin, short zigzag antenna with a glowing pixel star, small cyan diamond data-core on its chest, one orbiting pixel data cube), bouncy hovering idle pose, cheeky small fang smile, ear-fins perked up, eyes lively.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/bit/idle.mp4`

```text
Snappy retro RPG sprite idle animation: the monster bobs gently up and down while hovering, ear-fins twitch slightly, blinks once, the cyan chest core pulses, and the orbiting pixel cubes slowly circle around it.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 09 · 幼年期 Gravi Bit · 思考（think）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/think.png`

```text
The In-Training pixel art digital monster Gravi Bit from the reference image (compact round spiky-cute head-body critter with no limbs, two short swept-back digital ear-fins, expressive sharp-cute eyes, tiny cheeky fang grin, short zigzag antenna with a glowing pixel star, small cyan diamond data-core on its chest, one orbiting pixel data cube), thinking pose, body tilted sideways, eyes looking up intently, a crisp pixel-art cyan speech bubble with three loading dots floating above its head, antenna star glowing brighter.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/bit/think.mp4`

```text
The little monster tilts left and right thoughtfully, ear-fins wiggle, the three pixel dots in the bubble light up one by one in sequence, antenna star blinks.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 10 · 幼年期 Gravi Bit · 工作（work）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/work.png`

```text
The In-Training pixel art digital monster Gravi Bit from the reference image (compact round spiky-cute head-body critter with no limbs, two short swept-back digital ear-fins, expressive sharp-cute eyes, tiny cheeky fang grin, short zigzag antenna with a glowing pixel star, small cyan diamond data-core on its chest, one orbiting pixel data cube), energetic working pose, hovering excitedly over a small floating glowing cyan pixel keyboard, headbutting/bouncing onto the keys with determined eyes, tiny pixel sparks.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/bit/work.mp4`

```text
Snappy pixel animation: the little monster bounces rapidly up and down onto the glowing pixel keyboard, keys flash cyan with pixel sparks on each bounce, the orbiting cube spins fast.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 11 · 幼年期 Gravi Bit · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/happy.png`

```text
The In-Training pixel art digital monster Gravi Bit from the reference image (compact round spiky-cute head-body critter with no limbs, two short swept-back digital ear-fins, expressive sharp-cute eyes, tiny cheeky fang grin, short zigzag antenna with a glowing pixel star, small cyan diamond data-core on its chest, one orbiting pixel data cube), joyful RPG victory bounce, stretched upward mid-hop, happy closed arc eyes, big cheeky grin, yellow and cyan pixel sparkles bursting around it.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/bit/happy.mp4`

```text
Classic RPG victory animation: the little monster bounces high, does a joyful spin in mid-air, pixel stars pop around it, then settles back to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 12 · 幼年期 Gravi Bit · 报错（error）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/error.png`

```text
The In-Training pixel art digital monster Gravi Bit from the reference image (compact round spiky-cute head-body critter with no limbs, two short swept-back digital ear-fins, expressive sharp-cute eyes, tiny cheeky fang grin, short zigzag antenna with a glowing pixel star, small cyan diamond data-core on its chest, one orbiting pixel data cube), classic RPG hit/confused status pose, swirly pixel spiral eyes, tilted off-balance, a pixel sweat drop and a tiny gray pixel smoke puff rising from its antenna, chest core flickering dim.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/bit/error.mp4`

```text
Classic RPG dizzy status animation: the monster wobbles side to side with spinning spiral eyes, a tiny pixel smoke puff drifts up from the antenna, then it shakes itself sharply and recovers to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 13 · 幼年期 Gravi Bit · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/sleep.png`

```text
The In-Training pixel art digital monster Gravi Bit from the reference image (compact round spiky-cute head-body critter with no limbs, two short swept-back digital ear-fins, expressive sharp-cute eyes, tiny cheeky fang grin, short zigzag antenna with a glowing pixel star, small cyan diamond data-core on its chest, one orbiting pixel data cube), peaceful sleeping pose hovering low, curled slightly, eyes shut calmly, crisp cyan pixel "Z" letters floating above its head, chest core dimmed to a soft pulse.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/bit/sleep.mp4`

```text
Slow cozy pixel sleep animation: the monster gently breathes and drifts slightly up and down, pixel "Z" letters float upward and pop away one by one, chest core glows softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 成长期 Gravi Byte · 基础动作

### 14 · 成长期 Gravi Byte · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/idle.png`

```text
The Rookie-stage pixel art digital monster Gravi Byte from the reference image (compact energetic hovering cyber-critter with stubby clawed hands and small tucked feet, twin swept-back ear-fins, bold expressive eyes and confident grin, curly zigzag antenna with a bright pixel yellow star, glowing electric-cyan diamond core on its chest, floating cyan anti-gravity ring and three orbiting pixel data cubes), alert RPG battle-ready hovering idle pose, confident slight grin, eyes sharp and lively, glowing cyan core steady.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/byte/idle.mp4`

```text
Snappy retro RPG sprite idle animation: the monster bobs gently up and down while hovering, ear-fins twitch slightly, blinks once, the cyan chest core pulses, and the orbiting pixel cubes slowly circle around it.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 15 · 成长期 Gravi Byte · 思考（think）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/think.png`

```text
The Rookie-stage pixel art digital monster Gravi Byte from the reference image (compact energetic hovering cyber-critter with stubby clawed hands and small tucked feet, twin swept-back ear-fins, bold expressive eyes and confident grin, curly zigzag antenna with a bright pixel yellow star, glowing electric-cyan diamond core on its chest, floating cyan anti-gravity ring and three orbiting pixel data cubes), thinking pose, one clawed hand on its chin, eyes looking upward in concentration, a crisp pixel-art cyan speech bubble with three loading dots floating above its head, antenna star glowing brighter.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/byte/think.mp4`

```text
The monster taps its chin thoughtfully (or tilts side to side), eyes glance left and right, the three pixel dots in the bubble light up one by one in sequence, antenna star blinks.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 16 · 成长期 Gravi Byte · 工作（work）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/work.png`

```text
The Rookie-stage pixel art digital monster Gravi Byte from the reference image (compact energetic hovering cyber-critter with stubby clawed hands and small tucked feet, twin swept-back ear-fins, bold expressive eyes and confident grin, curly zigzag antenna with a bright pixel yellow star, glowing electric-cyan diamond core on its chest, floating cyan anti-gravity ring and three orbiting pixel data cubes), energetic coding/battle-action pose, leaning forward with intense focused eyes, both hands rapidly typing on a floating glowing cyan pixel holographic terminal keyboard in front of it, small pixel sparks flying.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/byte/work.mp4`

```text
Snappy pixel animation: the monster rapidly taps the glowing holographic pixel keyboard, cyan pixel sparks and tiny binary bits pop upward from the keys, orbiting cubes spin fast, ear-fins vibrate with energy.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 17 · 成长期 Gravi Byte · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/happy.png`

```text
The Rookie-stage pixel art digital monster Gravi Byte from the reference image (compact energetic hovering cyber-critter with stubby clawed hands and small tucked feet, twin swept-back ear-fins, bold expressive eyes and confident grin, curly zigzag antenna with a bright pixel yellow star, glowing electric-cyan diamond core on its chest, floating cyan anti-gravity ring and three orbiting pixel data cubes), classic RPG victory pose, both arms thrust upward in triumph, eyes closed in happy arcs, big cheerful grin, crisp yellow and cyan pixel sparkles bursting around it.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/byte/happy.mp4`

```text
Classic RPG victory animation: the monster hops up energetically, pumps both arms (or spins happily in mid-air), pixel stars and sparkles pop around it, then lands back smoothly to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 18 · 成长期 Gravi Byte · 报错（error）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/error.png`

```text
The Rookie-stage pixel art digital monster Gravi Byte from the reference image (compact energetic hovering cyber-critter with stubby clawed hands and small tucked feet, twin swept-back ear-fins, bold expressive eyes and confident grin, curly zigzag antenna with a bright pixel yellow star, glowing electric-cyan diamond core on its chest, floating cyan anti-gravity ring and three orbiting pixel data cubes), classic RPG hit/confused status pose, swirly pixel spiral eyes, tilted off-balance, a pixel sweat drop and a tiny gray pixel smoke puff rising from its antenna, chest core flickering dim.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/byte/error.mp4`

```text
Classic RPG dizzy status animation: the monster wobbles side to side with spinning spiral eyes, a tiny pixel smoke puff drifts up from the antenna, then it shakes itself sharply and recovers to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 19 · 成长期 Gravi Byte · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/sleep.png`

```text
The Rookie-stage pixel art digital monster Gravi Byte from the reference image (compact energetic hovering cyber-critter with stubby clawed hands and small tucked feet, twin swept-back ear-fins, bold expressive eyes and confident grin, curly zigzag antenna with a bright pixel yellow star, glowing electric-cyan diamond core on its chest, floating cyan anti-gravity ring and three orbiting pixel data cubes), peaceful sleeping pose hovering low, curled slightly, eyes shut calmly, crisp cyan pixel "Z" letters floating above its head, chest core dimmed to a soft pulse.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/byte/sleep.mp4`

```text
Slow cozy pixel sleep animation: the monster gently breathes and drifts slightly up and down, pixel "Z" letters float upward and pop away one by one, chest core glows softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

---

## 第二阶段 · 补全幼年期 / 成长期动作

### 幼年期 Gravi Bit · 扩展动作

### 20 · 幼年期 Gravi Bit · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/drag.png`

```text
The In-Training pixel art digital monster Gravi Bit from the reference image (compact round spiky-cute head-body critter with no limbs, two short swept-back digital ear-fins, expressive sharp-cute eyes, tiny cheeky fang grin, short zigzag antenna with a glowing pixel star, small cyan diamond data-core on its chest, one orbiting pixel data cube), dangling surprised pose as if lifted by the top of its head, body stretched slightly, ear-fins drooping, wide startled pixel eyes and small "o" mouth.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/bit/drag.mp4`

```text
The little monster dangles and swings gently left and right, ear-fins wiggling, blinking in surprise.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 21 · 幼年期 Gravi Bit · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/alert.png`

```text
The In-Training pixel art digital monster Gravi Bit from the reference image (compact round spiky-cute head-body critter with no limbs, two short swept-back digital ear-fins, expressive sharp-cute eyes, tiny cheeky fang grin, short zigzag antenna with a glowing pixel star, small cyan diamond data-core on its chest, one orbiting pixel data cube), urgent RPG alert pose, bouncing tall with ear-fins straight up, wide eager eyes, a bold yellow pixel exclamation mark "!" above its head, antenna star blazing.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/bit/alert.mp4`

```text
The little monster hops eagerly in place, ear-fins flapping, the yellow pixel exclamation mark pulses bigger and smaller, antenna star flashes.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 22 · 幼年期 Gravi Bit · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/levelup.png`

```text
The In-Training pixel art digital monster Gravi Bit from the reference image (compact round spiky-cute head-body critter with no limbs, two short swept-back digital ear-fins, expressive sharp-cute eyes, tiny cheeky fang grin, short zigzag antenna with a glowing pixel star, small cyan diamond data-core on its chest, one orbiting pixel data cube), epic RPG level-up power surge pose, puffed up proudly, eyes shining with bright pixel star highlights, blazing cyan energy aura and rising pixel data cubes spiraling upward.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/bit/levelup.mp4`

```text
Epic RPG level-up animation: the cyan chest core flares brightly, pixel energy rings expand outward and cyan pixel cubes spiral upward around the monster, it strikes a proud heroic pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 成长期 Gravi Byte · 扩展动作

### 23 · 成长期 Gravi Byte · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/drag.png`

```text
The Rookie-stage pixel art digital monster Gravi Byte from the reference image (compact energetic hovering cyber-critter with stubby clawed hands and small tucked feet, twin swept-back ear-fins, bold expressive eyes and confident grin, curly zigzag antenna with a bright pixel yellow star, glowing electric-cyan diamond core on its chest, floating cyan anti-gravity ring and three orbiting pixel data cubes), dangling surprised pose as if lifted by its scruff/top of head, limbs kicking slightly, wide startled pixel eyes and small "o" mouth.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/byte/drag.mp4`

```text
The monster dangles and swings slightly left and right while kicking its little limbs (or wiggling its ear-fins), blinking in surprise.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 24 · 成长期 Gravi Byte · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/alert.png`

```text
The Rookie-stage pixel art digital monster Gravi Byte from the reference image (compact energetic hovering cyber-critter with stubby clawed hands and small tucked feet, twin swept-back ear-fins, bold expressive eyes and confident grin, curly zigzag antenna with a bright pixel yellow star, glowing electric-cyan diamond core on its chest, floating cyan anti-gravity ring and three orbiting pixel data cubes), urgent RPG alert pose, one arm raised waving briskly, wide eager eyes, a bold yellow pixel exclamation mark "!" flashing above its head, antenna star blazing.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/byte/alert.mp4`

```text
The monster waves eagerly and hops in place, the yellow pixel exclamation mark pulses bigger and smaller, antenna star flashes brightly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 25 · 成长期 Gravi Byte · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/levelup.png`

```text
The Rookie-stage pixel art digital monster Gravi Byte from the reference image (compact energetic hovering cyber-critter with stubby clawed hands and small tucked feet, twin swept-back ear-fins, bold expressive eyes and confident grin, curly zigzag antenna with a bright pixel yellow star, glowing electric-cyan diamond core on its chest, floating cyan anti-gravity ring and three orbiting pixel data cubes), epic RPG level-up power surge pose, chest puffed out, arms raised wide, eyes shining with bright pixel star highlights, blazing cyan energy aura and rising pixel data cubes spiraling upward.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/byte/levelup.mp4`

```text
Epic RPG level-up animation: the cyan chest core flares brightly, pixel energy rings expand outward and cyan pixel cubes spiral upward around the monster, it strikes a proud heroic pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

---

## 第三阶段 · 完全体进化分支

> 先把 4 个完全体的设定图（26–29）都做出来，确认像素风格与进化气势统一后再做动作。

### 26 · 工程师 Gravi Kernel
- 类型：🖼️ 图片　参考图：`gravi_ref.png` + `byte.png`　保存为：`assets/ref/kernel.png`

```text
Champion/Ultimate Engineer evolution of the reference pixel art digital monster Gravi: sleek taller armored cyber-monster with dark charcoal-obsidian and midnight-indigo data-armor plates, a cool translucent visor over its eyes displaying glowing amber-gold pixel code lines, sleek dark cybernetic clawed gauntlets, a blazing cyan hexagonal core on its chest, a flowing holographic cyan data-stream cape, and five orbiting pixel cubes mixed with tiny glowing cyan curly-brace runes { }. Cool heroic dark cyber-monster silhouette.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 27 · 探险家 Gravi Voyager
- 类型：🖼️ 图片　参考图：`gravi_ref.png` + `byte.png`　保存为：`assets/ref/voyager.png`

```text
Champion/Ultimate Explorer evolution of the reference pixel art digital monster Gravi: agile heroic winged cyber-monster, dark obsidian-navy body with steel-indigo trim, aviator goggles resting on its forehead, a bold flowing crimson-red pixel scarf, twin glowing electric-cyan anti-gravity energy wing thrusters on its back, antenna star framed by a pixel compass ring, glowing cyan chest core, holding a small pixel dark-steel and cyan scanner scope, five orbiting pixel cubes. Adventurous dark-cyber RPG hero silhouette.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 28 · 书写者 Gravi Quill
- 类型：🖼️ 图片　参考图：`gravi_ref.png` + `byte.png`　保存为：`assets/ref/quill.png`

```text
Champion/Ultimate Sage evolution of the reference pixel art digital monster Gravi: mystic dark digital wizard-monster wearing a floating abyssal-black and midnight-indigo pixel mantle with amber-gold trim, small glowing golden pixel glasses, antenna curled like a glowing feather quill with an amber-gold star tip, bright cyan diamond core on its chest, holding a glowing cyan quill-staff, with an open floating dark-bound pixel grimoire and glowing data scrolls orbiting alongside cyan pixel cubes. Wise dark-cyber RPG mage-monster silhouette.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 29 · 均衡型 Gravi Core
- 类型：🖼️ 图片　参考图：`gravi_ref.png` + `byte.png`　保存为：`assets/ref/core.png`

```text
Champion/Ultimate Balanced Celestial evolution of the reference pixel art digital monster Gravi: heroic radiant hovering dark cyber-paladin monster, sleek obsidian-navy and midnight-indigo armor body with crisp amber-gold trim, a blazing electric-cyan crystal core on its chest emitting crisp pixel light rays, twin crossing glowing pixel orbit rings like an atom with six orbiting cyan cubes, crystalline cyan energy wings, and a bright amber-gold star crest on its head. Noble iconic digital monster evolution silhouette.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 完全体·工程师 Gravi Kernel · 动作

### 30 · 完全体·工程师 Gravi Kernel · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/idle.png`

```text
The Champion/Ultimate engineer pixel art digital monster Gravi Kernel from the reference image (sleek armored cyber-monster, glowing amber-code pixel visor over eyes, cybernetic gauntlets, glowing cyan hexagonal chest core, floating pixel cape of data streams, orbiting pixel cubes and curly-brace runes { }), alert RPG battle-ready hovering idle pose, confident slight grin, eyes sharp and lively, glowing cyan core steady.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/idle.mp4`

```text
Snappy retro RPG sprite idle animation: the monster bobs gently up and down while hovering, ear-fins twitch slightly, blinks once, the cyan chest core pulses, and the orbiting pixel cubes slowly circle around it.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 31 · 完全体·工程师 Gravi Kernel · 思考（think）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/think.png`

```text
The Champion/Ultimate engineer pixel art digital monster Gravi Kernel from the reference image (sleek armored cyber-monster, glowing amber-code pixel visor over eyes, cybernetic gauntlets, glowing cyan hexagonal chest core, floating pixel cape of data streams, orbiting pixel cubes and curly-brace runes { }), thinking pose, one clawed hand on its chin, eyes looking upward in concentration, a crisp pixel-art cyan speech bubble with three loading dots floating above its head, antenna star glowing brighter.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/think.mp4`

```text
The monster taps its chin thoughtfully (or tilts side to side), eyes glance left and right, the three pixel dots in the bubble light up one by one in sequence, antenna star blinks.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 32 · 完全体·工程师 Gravi Kernel · 工作（work）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/work.png`

```text
The Champion/Ultimate engineer pixel art digital monster Gravi Kernel from the reference image (sleek armored cyber-monster, glowing amber-code pixel visor over eyes, cybernetic gauntlets, glowing cyan hexagonal chest core, floating pixel cape of data streams, orbiting pixel cubes and curly-brace runes { }), energetic coding/battle-action pose, leaning forward with intense focused eyes, both hands rapidly typing on a floating glowing cyan pixel holographic terminal keyboard in front of it, small pixel sparks flying.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/work.mp4`

```text
Snappy pixel animation: the monster rapidly taps the glowing holographic pixel keyboard, cyan pixel sparks and tiny binary bits pop upward from the keys, orbiting cubes spin fast, ear-fins vibrate with energy.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 33 · 完全体·工程师 Gravi Kernel · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/happy.png`

```text
The Champion/Ultimate engineer pixel art digital monster Gravi Kernel from the reference image (sleek armored cyber-monster, glowing amber-code pixel visor over eyes, cybernetic gauntlets, glowing cyan hexagonal chest core, floating pixel cape of data streams, orbiting pixel cubes and curly-brace runes { }), classic RPG victory pose, both arms thrust upward in triumph, eyes closed in happy arcs, big cheerful grin, crisp yellow and cyan pixel sparkles bursting around it.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/kernel/happy.mp4`

```text
Classic RPG victory animation: the monster hops up energetically, pumps both arms (or spins happily in mid-air), pixel stars and sparkles pop around it, then lands back smoothly to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 34 · 完全体·工程师 Gravi Kernel · 报错（error）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/error.png`

```text
The Champion/Ultimate engineer pixel art digital monster Gravi Kernel from the reference image (sleek armored cyber-monster, glowing amber-code pixel visor over eyes, cybernetic gauntlets, glowing cyan hexagonal chest core, floating pixel cape of data streams, orbiting pixel cubes and curly-brace runes { }), classic RPG hit/confused status pose, swirly pixel spiral eyes, tilted off-balance, a pixel sweat drop and a tiny gray pixel smoke puff rising from its antenna, chest core flickering dim.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/kernel/error.mp4`

```text
Classic RPG dizzy status animation: the monster wobbles side to side with spinning spiral eyes, a tiny pixel smoke puff drifts up from the antenna, then it shakes itself sharply and recovers to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 35 · 完全体·工程师 Gravi Kernel · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/sleep.png`

```text
The Champion/Ultimate engineer pixel art digital monster Gravi Kernel from the reference image (sleek armored cyber-monster, glowing amber-code pixel visor over eyes, cybernetic gauntlets, glowing cyan hexagonal chest core, floating pixel cape of data streams, orbiting pixel cubes and curly-brace runes { }), peaceful sleeping pose hovering low, curled slightly, eyes shut calmly, crisp cyan pixel "Z" letters floating above its head, chest core dimmed to a soft pulse.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/sleep.mp4`

```text
Slow cozy pixel sleep animation: the monster gently breathes and drifts slightly up and down, pixel "Z" letters float upward and pop away one by one, chest core glows softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 36 · 完全体·工程师 Gravi Kernel · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/drag.png`

```text
The Champion/Ultimate engineer pixel art digital monster Gravi Kernel from the reference image (sleek armored cyber-monster, glowing amber-code pixel visor over eyes, cybernetic gauntlets, glowing cyan hexagonal chest core, floating pixel cape of data streams, orbiting pixel cubes and curly-brace runes { }), dangling surprised pose as if lifted by its scruff/top of head, limbs kicking slightly, wide startled pixel eyes and small "o" mouth.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/drag.mp4`

```text
The monster dangles and swings slightly left and right while kicking its little limbs (or wiggling its ear-fins), blinking in surprise.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 37 · 完全体·工程师 Gravi Kernel · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/alert.png`

```text
The Champion/Ultimate engineer pixel art digital monster Gravi Kernel from the reference image (sleek armored cyber-monster, glowing amber-code pixel visor over eyes, cybernetic gauntlets, glowing cyan hexagonal chest core, floating pixel cape of data streams, orbiting pixel cubes and curly-brace runes { }), urgent RPG alert pose, one arm raised waving briskly, wide eager eyes, a bold yellow pixel exclamation mark "!" flashing above its head, antenna star blazing.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/alert.mp4`

```text
The monster waves eagerly and hops in place, the yellow pixel exclamation mark pulses bigger and smaller, antenna star flashes brightly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 38 · 完全体·工程师 Gravi Kernel · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/levelup.png`

```text
The Champion/Ultimate engineer pixel art digital monster Gravi Kernel from the reference image (sleek armored cyber-monster, glowing amber-code pixel visor over eyes, cybernetic gauntlets, glowing cyan hexagonal chest core, floating pixel cape of data streams, orbiting pixel cubes and curly-brace runes { }), epic RPG level-up power surge pose, chest puffed out, arms raised wide, eyes shining with bright pixel star highlights, blazing cyan energy aura and rising pixel data cubes spiraling upward.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/kernel/levelup.mp4`

```text
Epic RPG level-up animation: the cyan chest core flares brightly, pixel energy rings expand outward and cyan pixel cubes spiral upward around the monster, it strikes a proud heroic pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 完全体·探险家 Gravi Voyager · 动作

### 39 · 完全体·探险家 Gravi Voyager · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/idle.png`

```text
The Champion/Ultimate explorer pixel art digital monster Gravi Voyager from the reference image (agile winged cyber-monster, pilot goggles on forehead, flowing vibrant red pixel scarf, twin glowing cyan anti-gravity wing thrusters, compass-star antenna, holding a pixel brass-cyan scanner scope), alert RPG battle-ready hovering idle pose, confident slight grin, eyes sharp and lively, glowing cyan core steady.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/idle.mp4`

```text
Snappy retro RPG sprite idle animation: the monster bobs gently up and down while hovering, ear-fins twitch slightly, blinks once, the cyan chest core pulses, and the orbiting pixel cubes slowly circle around it.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 40 · 完全体·探险家 Gravi Voyager · 思考（think）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/think.png`

```text
The Champion/Ultimate explorer pixel art digital monster Gravi Voyager from the reference image (agile winged cyber-monster, pilot goggles on forehead, flowing vibrant red pixel scarf, twin glowing cyan anti-gravity wing thrusters, compass-star antenna, holding a pixel brass-cyan scanner scope), thinking pose, one clawed hand on its chin, eyes looking upward in concentration, a crisp pixel-art cyan speech bubble with three loading dots floating above its head, antenna star glowing brighter.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/think.mp4`

```text
The monster taps its chin thoughtfully (or tilts side to side), eyes glance left and right, the three pixel dots in the bubble light up one by one in sequence, antenna star blinks.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 41 · 完全体·探险家 Gravi Voyager · 工作（work）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/work.png`

```text
The Champion/Ultimate explorer pixel art digital monster Gravi Voyager from the reference image (agile winged cyber-monster, pilot goggles on forehead, flowing vibrant red pixel scarf, twin glowing cyan anti-gravity wing thrusters, compass-star antenna, holding a pixel brass-cyan scanner scope), agile scouting pose, peering through its glowing cyan scanner scope at a floating holographic pixel map/browser window, red pixel scarf billowing, excited expression.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/work.mp4`

```text
The monster scans through its scope, then taps the floating holographic pixel window which scrolls with glowing lines, red pixel scarf flutters briskly, wing thrusters flicker.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 42 · 完全体·探险家 Gravi Voyager · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/happy.png`

```text
The Champion/Ultimate explorer pixel art digital monster Gravi Voyager from the reference image (agile winged cyber-monster, pilot goggles on forehead, flowing vibrant red pixel scarf, twin glowing cyan anti-gravity wing thrusters, compass-star antenna, holding a pixel brass-cyan scanner scope), classic RPG victory pose, both arms thrust upward in triumph, eyes closed in happy arcs, big cheerful grin, crisp yellow and cyan pixel sparkles bursting around it.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/voyager/happy.mp4`

```text
Classic RPG victory animation: the monster hops up energetically, pumps both arms (or spins happily in mid-air), pixel stars and sparkles pop around it, then lands back smoothly to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 43 · 完全体·探险家 Gravi Voyager · 报错（error）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/error.png`

```text
The Champion/Ultimate explorer pixel art digital monster Gravi Voyager from the reference image (agile winged cyber-monster, pilot goggles on forehead, flowing vibrant red pixel scarf, twin glowing cyan anti-gravity wing thrusters, compass-star antenna, holding a pixel brass-cyan scanner scope), classic RPG hit/confused status pose, swirly pixel spiral eyes, tilted off-balance, a pixel sweat drop and a tiny gray pixel smoke puff rising from its antenna, chest core flickering dim.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/voyager/error.mp4`

```text
Classic RPG dizzy status animation: the monster wobbles side to side with spinning spiral eyes, a tiny pixel smoke puff drifts up from the antenna, then it shakes itself sharply and recovers to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 44 · 完全体·探险家 Gravi Voyager · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/sleep.png`

```text
The Champion/Ultimate explorer pixel art digital monster Gravi Voyager from the reference image (agile winged cyber-monster, pilot goggles on forehead, flowing vibrant red pixel scarf, twin glowing cyan anti-gravity wing thrusters, compass-star antenna, holding a pixel brass-cyan scanner scope), peaceful sleeping pose hovering low, curled slightly, eyes shut calmly, crisp cyan pixel "Z" letters floating above its head, chest core dimmed to a soft pulse.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/sleep.mp4`

```text
Slow cozy pixel sleep animation: the monster gently breathes and drifts slightly up and down, pixel "Z" letters float upward and pop away one by one, chest core glows softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 45 · 完全体·探险家 Gravi Voyager · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/drag.png`

```text
The Champion/Ultimate explorer pixel art digital monster Gravi Voyager from the reference image (agile winged cyber-monster, pilot goggles on forehead, flowing vibrant red pixel scarf, twin glowing cyan anti-gravity wing thrusters, compass-star antenna, holding a pixel brass-cyan scanner scope), dangling surprised pose as if lifted by its scruff/top of head, limbs kicking slightly, wide startled pixel eyes and small "o" mouth.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/drag.mp4`

```text
The monster dangles and swings slightly left and right while kicking its little limbs (or wiggling its ear-fins), blinking in surprise.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 46 · 完全体·探险家 Gravi Voyager · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/alert.png`

```text
The Champion/Ultimate explorer pixel art digital monster Gravi Voyager from the reference image (agile winged cyber-monster, pilot goggles on forehead, flowing vibrant red pixel scarf, twin glowing cyan anti-gravity wing thrusters, compass-star antenna, holding a pixel brass-cyan scanner scope), urgent RPG alert pose, one arm raised waving briskly, wide eager eyes, a bold yellow pixel exclamation mark "!" flashing above its head, antenna star blazing.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/alert.mp4`

```text
The monster waves eagerly and hops in place, the yellow pixel exclamation mark pulses bigger and smaller, antenna star flashes brightly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 47 · 完全体·探险家 Gravi Voyager · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/levelup.png`

```text
The Champion/Ultimate explorer pixel art digital monster Gravi Voyager from the reference image (agile winged cyber-monster, pilot goggles on forehead, flowing vibrant red pixel scarf, twin glowing cyan anti-gravity wing thrusters, compass-star antenna, holding a pixel brass-cyan scanner scope), epic RPG level-up power surge pose, chest puffed out, arms raised wide, eyes shining with bright pixel star highlights, blazing cyan energy aura and rising pixel data cubes spiraling upward.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/voyager/levelup.mp4`

```text
Epic RPG level-up animation: the cyan chest core flares brightly, pixel energy rings expand outward and cyan pixel cubes spiral upward around the monster, it strikes a proud heroic pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 完全体·书写者 Gravi Quill · 动作

### 48 · 完全体·书写者 Gravi Quill · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/idle.png`

```text
The Champion/Ultimate sage pixel art digital monster Gravi Quill from the reference image (mystic digital wizard-monster, dark indigo pixel mantle with gold trim, small glowing round glasses, quill-shaped star antenna, floating pixel grimoire and orbiting glowing data scrolls), alert RPG battle-ready hovering idle pose, confident slight grin, eyes sharp and lively, glowing cyan core steady.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/idle.mp4`

```text
Snappy retro RPG sprite idle animation: the monster bobs gently up and down while hovering, ear-fins twitch slightly, blinks once, the cyan chest core pulses, and the orbiting pixel cubes slowly circle around it.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 49 · 完全体·书写者 Gravi Quill · 思考（think）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/think.png`

```text
The Champion/Ultimate sage pixel art digital monster Gravi Quill from the reference image (mystic digital wizard-monster, dark indigo pixel mantle with gold trim, small glowing round glasses, quill-shaped star antenna, floating pixel grimoire and orbiting glowing data scrolls), thinking pose, one clawed hand on its chin, eyes looking upward in concentration, a crisp pixel-art cyan speech bubble with three loading dots floating above its head, antenna star glowing brighter.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/think.mp4`

```text
The monster taps its chin thoughtfully (or tilts side to side), eyes glance left and right, the three pixel dots in the bubble light up one by one in sequence, antenna star blinks.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 50 · 完全体·书写者 Gravi Quill · 工作（work）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/work.png`

```text
The Champion/Ultimate sage pixel art digital monster Gravi Quill from the reference image (mystic digital wizard-monster, dark indigo pixel mantle with gold trim, small glowing round glasses, quill-shaped star antenna, floating pixel grimoire and orbiting glowing data scrolls), mystic scribing pose, floating beside an open pixel grimoire, writing rapidly in mid-air with a glowing cyan quill-staff as pixel runes appear on floating data scrolls.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/work.mp4`

```text
The monster waves its glowing quill-staff in snappy strokes, cyan pixel runes light up line by line on the floating scrolls, mantle hems flutter softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 51 · 完全体·书写者 Gravi Quill · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/happy.png`

```text
The Champion/Ultimate sage pixel art digital monster Gravi Quill from the reference image (mystic digital wizard-monster, dark indigo pixel mantle with gold trim, small glowing round glasses, quill-shaped star antenna, floating pixel grimoire and orbiting glowing data scrolls), classic RPG victory pose, both arms thrust upward in triumph, eyes closed in happy arcs, big cheerful grin, crisp yellow and cyan pixel sparkles bursting around it.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/quill/happy.mp4`

```text
Classic RPG victory animation: the monster hops up energetically, pumps both arms (or spins happily in mid-air), pixel stars and sparkles pop around it, then lands back smoothly to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 52 · 完全体·书写者 Gravi Quill · 报错（error）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/error.png`

```text
The Champion/Ultimate sage pixel art digital monster Gravi Quill from the reference image (mystic digital wizard-monster, dark indigo pixel mantle with gold trim, small glowing round glasses, quill-shaped star antenna, floating pixel grimoire and orbiting glowing data scrolls), classic RPG hit/confused status pose, swirly pixel spiral eyes, tilted off-balance, a pixel sweat drop and a tiny gray pixel smoke puff rising from its antenna, chest core flickering dim.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/quill/error.mp4`

```text
Classic RPG dizzy status animation: the monster wobbles side to side with spinning spiral eyes, a tiny pixel smoke puff drifts up from the antenna, then it shakes itself sharply and recovers to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 53 · 完全体·书写者 Gravi Quill · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/sleep.png`

```text
The Champion/Ultimate sage pixel art digital monster Gravi Quill from the reference image (mystic digital wizard-monster, dark indigo pixel mantle with gold trim, small glowing round glasses, quill-shaped star antenna, floating pixel grimoire and orbiting glowing data scrolls), peaceful sleeping pose hovering low, curled slightly, eyes shut calmly, crisp cyan pixel "Z" letters floating above its head, chest core dimmed to a soft pulse.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/sleep.mp4`

```text
Slow cozy pixel sleep animation: the monster gently breathes and drifts slightly up and down, pixel "Z" letters float upward and pop away one by one, chest core glows softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 54 · 完全体·书写者 Gravi Quill · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/drag.png`

```text
The Champion/Ultimate sage pixel art digital monster Gravi Quill from the reference image (mystic digital wizard-monster, dark indigo pixel mantle with gold trim, small glowing round glasses, quill-shaped star antenna, floating pixel grimoire and orbiting glowing data scrolls), dangling surprised pose as if lifted by its scruff/top of head, limbs kicking slightly, wide startled pixel eyes and small "o" mouth.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/drag.mp4`

```text
The monster dangles and swings slightly left and right while kicking its little limbs (or wiggling its ear-fins), blinking in surprise.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 55 · 完全体·书写者 Gravi Quill · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/alert.png`

```text
The Champion/Ultimate sage pixel art digital monster Gravi Quill from the reference image (mystic digital wizard-monster, dark indigo pixel mantle with gold trim, small glowing round glasses, quill-shaped star antenna, floating pixel grimoire and orbiting glowing data scrolls), urgent RPG alert pose, one arm raised waving briskly, wide eager eyes, a bold yellow pixel exclamation mark "!" flashing above its head, antenna star blazing.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/alert.mp4`

```text
The monster waves eagerly and hops in place, the yellow pixel exclamation mark pulses bigger and smaller, antenna star flashes brightly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 56 · 完全体·书写者 Gravi Quill · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/levelup.png`

```text
The Champion/Ultimate sage pixel art digital monster Gravi Quill from the reference image (mystic digital wizard-monster, dark indigo pixel mantle with gold trim, small glowing round glasses, quill-shaped star antenna, floating pixel grimoire and orbiting glowing data scrolls), epic RPG level-up power surge pose, chest puffed out, arms raised wide, eyes shining with bright pixel star highlights, blazing cyan energy aura and rising pixel data cubes spiraling upward.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/quill/levelup.mp4`

```text
Epic RPG level-up animation: the cyan chest core flares brightly, pixel energy rings expand outward and cyan pixel cubes spiral upward around the monster, it strikes a proud heroic pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 完全体·均衡型 Gravi Core · 动作

### 57 · 完全体·均衡型 Gravi Core · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/idle.png`

```text
The Champion/Ultimate celestial-paladin pixel art digital monster Gravi Core from the reference image (heroic radiant hovering cyber-monster, blazing cyan crystal core on chest, twin crossing pixel orbit rings with six glowing data cubes, crystalline energy wings, bright star crest on head), alert RPG battle-ready hovering idle pose, confident slight grin, eyes sharp and lively, glowing cyan core steady.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/idle.mp4`

```text
Snappy retro RPG sprite idle animation: the monster bobs gently up and down while hovering, ear-fins twitch slightly, blinks once, the cyan chest core pulses, and the orbiting pixel cubes slowly circle around it.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 58 · 完全体·均衡型 Gravi Core · 思考（think）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/think.png`

```text
The Champion/Ultimate celestial-paladin pixel art digital monster Gravi Core from the reference image (heroic radiant hovering cyber-monster, blazing cyan crystal core on chest, twin crossing pixel orbit rings with six glowing data cubes, crystalline energy wings, bright star crest on head), thinking pose, one clawed hand on its chin, eyes looking upward in concentration, a crisp pixel-art cyan speech bubble with three loading dots floating above its head, antenna star glowing brighter.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/think.mp4`

```text
The monster taps its chin thoughtfully (or tilts side to side), eyes glance left and right, the three pixel dots in the bubble light up one by one in sequence, antenna star blinks.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 59 · 完全体·均衡型 Gravi Core · 工作（work）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/work.png`

```text
The Champion/Ultimate celestial-paladin pixel art digital monster Gravi Core from the reference image (heroic radiant hovering cyber-monster, blazing cyan crystal core on chest, twin crossing pixel orbit rings with six glowing data cubes, crystalline energy wings, bright star crest on head), energetic coding/battle-action pose, leaning forward with intense focused eyes, both hands rapidly typing on a floating glowing cyan pixel holographic terminal keyboard in front of it, small pixel sparks flying.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/work.mp4`

```text
Snappy pixel animation: the monster rapidly taps the glowing holographic pixel keyboard, cyan pixel sparks and tiny binary bits pop upward from the keys, orbiting cubes spin fast, ear-fins vibrate with energy.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 60 · 完全体·均衡型 Gravi Core · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/happy.png`

```text
The Champion/Ultimate celestial-paladin pixel art digital monster Gravi Core from the reference image (heroic radiant hovering cyber-monster, blazing cyan crystal core on chest, twin crossing pixel orbit rings with six glowing data cubes, crystalline energy wings, bright star crest on head), classic RPG victory pose, both arms thrust upward in triumph, eyes closed in happy arcs, big cheerful grin, crisp yellow and cyan pixel sparkles bursting around it.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/core/happy.mp4`

```text
Classic RPG victory animation: the monster hops up energetically, pumps both arms (or spins happily in mid-air), pixel stars and sparkles pop around it, then lands back smoothly to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 61 · 完全体·均衡型 Gravi Core · 报错（error）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/error.png`

```text
The Champion/Ultimate celestial-paladin pixel art digital monster Gravi Core from the reference image (heroic radiant hovering cyber-monster, blazing cyan crystal core on chest, twin crossing pixel orbit rings with six glowing data cubes, crystalline energy wings, bright star crest on head), classic RPG hit/confused status pose, swirly pixel spiral eyes, tilted off-balance, a pixel sweat drop and a tiny gray pixel smoke puff rising from its antenna, chest core flickering dim.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/core/error.mp4`

```text
Classic RPG dizzy status animation: the monster wobbles side to side with spinning spiral eyes, a tiny pixel smoke puff drifts up from the antenna, then it shakes itself sharply and recovers to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 62 · 完全体·均衡型 Gravi Core · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/sleep.png`

```text
The Champion/Ultimate celestial-paladin pixel art digital monster Gravi Core from the reference image (heroic radiant hovering cyber-monster, blazing cyan crystal core on chest, twin crossing pixel orbit rings with six glowing data cubes, crystalline energy wings, bright star crest on head), peaceful sleeping pose hovering low, curled slightly, eyes shut calmly, crisp cyan pixel "Z" letters floating above its head, chest core dimmed to a soft pulse.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/sleep.mp4`

```text
Slow cozy pixel sleep animation: the monster gently breathes and drifts slightly up and down, pixel "Z" letters float upward and pop away one by one, chest core glows softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 63 · 完全体·均衡型 Gravi Core · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/drag.png`

```text
The Champion/Ultimate celestial-paladin pixel art digital monster Gravi Core from the reference image (heroic radiant hovering cyber-monster, blazing cyan crystal core on chest, twin crossing pixel orbit rings with six glowing data cubes, crystalline energy wings, bright star crest on head), dangling surprised pose as if lifted by its scruff/top of head, limbs kicking slightly, wide startled pixel eyes and small "o" mouth.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/drag.mp4`

```text
The monster dangles and swings slightly left and right while kicking its little limbs (or wiggling its ear-fins), blinking in surprise.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 64 · 完全体·均衡型 Gravi Core · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/alert.png`

```text
The Champion/Ultimate celestial-paladin pixel art digital monster Gravi Core from the reference image (heroic radiant hovering cyber-monster, blazing cyan crystal core on chest, twin crossing pixel orbit rings with six glowing data cubes, crystalline energy wings, bright star crest on head), urgent RPG alert pose, one arm raised waving briskly, wide eager eyes, a bold yellow pixel exclamation mark "!" flashing above its head, antenna star blazing.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/alert.mp4`

```text
The monster waves eagerly and hops in place, the yellow pixel exclamation mark pulses bigger and smaller, antenna star flashes brightly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

### 65 · 完全体·均衡型 Gravi Core · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/levelup.png`

```text
The Champion/Ultimate celestial-paladin pixel art digital monster Gravi Core from the reference image (heroic radiant hovering cyber-monster, blazing cyan crystal core on chest, twin crossing pixel orbit rings with six glowing data cubes, crystalline energy wings, bright star crest on head), epic RPG level-up power surge pose, chest puffed out, arms raised wide, eyes shining with bright pixel star highlights, blazing cyan energy aura and rising pixel data cubes spiraling upward.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/core/levelup.mp4`

```text
Epic RPG level-up animation: the cyan chest core flares brightly, pixel energy rings expand outward and cyan pixel cubes spiral upward around the monster, it strikes a proud heroic pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame. The last frame returns cleanly to the first frame pose for a seamless loop. No text.
```

---

## 附加 · 徽章 / UI / 特效

### 66 · Antigravity 伙伴徽章
- 类型：🖼️ 图片　保存为：`assets/emblems/antigravity.png`

```text
A tiny crisp pixel art floating digital crest item for a monster-tamer RPG, readable at 32px: a dark obsidian-navy and glowing electric-cyan orbit ring around a tiny amber-gold pixel star, defying gravity. No logos.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single small pixel art icon/item centered, about 45% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 67 · Claude Code 伙伴徽章（后期）
- 类型：🖼️ 图片　保存为：`assets/emblems/claude-code.png`

```text
A tiny crisp pixel art floating digital crest item for a monster-tamer RPG, readable at 32px: a warm coral-orange eight-ray pixel starburst emblem set on a dark charcoal badge with a soft pixel glow. No logos.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single small pixel art icon/item centered, about 45% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 68 · Codex 伙伴徽章（后期）
- 类型：🖼️ 图片　保存为：`assets/emblems/codex.png`

```text
A tiny crisp pixel art floating digital crest item for a monster-tamer RPG, readable at 32px: a sleek monochrome obsidian-black and white pixel terminal window badge with a glowing cyan prompt cursor. No logos.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single small pixel art icon/item centered, about 45% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 69 · 应用图标（参考图 byte.png）
- 类型：🖼️ 图片　保存为：`assets/ui/app-icon.png`

```text
Pixel art app icon of the Rookie digital monster Gravi Byte face close-up from the reference image, confident grin, glowing amber eyes, ear-fins and glowing star antenna, framed inside a sleek rounded square.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single small pixel art icon/item centered, about 45% of the frame, generous empty margin on all sides.
BACKGROUND: deep midnight-black to dark navy subtle pixel cyber grid inside the rounded square, plain white outside, no text.
```

### 70 · 托盘图标
- 类型：🖼️ 图片　保存为：`assets/ui/tray-icon.png`

```text
Minimal crisp 16x16 style pixel art icon of Gravi head silhouette with twin ear-fins and star antenna, high-contrast dark obsidian and electric cyan, bold readable shape.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single small pixel art icon/item centered, about 45% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 71 · Token 经验粒子
- 类型：🖼️ 图片　保存为：`assets/ui/token-cube.png`

```text
A single tiny crisp pixel art glowing electric-cyan isometric data cube with bright white pixel edge highlight.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single small pixel art icon/item centered, about 45% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 72 · 升级光环
- 类型：🖼️ 图片　保存为：`assets/ui/levelup-burst.png`

```text
A crisp pixel art RPG level-up burst: radial cyan and warm yellow pixel light rays and pixel star sparkles, symmetric, no character.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single pixel art visual effect centered, about 70% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 73 · 进化白光剪影
- 类型：🖼️ 图片　保存为：`assets/ui/evolve-glow.png`

```text
A classic digital monster evolution silhouette: bright glowing white-and-cyan pixel energy aura in the shape of a hovering spiky-eared creature, surrounded by swirling pixel data bits, no inner details.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single pixel art visual effect centered, about 70% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```

### 74 · 闪光色设定（可选，参考图 byte.png）
- 类型：🖼️ 图片　保存为：`assets/ref/byte_shiny.png`

```text
Rare shiny variant of the Rookie pixel art digital monster Gravi Byte from the reference image, identical pixel design and pose, but body in pearl-white and silver-lavender with warm gold energy core and gold orbiting pixel cubes. Keep dark navy pixel outlines.

STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.
COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.
```
