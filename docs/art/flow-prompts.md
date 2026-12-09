# Gravi · Flow 即拿即用提示词

> 本文件由 `tools/art/build-flow-prompts.mjs` 自动生成，请勿手改；改提示词请改脚本后重新运行 `node tools/art/build-flow-prompts.mjs`。
> 设定说明见 [prompts.md](./prompts.md)。

## 使用方法

1. **按编号顺序做**，每个代码块就是一次完整输入，点右上角复制 → 粘贴到 Flow。
2. 🖼️ = 图片生成；🎬 = 视频「首尾帧生成」。
3. 「参考图」= 在 Flow 中把该图片作为参考 / 素材（Ingredient）一起带上。
4. 每次生成多张，挑**天线、核心、眼睛、色板都和设定图一致**的；跑偏就重来。
5. 按「保存为」的路径放进仓库，后续脚本会自动处理。

**进度建议**：第一阶段（MVP）做完即可开始联调；第二、三阶段可以边开发边补。

---

## 第一阶段 · MVP

### 设定图

### 01 · 物种总设定（最先做）
- 类型：🖼️ 图片　参考图：无　保存为：`assets/ref/gravi_ref.png`

```text
Character design reference sheet of "Gravi", an original cute floating creature mascot. Show the same character three times side by side: front view, 3/4 view, side view, all identical in design and size. Gravi has a soft round mochi-like body shaped like a slightly squashed droplet, no legs, it hovers in the air. Two tiny stubby rounded arms. Big glossy navy eyes, small happy mouth, faint pink blush. One thin curly antenna on top of the head ending in a small glowing warm-yellow five-point star. A glowing electric-cyan circular energy core visible on its belly like a soft gem. Three tiny glowing cyan cubes orbit around its body on a thin faint ring. Clean model sheet, evenly spaced, no labels, no text.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: three views side by side, evenly spaced, full body, same size, generous margins.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

### 02 · 蛋 Egg
- 类型：🖼️ 图片　参考图：`gravi_ref.png`　保存为：`assets/ref/egg.png`

```text
A cute floating creature egg from the same species as the reference character Gravi. Smooth oval egg in periwinkle with lavender highlights, a few thin glowing electric-cyan crack lines in a zigzag across the middle, cyan light softly leaking from the cracks. A tiny curly antenna with a small yellow star poking out from the top of the shell. One single small glowing cyan cube orbiting the egg on a faint ring. The egg hovers slightly above nothing, tilted a few degrees, looks alive and about to hatch.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

### 03 · 幼年 Gravi Bit
- 类型：🖼️ 图片　参考图：`gravi_ref.png`　保存为：`assets/ref/bit.png`

```text
Baby stage of the reference character Gravi: a very small round chubby ball-shaped body, almost a perfect sphere, no arms yet, oversized glossy eyes taking up much of the face, tiny smile, rosy blush. A very short curly antenna with a small dim yellow star. A small faintly glowing cyan dot core on its belly. One tiny glowing cyan cube orbiting it. Hovering, innocent and sleepy-curious expression. Proportions: head and body are one ball, extremely cute baby creature.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

### 04 · 成长 Gravi Byte
- 类型：🖼️ 图片　参考图：`gravi_ref.png`　保存为：`assets/ref/byte.png`

```text
Juvenile stage of the reference character Gravi: bigger droplet-shaped mochi body, two tiny stubby arms, confident cheerful expression, longer curly antenna ending in a bright glowing yellow star. A clearly glowing electric-cyan circular core on its belly. Three glowing cyan cubes orbiting on a faint thin ring. A small soft fin-like tuft at the back of the head. Energetic, ready to work.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

### 蛋的动作

### 05 · 蛋 · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/egg.png`　保存为：`assets/keyframes/egg/idle.png`

```text
The Gravi egg from the reference image, floating upright, calm, cracks glowing softly.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/egg/idle.mp4`

```text
The egg floats gently up and down, the cyan light in the cracks pulses slowly, the orbiting cube circles once around it.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 06 · 蛋 · 活动时晃动（wobble）

**① 首帧图** 🖼️　参考图：`assets/ref/egg.png`　保存为：`assets/keyframes/egg/wobble.png`

```text
The Gravi egg from the reference image, tilted to one side mid-wobble, cracks glowing brighter, tiny motion lines beside it.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/egg/wobble.mp4`

```text
The egg rocks side to side three times, cyan light flickers in the cracks, the orbiting cube circles once.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 07 · 蛋 · 孵化（hatch）

**① 首帧图** 🖼️　参考图：`assets/ref/egg.png`　保存为：`assets/keyframes/egg/hatch.png`

```text
The Gravi egg from the reference image, floating upright, cracks glowing very bright, small shell fragments starting to lift at the top.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：不设置　保存为：`assets/video/egg/hatch.mp4`

```text
The egg trembles, cracks spread and glow brighter, the top of the shell pops off and floats away, bright cyan light bursts out, the baby creature (tiny round ball body, no arms, oversized eyes) pops out and blinks curiously.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. No text.
```

### 幼年 Gravi Bit · 基础动作

### 08 · 幼年 Gravi Bit · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/idle.png`

```text
The baby Gravi Bit from the reference image (tiny round ball-shaped body with no arms, oversized eyes, short antenna, one orbiting cyan cube), neutral relaxed hovering pose, soft content smile, eyes open looking at the viewer.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/bit/idle.mp4`

```text
The character gently bobs up and down while floating, blinks once, the antenna sways softly, the orbiting cyan cubes circle slowly around it, the belly core pulses gently.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 09 · 幼年 Gravi Bit · 思考（think）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/think.png`

```text
The baby Gravi Bit from the reference image (tiny round ball-shaped body with no arms, oversized eyes, short antenna, one orbiting cyan cube), thinking pose, round body tilted to one side, eyes looking up, a small glowing cyan thought bubble with three dots above its head, antenna star glowing brighter.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/bit/think.mp4`

```text
The character slowly tilts its round body left and right, eyes glance left and right, the three dots in the thought bubble light up one after another, the antenna star twinkles.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 10 · 幼年 Gravi Bit · 工作（work）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/work.png`

```text
The baby Gravi Bit from the reference image (tiny round ball-shaped body with no arms, oversized eyes, short antenna, one orbiting cyan cube), busy working pose, leaning forward over a small floating holographic cyan keyboard, pressing the keys by bouncing on them with its round body, determined focused expression.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/bit/work.mp4`

```text
The character bounces quickly up and down on the floating holographic keyboard, each bounce makes a key flash, small cyan light particles flicker, the orbit cube spins faster.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 11 · 幼年 Gravi Bit · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/happy.png`

```text
The baby Gravi Bit from the reference image (tiny round ball-shaped body with no arms, oversized eyes, short antenna, one orbiting cyan cube), joyful celebrating pose, bouncing up, eyes closed in happy upside-down U shapes, wide open smile, small yellow sparkles around it.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/bit/happy.mp4`

```text
The character bounces up high, does a small spin in the air, sparkles pop around it, then settles back down to the starting position smiling.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 12 · 幼年 Gravi Bit · 报错（error）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/error.png`

```text
The baby Gravi Bit from the reference image (tiny round ball-shaped body with no arms, oversized eyes, short antenna, one orbiting cyan cube), dizzy confused pose, swirly spiral eyes, a small sweat drop, tilted body, a tiny gray smoke puff from the antenna, the cyan core dimmed.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/bit/error.mp4`

```text
The character wobbles dizzily side to side with spiral eyes, a small gray smoke puff rises from the antenna, then it shakes its head and recovers to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 13 · 幼年 Gravi Bit · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/sleep.png`

```text
The baby Gravi Bit from the reference image (tiny round ball-shaped body with no arms, oversized eyes, short antenna, one orbiting cyan cube), sleeping while floating lower, curled slightly, eyes closed peacefully, small "z" shapes drawn as simple cyan symbols above its head, core glowing very softly, orbit cubes resting close.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/bit/sleep.mp4`

```text
The character slowly breathes while asleep, the body gently expands and contracts, floating up and down very slowly, the z symbols drift upward and fade, the core glows softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 成长 Gravi Byte · 基础动作

### 14 · 成长 Gravi Byte · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/idle.png`

```text
The juvenile Gravi Byte from the reference image (droplet mochi body, two tiny stubby arms, curly antenna with glowing yellow star, cyan belly core, three orbiting cyan cubes), neutral relaxed hovering pose, arms at its sides, soft content smile, eyes open looking at the viewer.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/byte/idle.mp4`

```text
The character gently bobs up and down while floating, blinks once, the antenna sways softly, the orbiting cyan cubes circle slowly around it, the belly core pulses gently.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 15 · 成长 Gravi Byte · 思考（think）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/think.png`

```text
The juvenile Gravi Byte from the reference image (droplet mochi body, two tiny stubby arms, curly antenna with glowing yellow star, cyan belly core, three orbiting cyan cubes), thinking pose, one tiny arm raised to its chin, eyes looking up, a small glowing cyan thought bubble with three dots above its head, antenna star glowing brighter.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/byte/think.mp4`

```text
The character taps its chin with its tiny arm, eyes glance left and right, the three dots in the thought bubble light up one after another, the antenna star twinkles.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 16 · 成长 Gravi Byte · 工作（work）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/work.png`

```text
The juvenile Gravi Byte from the reference image (droplet mochi body, two tiny stubby arms, curly antenna with glowing yellow star, cyan belly core, three orbiting cyan cubes), busy working pose, leaning slightly forward, both tiny arms typing on a small floating holographic cyan keyboard in front of it, determined focused expression.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/byte/work.mp4`

```text
The character types rapidly on the floating holographic keyboard, tiny arms moving quickly, small cyan light particles flicker from the keys, the orbit cubes spin faster, slight focused nodding.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 17 · 成长 Gravi Byte · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/happy.png`

```text
The juvenile Gravi Byte from the reference image (droplet mochi body, two tiny stubby arms, curly antenna with glowing yellow star, cyan belly core, three orbiting cyan cubes), joyful celebrating pose, both arms raised up, eyes closed in happy upside-down U shapes, wide open smile, small yellow sparkles around it.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/byte/happy.mp4`

```text
The character jumps up in the air with both arms raised, does a small spin, sparkles pop around it, then settles back down to the starting position smiling.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 18 · 成长 Gravi Byte · 报错（error）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/error.png`

```text
The juvenile Gravi Byte from the reference image (droplet mochi body, two tiny stubby arms, curly antenna with glowing yellow star, cyan belly core, three orbiting cyan cubes), dizzy confused pose, swirly spiral eyes, a small sweat drop, tilted body, a tiny gray smoke puff from the antenna, the cyan core dimmed.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/byte/error.mp4`

```text
The character wobbles dizzily side to side with spiral eyes, a small gray smoke puff rises from the antenna, then it shakes its head and recovers to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 19 · 成长 Gravi Byte · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/sleep.png`

```text
The juvenile Gravi Byte from the reference image (droplet mochi body, two tiny stubby arms, curly antenna with glowing yellow star, cyan belly core, three orbiting cyan cubes), sleeping while floating lower, curled slightly, eyes closed peacefully, small "z" shapes drawn as simple cyan symbols above its head, core glowing very softly, orbit cubes resting close.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/byte/sleep.mp4`

```text
The character slowly breathes while asleep, the body gently expands and contracts, floating up and down very slowly, the z symbols drift upward and fade, the core glows softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

---

## 第二阶段 · 补全幼年/成长动作

### 幼年 Gravi Bit · 扩展动作

### 20 · 幼年 Gravi Bit · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/drag.png`

```text
The baby Gravi Bit from the reference image (tiny round ball-shaped body with no arms, oversized eyes, short antenna, one orbiting cyan cube), being picked up from the top of its head, round body stretched slightly like soft mochi, surprised round eyes and small open mouth.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/bit/drag.mp4`

```text
The character dangles and sways like soft mochi as if held from the top, body stretching and squishing gently, little surprised blinks.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 21 · 幼年 Gravi Bit · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/alert.png`

```text
The baby Gravi Bit from the reference image (tiny round ball-shaped body with no arms, oversized eyes, short antenna, one orbiting cyan cube), attention pose, stretched tall, eyes wide and eager, a small bold yellow exclamation mark above its head, antenna star flashing.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/bit/alert.mp4`

```text
The character bounces eagerly up and down, the exclamation mark above its head pulses bigger and smaller, the antenna star flashes.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 22 · 幼年 Gravi Bit · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/bit.png`　保存为：`assets/keyframes/bit/levelup.png`

```text
The baby Gravi Bit from the reference image (tiny round ball-shaped body with no arms, oversized eyes, short antenna, one orbiting cyan cube), power up pose, puffed up proudly, eyes shining with star highlights, the cyan core blazing bright, upward rising cyan light particles and cubes around it.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/bit/levelup.mp4`

```text
The cyan core flares brightly, light particles and glowing cubes spiral upward around the character, a ring of light expands outward and fades, the character strikes a proud pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 成长 Gravi Byte · 扩展动作

### 23 · 成长 Gravi Byte · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/drag.png`

```text
The juvenile Gravi Byte from the reference image (droplet mochi body, two tiny stubby arms, curly antenna with glowing yellow star, cyan belly core, three orbiting cyan cubes), being picked up from the top of its head, body stretched slightly like soft mochi, arms dangling, surprised round eyes and small open mouth.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/byte/drag.mp4`

```text
The character dangles and sways like soft mochi as if held from the top, arms swinging gently, little surprised blinks.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 24 · 成长 Gravi Byte · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/alert.png`

```text
The juvenile Gravi Byte from the reference image (droplet mochi body, two tiny stubby arms, curly antenna with glowing yellow star, cyan belly core, three orbiting cyan cubes), attention pose, one arm raised high waving, eyes wide and eager, a small bold yellow exclamation mark above its head, antenna star flashing.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/byte/alert.mp4`

```text
The character waves its raised arm eagerly, bouncing slightly, the exclamation mark above its head pulses bigger and smaller, the antenna star flashes.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 25 · 成长 Gravi Byte · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/byte.png`　保存为：`assets/keyframes/byte/levelup.png`

```text
The juvenile Gravi Byte from the reference image (droplet mochi body, two tiny stubby arms, curly antenna with glowing yellow star, cyan belly core, three orbiting cyan cubes), power up pose, arms spread wide, eyes shining with star highlights, the cyan core blazing bright, upward rising cyan light particles and cubes around it.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/byte/levelup.mp4`

```text
The cyan core flares brightly, light particles and glowing cubes spiral upward around the character, a ring of light expands outward and fades, the character strikes a proud pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

---

## 第三阶段 · 完全体

> 先把 4 个完全体的设定图都做出来，确认风格统一后再做动作。

### 26 · 工程师 Gravi Kernel
- 类型：🖼️ 图片　参考图：`gravi_ref.png` + `byte.png`　保存为：`assets/ref/kernel.png`

```text
Adult engineer evolution of the reference character Gravi: slightly larger and sleeker droplet body, two small arms, a sleek translucent visor goggles over its eyes showing tiny scrolling amber code lines, the antenna tip is a glowing yellow star with a tiny blinking cursor shape beside it. A bright intense electric-cyan core on its belly with a subtle hexagon pattern. Five glowing cyan cubes orbiting, some shaped like tiny curly brace symbols { }. A small floating holographic cyan keyboard hovering in front of it. Focused, smart, cool expression.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

### 27 · 探险家 Gravi Voyager
- 类型：🖼️ 图片　参考图：`gravi_ref.png` + `byte.png`　保存为：`assets/ref/voyager.png`

```text
Adult explorer evolution of the reference character Gravi: slightly larger droplet body, two small arms, wearing a flowing warm red scarf and a tiny brown explorer satchel strap, the antenna tip is a glowing yellow star inside a small compass ring. A bright electric-cyan core on its belly. Five glowing cyan cubes orbiting. Holding a tiny brass spyglass in one hand. Adventurous, curious, excited expression.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

### 28 · 书写者 Gravi Quill
- 类型：🖼️ 图片　参考图：`gravi_ref.png` + `byte.png`　保存为：`assets/ref/quill.png`

```text
Adult scribe evolution of the reference character Gravi: slightly larger droplet body, two small arms, wearing small round golden glasses, the antenna curls into the shape of a feather quill pen with a glowing yellow star at its tip. A bright electric-cyan core on its belly. Instead of cubes, three small floating parchment pages and two glowing cyan cubes orbit around it. Holding a tiny open book. Gentle, wise, thoughtful expression.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

### 29 · 均衡型 Gravi Core
- 类型：🖼️ 图片　参考图：`gravi_ref.png` + `byte.png`　保存为：`assets/ref/core.png`

```text
Adult balanced evolution of the reference character Gravi: slightly larger droplet body, two small arms, a radiant electric-cyan core on its belly that glows strongly with soft light rays, two thin glowing orbit rings crossing each other like an atom with six glowing cyan cubes, the antenna tip is a big bright yellow star with a tiny sparkle. A short lavender cape-like fin flowing behind its head. Calm, confident, heroic but cute expression.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

### 工程师 Gravi Kernel · 动作

### 30 · 工程师 Gravi Kernel · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/idle.png`

```text
The engineer Gravi Kernel from the reference image (sleek droplet body, translucent visor with amber code, cyan hexagon core, orbiting cubes and curly-brace symbols), neutral relaxed hovering pose, arms at its sides, soft content smile, eyes open looking at the viewer.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/idle.mp4`

```text
The character gently bobs up and down while floating, blinks once, the antenna sways softly, the orbiting cyan cubes circle slowly around it, the belly core pulses gently.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 31 · 工程师 Gravi Kernel · 思考（think）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/think.png`

```text
The engineer Gravi Kernel from the reference image (sleek droplet body, translucent visor with amber code, cyan hexagon core, orbiting cubes and curly-brace symbols), thinking pose, one tiny arm raised to its chin, eyes looking up, a small glowing cyan thought bubble with three dots above its head, antenna star glowing brighter.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/think.mp4`

```text
The character taps its chin with its tiny arm, eyes glance left and right, the three dots in the thought bubble light up one after another, the antenna star twinkles.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 32 · 工程师 Gravi Kernel · 工作（work）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/work.png`

```text
The engineer Gravi Kernel from the reference image (sleek droplet body, translucent visor with amber code, cyan hexagon core, orbiting cubes and curly-brace symbols), busy working pose, leaning slightly forward, both tiny arms typing on a small floating holographic cyan keyboard in front of it, determined focused expression.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/work.mp4`

```text
The character types rapidly on the floating holographic keyboard, tiny arms moving quickly, small cyan light particles flicker from the keys, the orbit cubes spin faster, slight focused nodding.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 33 · 工程师 Gravi Kernel · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/happy.png`

```text
The engineer Gravi Kernel from the reference image (sleek droplet body, translucent visor with amber code, cyan hexagon core, orbiting cubes and curly-brace symbols), joyful celebrating pose, both arms raised up, eyes closed in happy upside-down U shapes, wide open smile, small yellow sparkles around it.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/kernel/happy.mp4`

```text
The character jumps up in the air with both arms raised, does a small spin, sparkles pop around it, then settles back down to the starting position smiling.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 34 · 工程师 Gravi Kernel · 报错（error）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/error.png`

```text
The engineer Gravi Kernel from the reference image (sleek droplet body, translucent visor with amber code, cyan hexagon core, orbiting cubes and curly-brace symbols), dizzy confused pose, swirly spiral eyes, a small sweat drop, tilted body, a tiny gray smoke puff from the antenna, the cyan core dimmed.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/kernel/error.mp4`

```text
The character wobbles dizzily side to side with spiral eyes, a small gray smoke puff rises from the antenna, then it shakes its head and recovers to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 35 · 工程师 Gravi Kernel · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/sleep.png`

```text
The engineer Gravi Kernel from the reference image (sleek droplet body, translucent visor with amber code, cyan hexagon core, orbiting cubes and curly-brace symbols), sleeping while floating lower, curled slightly, eyes closed peacefully, small "z" shapes drawn as simple cyan symbols above its head, core glowing very softly, orbit cubes resting close.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/sleep.mp4`

```text
The character slowly breathes while asleep, the body gently expands and contracts, floating up and down very slowly, the z symbols drift upward and fade, the core glows softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 36 · 工程师 Gravi Kernel · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/drag.png`

```text
The engineer Gravi Kernel from the reference image (sleek droplet body, translucent visor with amber code, cyan hexagon core, orbiting cubes and curly-brace symbols), being picked up from the top of its head, body stretched slightly like soft mochi, arms dangling, surprised round eyes and small open mouth.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/drag.mp4`

```text
The character dangles and sways like soft mochi as if held from the top, arms swinging gently, little surprised blinks.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 37 · 工程师 Gravi Kernel · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/alert.png`

```text
The engineer Gravi Kernel from the reference image (sleek droplet body, translucent visor with amber code, cyan hexagon core, orbiting cubes and curly-brace symbols), attention pose, one arm raised high waving, eyes wide and eager, a small bold yellow exclamation mark above its head, antenna star flashing.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/kernel/alert.mp4`

```text
The character waves its raised arm eagerly, bouncing slightly, the exclamation mark above its head pulses bigger and smaller, the antenna star flashes.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 38 · 工程师 Gravi Kernel · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/kernel.png`　保存为：`assets/keyframes/kernel/levelup.png`

```text
The engineer Gravi Kernel from the reference image (sleek droplet body, translucent visor with amber code, cyan hexagon core, orbiting cubes and curly-brace symbols), power up pose, arms spread wide, eyes shining with star highlights, the cyan core blazing bright, upward rising cyan light particles and cubes around it.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/kernel/levelup.mp4`

```text
The cyan core flares brightly, light particles and glowing cubes spiral upward around the character, a ring of light expands outward and fades, the character strikes a proud pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 探险家 Gravi Voyager · 动作

### 39 · 探险家 Gravi Voyager · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/idle.png`

```text
The explorer Gravi Voyager from the reference image (droplet body, warm red scarf, small satchel strap, compass-ring antenna star, brass spyglass), neutral relaxed hovering pose, arms at its sides, soft content smile, eyes open looking at the viewer.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/idle.mp4`

```text
The character gently bobs up and down while floating, blinks once, the antenna sways softly, the orbiting cyan cubes circle slowly around it, the belly core pulses gently.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 40 · 探险家 Gravi Voyager · 思考（think）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/think.png`

```text
The explorer Gravi Voyager from the reference image (droplet body, warm red scarf, small satchel strap, compass-ring antenna star, brass spyglass), thinking pose, one tiny arm raised to its chin, eyes looking up, a small glowing cyan thought bubble with three dots above its head, antenna star glowing brighter.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/think.mp4`

```text
The character taps its chin with its tiny arm, eyes glance left and right, the three dots in the thought bubble light up one after another, the antenna star twinkles.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 41 · 探险家 Gravi Voyager · 工作（work）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/work.png`

```text
The explorer Gravi Voyager from the reference image (droplet body, warm red scarf, small satchel strap, compass-ring antenna star, brass spyglass), busy exploring pose, looking through its brass spyglass at a small floating holographic cyan browser window, scarf fluttering, excited focused expression.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/work.mp4`

```text
The character peers through the spyglass, then lowers it and taps the floating holographic browser window which scrolls and flickers, scarf flutters gently, orbit cubes spin faster.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 42 · 探险家 Gravi Voyager · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/happy.png`

```text
The explorer Gravi Voyager from the reference image (droplet body, warm red scarf, small satchel strap, compass-ring antenna star, brass spyglass), joyful celebrating pose, both arms raised up, eyes closed in happy upside-down U shapes, wide open smile, small yellow sparkles around it.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/voyager/happy.mp4`

```text
The character jumps up in the air with both arms raised, does a small spin, sparkles pop around it, then settles back down to the starting position smiling.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 43 · 探险家 Gravi Voyager · 报错（error）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/error.png`

```text
The explorer Gravi Voyager from the reference image (droplet body, warm red scarf, small satchel strap, compass-ring antenna star, brass spyglass), dizzy confused pose, swirly spiral eyes, a small sweat drop, tilted body, a tiny gray smoke puff from the antenna, the cyan core dimmed.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/voyager/error.mp4`

```text
The character wobbles dizzily side to side with spiral eyes, a small gray smoke puff rises from the antenna, then it shakes its head and recovers to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 44 · 探险家 Gravi Voyager · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/sleep.png`

```text
The explorer Gravi Voyager from the reference image (droplet body, warm red scarf, small satchel strap, compass-ring antenna star, brass spyglass), sleeping while floating lower, curled slightly, eyes closed peacefully, small "z" shapes drawn as simple cyan symbols above its head, core glowing very softly, orbit cubes resting close.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/sleep.mp4`

```text
The character slowly breathes while asleep, the body gently expands and contracts, floating up and down very slowly, the z symbols drift upward and fade, the core glows softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 45 · 探险家 Gravi Voyager · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/drag.png`

```text
The explorer Gravi Voyager from the reference image (droplet body, warm red scarf, small satchel strap, compass-ring antenna star, brass spyglass), being picked up from the top of its head, body stretched slightly like soft mochi, arms dangling, surprised round eyes and small open mouth.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/drag.mp4`

```text
The character dangles and sways like soft mochi as if held from the top, arms swinging gently, little surprised blinks.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 46 · 探险家 Gravi Voyager · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/alert.png`

```text
The explorer Gravi Voyager from the reference image (droplet body, warm red scarf, small satchel strap, compass-ring antenna star, brass spyglass), attention pose, one arm raised high waving, eyes wide and eager, a small bold yellow exclamation mark above its head, antenna star flashing.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/voyager/alert.mp4`

```text
The character waves its raised arm eagerly, bouncing slightly, the exclamation mark above its head pulses bigger and smaller, the antenna star flashes.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 47 · 探险家 Gravi Voyager · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/voyager.png`　保存为：`assets/keyframes/voyager/levelup.png`

```text
The explorer Gravi Voyager from the reference image (droplet body, warm red scarf, small satchel strap, compass-ring antenna star, brass spyglass), power up pose, arms spread wide, eyes shining with star highlights, the cyan core blazing bright, upward rising cyan light particles and cubes around it.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/voyager/levelup.mp4`

```text
The cyan core flares brightly, light particles and glowing cubes spiral upward around the character, a ring of light expands outward and fades, the character strikes a proud pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 书写者 Gravi Quill · 动作

### 48 · 书写者 Gravi Quill · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/idle.png`

```text
The scribe Gravi Quill from the reference image (droplet body, round golden glasses, quill-shaped antenna with yellow star, orbiting parchment pages and cyan cubes), neutral relaxed hovering pose, arms at its sides, soft content smile, eyes open looking at the viewer.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/idle.mp4`

```text
The character gently bobs up and down while floating, blinks once, the antenna sways softly, the orbiting cyan cubes circle slowly around it, the belly core pulses gently.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 49 · 书写者 Gravi Quill · 思考（think）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/think.png`

```text
The scribe Gravi Quill from the reference image (droplet body, round golden glasses, quill-shaped antenna with yellow star, orbiting parchment pages and cyan cubes), thinking pose, one tiny arm raised to its chin, eyes looking up, a small glowing cyan thought bubble with three dots above its head, antenna star glowing brighter.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/think.mp4`

```text
The character taps its chin with its tiny arm, eyes glance left and right, the three dots in the thought bubble light up one after another, the antenna star twinkles.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 50 · 书写者 Gravi Quill · 工作（work）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/work.png`

```text
The scribe Gravi Quill from the reference image (droplet body, round golden glasses, quill-shaped antenna with yellow star, orbiting parchment pages and cyan cubes), busy writing pose, writing with a glowing cyan quill on a floating parchment page in front of it, small glowing letters appearing on the page, focused gentle expression.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/work.mp4`

```text
The character writes quickly with the glowing quill, small cyan glowing letters appear on the floating page line by line, the orbiting pages flutter, slight focused nodding.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 51 · 书写者 Gravi Quill · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/happy.png`

```text
The scribe Gravi Quill from the reference image (droplet body, round golden glasses, quill-shaped antenna with yellow star, orbiting parchment pages and cyan cubes), joyful celebrating pose, both arms raised up, eyes closed in happy upside-down U shapes, wide open smile, small yellow sparkles around it.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/quill/happy.mp4`

```text
The character jumps up in the air with both arms raised, does a small spin, sparkles pop around it, then settles back down to the starting position smiling.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 52 · 书写者 Gravi Quill · 报错（error）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/error.png`

```text
The scribe Gravi Quill from the reference image (droplet body, round golden glasses, quill-shaped antenna with yellow star, orbiting parchment pages and cyan cubes), dizzy confused pose, swirly spiral eyes, a small sweat drop, tilted body, a tiny gray smoke puff from the antenna, the cyan core dimmed.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/quill/error.mp4`

```text
The character wobbles dizzily side to side with spiral eyes, a small gray smoke puff rises from the antenna, then it shakes its head and recovers to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 53 · 书写者 Gravi Quill · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/sleep.png`

```text
The scribe Gravi Quill from the reference image (droplet body, round golden glasses, quill-shaped antenna with yellow star, orbiting parchment pages and cyan cubes), sleeping while floating lower, curled slightly, eyes closed peacefully, small "z" shapes drawn as simple cyan symbols above its head, core glowing very softly, orbit cubes resting close.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/sleep.mp4`

```text
The character slowly breathes while asleep, the body gently expands and contracts, floating up and down very slowly, the z symbols drift upward and fade, the core glows softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 54 · 书写者 Gravi Quill · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/drag.png`

```text
The scribe Gravi Quill from the reference image (droplet body, round golden glasses, quill-shaped antenna with yellow star, orbiting parchment pages and cyan cubes), being picked up from the top of its head, body stretched slightly like soft mochi, arms dangling, surprised round eyes and small open mouth.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/drag.mp4`

```text
The character dangles and sways like soft mochi as if held from the top, arms swinging gently, little surprised blinks.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 55 · 书写者 Gravi Quill · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/alert.png`

```text
The scribe Gravi Quill from the reference image (droplet body, round golden glasses, quill-shaped antenna with yellow star, orbiting parchment pages and cyan cubes), attention pose, one arm raised high waving, eyes wide and eager, a small bold yellow exclamation mark above its head, antenna star flashing.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/quill/alert.mp4`

```text
The character waves its raised arm eagerly, bouncing slightly, the exclamation mark above its head pulses bigger and smaller, the antenna star flashes.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 56 · 书写者 Gravi Quill · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/quill.png`　保存为：`assets/keyframes/quill/levelup.png`

```text
The scribe Gravi Quill from the reference image (droplet body, round golden glasses, quill-shaped antenna with yellow star, orbiting parchment pages and cyan cubes), power up pose, arms spread wide, eyes shining with star highlights, the cyan core blazing bright, upward rising cyan light particles and cubes around it.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/quill/levelup.mp4`

```text
The cyan core flares brightly, light particles and glowing cubes spiral upward around the character, a ring of light expands outward and fades, the character strikes a proud pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 均衡型 Gravi Core · 动作

### 57 · 均衡型 Gravi Core · 待机（idle）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/idle.png`

```text
The balanced Gravi Core from the reference image (droplet body, radiant cyan core with light rays, two crossing orbit rings with six cyan cubes, big yellow antenna star, short lavender cape fin), neutral relaxed hovering pose, arms at its sides, soft content smile, eyes open looking at the viewer.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/idle.mp4`

```text
The character gently bobs up and down while floating, blinks once, the antenna sways softly, the orbiting cyan cubes circle slowly around it, the belly core pulses gently.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 58 · 均衡型 Gravi Core · 思考（think）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/think.png`

```text
The balanced Gravi Core from the reference image (droplet body, radiant cyan core with light rays, two crossing orbit rings with six cyan cubes, big yellow antenna star, short lavender cape fin), thinking pose, one tiny arm raised to its chin, eyes looking up, a small glowing cyan thought bubble with three dots above its head, antenna star glowing brighter.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/think.mp4`

```text
The character taps its chin with its tiny arm, eyes glance left and right, the three dots in the thought bubble light up one after another, the antenna star twinkles.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 59 · 均衡型 Gravi Core · 工作（work）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/work.png`

```text
The balanced Gravi Core from the reference image (droplet body, radiant cyan core with light rays, two crossing orbit rings with six cyan cubes, big yellow antenna star, short lavender cape fin), busy working pose, leaning slightly forward, both tiny arms typing on a small floating holographic cyan keyboard in front of it, determined focused expression.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/work.mp4`

```text
The character types rapidly on the floating holographic keyboard, tiny arms moving quickly, small cyan light particles flicker from the keys, the orbit cubes spin faster, slight focused nodding.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 60 · 均衡型 Gravi Core · 完成·开心（happy）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/happy.png`

```text
The balanced Gravi Core from the reference image (droplet body, radiant cyan core with light rays, two crossing orbit rings with six cyan cubes, big yellow antenna star, short lavender cape fin), joyful celebrating pose, both arms raised up, eyes closed in happy upside-down U shapes, wide open smile, small yellow sparkles around it.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/core/happy.mp4`

```text
The character jumps up in the air with both arms raised, does a small spin, sparkles pop around it, then settles back down to the starting position smiling.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 61 · 均衡型 Gravi Core · 报错（error）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/error.png`

```text
The balanced Gravi Core from the reference image (droplet body, radiant cyan core with light rays, two crossing orbit rings with six cyan cubes, big yellow antenna star, short lavender cape fin), dizzy confused pose, swirly spiral eyes, a small sweat drop, tilted body, a tiny gray smoke puff from the antenna, the cyan core dimmed.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/core/error.mp4`

```text
The character wobbles dizzily side to side with spiral eyes, a small gray smoke puff rises from the antenna, then it shakes its head and recovers to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 62 · 均衡型 Gravi Core · 睡觉（sleep）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/sleep.png`

```text
The balanced Gravi Core from the reference image (droplet body, radiant cyan core with light rays, two crossing orbit rings with six cyan cubes, big yellow antenna star, short lavender cape fin), sleeping while floating lower, curled slightly, eyes closed peacefully, small "z" shapes drawn as simple cyan symbols above its head, core glowing very softly, orbit cubes resting close.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/sleep.mp4`

```text
The character slowly breathes while asleep, the body gently expands and contracts, floating up and down very slowly, the z symbols drift upward and fade, the core glows softly.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 63 · 均衡型 Gravi Core · 被拖拽（drag）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/drag.png`

```text
The balanced Gravi Core from the reference image (droplet body, radiant cyan core with light rays, two crossing orbit rings with six cyan cubes, big yellow antenna star, short lavender cape fin), being picked up from the top of its head, body stretched slightly like soft mochi, arms dangling, surprised round eyes and small open mouth.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/drag.mp4`

```text
The character dangles and sways like soft mochi as if held from the top, arms swinging gently, little surprised blinks.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 64 · 均衡型 Gravi Core · 待审批提醒（alert）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/alert.png`

```text
The balanced Gravi Core from the reference image (droplet body, radiant cyan core with light rays, two crossing orbit rings with six cyan cubes, big yellow antenna star, short lavender cape fin), attention pose, one arm raised high waving, eyes wide and eager, a small bold yellow exclamation mark above its head, antenna star flashing.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：**同一张图**（无缝循环）　保存为：`assets/video/core/alert.mp4`

```text
The character waves its raised arm eagerly, bouncing slightly, the exclamation mark above its head pulses bigger and smaller, the antenna star flashes.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

### 65 · 均衡型 Gravi Core · 升级（levelup）

**① 首帧图** 🖼️　参考图：`assets/ref/core.png`　保存为：`assets/keyframes/core/levelup.png`

```text
The balanced Gravi Core from the reference image (droplet body, radiant cyan core with light rays, two crossing orbit rings with six cyan cubes, big yellow antenna star, short lavender cape fin), power up pose, arms spread wide, eyes shining with star highlights, the cyan core blazing bright, upward rising cyan light particles and cubes around it.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

**② 动画** 🎬　首帧：① 的图　尾帧：同一张图（回到起始姿势）　保存为：`assets/video/core/levelup.mp4`

```text
The cyan core flares brightly, light particles and glowing cubes spiral upward around the character, a ring of light expands outward and fades, the character strikes a proud pose, then returns to the starting pose.

CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation. The last frame returns to the same pose as the first frame for a seamless loop. No text.
```

---

## 附加 · 徽章 / UI / 特效

### 66 · Antigravity 伙伴徽章
- 类型：🖼️ 图片　保存为：`assets/emblems/antigravity.png`

```text
A tiny cute floating companion emblem item for a mascot game, simple iconic shape, readable at 32px: a small glowing periwinkle and cyan orbit ring around a tiny floating star, like a mini planet ring defying gravity. No logos.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single small object centered, about 40% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

### 67 · Claude Code 伙伴徽章（后期）
- 类型：🖼️ 图片　保存为：`assets/emblems/claude-code.png`

```text
A tiny cute floating companion emblem item for a mascot game, simple iconic shape, readable at 32px: a small warm coral-orange eight-ray starburst badge with a soft glow, rounded rays. No logos.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single small object centered, about 40% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

### 68 · Codex 伙伴徽章（后期）
- 类型：🖼️ 图片　保存为：`assets/emblems/codex.png`

```text
A tiny cute floating companion emblem item for a mascot game, simple iconic shape, readable at 32px: a small monochrome black and white rounded terminal window badge with a tiny glowing prompt cursor. No logos.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single small object centered, about 40% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

### 69 · 应用图标（参考图 byte.png）
- 类型：🖼️ 图片　保存为：`assets/ui/app-icon.png`

```text
App icon of the juvenile Gravi Byte face close-up from the reference image, smiling, antenna star glowing, inside a rounded square.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single small object centered, about 40% of the frame, generous empty margin on all sides.
BACKGROUND: soft periwinkle to indigo gradient inside the rounded square, plain white outside, no text.
```

### 70 · 托盘图标
- 类型：🖼️ 图片　保存为：`assets/ui/tray-icon.png`

```text
Minimal simplified icon of the Gravi head silhouette with its curly antenna and star, two-color periwinkle and cyan, bold simple shapes, readable at 16px.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single small object centered, about 40% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

### 71 · Token 经验粒子
- 类型：🖼️ 图片　保存为：`assets/ui/token-cube.png`

```text
A single tiny glowing electric-cyan cube with a bright white highlight and soft cyan glow, isometric view.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single small object centered, about 40% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

### 72 · 升级光环
- 类型：🖼️ 图片　保存为：`assets/ui/levelup-burst.png`

```text
A circular burst of cyan and yellow light rays and small star sparkles, radial, symmetric, no character.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single effect centered, about 70% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

### 73 · 进化白光剪影
- 类型：🖼️ 图片　保存为：`assets/ui/evolve-glow.png`

```text
A bright radiant white and cyan light silhouette of a round floating creature with a curly antenna, glowing energy aura, no inner details.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single effect centered, about 70% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```

### 74 · 闪光色设定（可选，参考图 byte.png）
- 类型：🖼️ 图片　保存为：`assets/ref/byte_shiny.png`

```text
Shiny rare color variant of the juvenile Gravi Byte from the reference image, identical design and pose, but body in pearl white with soft pastel rainbow iridescent highlights, core glowing warm gold instead of cyan, orbiting cubes gold. Keep navy outlines.

STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.
COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.
BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.
```
