// Generates docs/art/flow-prompts.md: ready-to-paste Google Flow prompts.
// Source of truth for wording lives here; edit then run:
//   node tools/art/build-flow-prompts.mjs
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const out = resolve(root, 'docs/art/flow-prompts.md')

// ---------- style blocks ----------
const STYLE = `STYLE: cute chibi 2D cartoon mascot, clean thick dark navy outlines (#232650), flat cel shading with one soft highlight and one shadow tone, smooth vector look, soft rounded shapes, big glossy eyes with two white highlights, kawaii but not babyish, game sticker quality, consistent character design.
PALETTE: periwinkle body #7B83EB, lavender highlights #B9BEFF, indigo shadows #4A4FB5, glowing electric cyan #3FE0FF, warm yellow accents #FFD25A. Absolutely no green on the character.`
const BG_GREEN = `BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no props, no text, no watermark, no border.`
const COMP = {
  single: `COMPOSITION: single character, full body, centered, facing the viewer in 3/4 front view, occupying about 60% of the frame, generous empty margin on all sides.`,
  sheet: `COMPOSITION: three views side by side, evenly spaced, full body, same size, generous margins.`,
  item: `COMPOSITION: single small object centered, about 40% of the frame, generous empty margin on all sides.`,
  fx: `COMPOSITION: single effect centered, about 70% of the frame, generous empty margin on all sides.`,
}
const img = (body, comp = 'single', bg = BG_GREEN) => `${body}\n\n${STYLE}\n${COMP[comp]}\n${bg}`

const CAMERA = (loop) => `CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The character stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Keep the exact same character design, colors and outlines as the first frame. Smooth simple 2D cartoon animation.${loop ? ' The last frame returns to the same pose as the first frame for a seamless loop.' : ''} No text.`
const vid = (body, loop = true) => `${body}\n\n${CAMERA(loop)}`

// ---------- forms ----------
const FORMS = {
  bit: { zh: '幼年 Gravi Bit', ref: 'bit.png', form: 'The baby Gravi Bit from the reference image (tiny round ball-shaped body with no arms, oversized eyes, short antenna, one orbiting cyan cube)', armless: true },
  byte: { zh: '成长 Gravi Byte', ref: 'byte.png', form: 'The juvenile Gravi Byte from the reference image (droplet mochi body, two tiny stubby arms, curly antenna with glowing yellow star, cyan belly core, three orbiting cyan cubes)' },
  kernel: { zh: '工程师 Gravi Kernel', ref: 'kernel.png', form: 'The engineer Gravi Kernel from the reference image (sleek droplet body, translucent visor with amber code, cyan hexagon core, orbiting cubes and curly-brace symbols)' },
  voyager: { zh: '探险家 Gravi Voyager', ref: 'voyager.png', form: 'The explorer Gravi Voyager from the reference image (droplet body, warm red scarf, small satchel strap, compass-ring antenna star, brass spyglass)' },
  quill: { zh: '书写者 Gravi Quill', ref: 'quill.png', form: 'The scribe Gravi Quill from the reference image (droplet body, round golden glasses, quill-shaped antenna with yellow star, orbiting parchment pages and cyan cubes)' },
  core: { zh: '均衡型 Gravi Core', ref: 'core.png', form: 'The balanced Gravi Core from the reference image (droplet body, radiant cyan core with light rays, two crossing orbit rings with six cyan cubes, big yellow antenna star, short lavender cape fin)' },
}

// ---------- actions: [keyframe, video, loop] ; armless variants for Bit ----------
const ACTIONS = {
  idle: {
    zh: '待机', loop: true,
    key: 'neutral relaxed hovering pose, arms at its sides, soft content smile, eyes open looking at the viewer.',
    keyArmless: 'neutral relaxed hovering pose, soft content smile, eyes open looking at the viewer.',
    vid: 'The character gently bobs up and down while floating, blinks once, the antenna sways softly, the orbiting cyan cubes circle slowly around it, the belly core pulses gently.',
  },
  think: {
    zh: '思考', loop: true,
    key: 'thinking pose, one tiny arm raised to its chin, eyes looking up, a small glowing cyan thought bubble with three dots above its head, antenna star glowing brighter.',
    keyArmless: 'thinking pose, round body tilted to one side, eyes looking up, a small glowing cyan thought bubble with three dots above its head, antenna star glowing brighter.',
    vid: 'The character taps its chin with its tiny arm, eyes glance left and right, the three dots in the thought bubble light up one after another, the antenna star twinkles.',
    vidArmless: 'The character slowly tilts its round body left and right, eyes glance left and right, the three dots in the thought bubble light up one after another, the antenna star twinkles.',
  },
  work: {
    zh: '工作', loop: true,
    key: 'busy working pose, leaning slightly forward, both tiny arms typing on a small floating holographic cyan keyboard in front of it, determined focused expression.',
    keyArmless: 'busy working pose, leaning forward over a small floating holographic cyan keyboard, pressing the keys by bouncing on them with its round body, determined focused expression.',
    vid: 'The character types rapidly on the floating holographic keyboard, tiny arms moving quickly, small cyan light particles flicker from the keys, the orbit cubes spin faster, slight focused nodding.',
    vidArmless: 'The character bounces quickly up and down on the floating holographic keyboard, each bounce makes a key flash, small cyan light particles flicker, the orbit cube spins faster.',
    byForm: {
      voyager: {
        key: 'busy exploring pose, looking through its brass spyglass at a small floating holographic cyan browser window, scarf fluttering, excited focused expression.',
        vid: 'The character peers through the spyglass, then lowers it and taps the floating holographic browser window which scrolls and flickers, scarf flutters gently, orbit cubes spin faster.',
      },
      quill: {
        key: 'busy writing pose, writing with a glowing cyan quill on a floating parchment page in front of it, small glowing letters appearing on the page, focused gentle expression.',
        vid: 'The character writes quickly with the glowing quill, small cyan glowing letters appear on the floating page line by line, the orbiting pages flutter, slight focused nodding.',
      },
    },
  },
  happy: {
    zh: '完成·开心', loop: false,
    key: 'joyful celebrating pose, both arms raised up, eyes closed in happy upside-down U shapes, wide open smile, small yellow sparkles around it.',
    keyArmless: 'joyful celebrating pose, bouncing up, eyes closed in happy upside-down U shapes, wide open smile, small yellow sparkles around it.',
    vid: 'The character jumps up in the air with both arms raised, does a small spin, sparkles pop around it, then settles back down to the starting position smiling.',
    vidArmless: 'The character bounces up high, does a small spin in the air, sparkles pop around it, then settles back down to the starting position smiling.',
  },
  error: {
    zh: '报错', loop: false,
    key: 'dizzy confused pose, swirly spiral eyes, a small sweat drop, tilted body, a tiny gray smoke puff from the antenna, the cyan core dimmed.',
    vid: 'The character wobbles dizzily side to side with spiral eyes, a small gray smoke puff rises from the antenna, then it shakes its head and recovers to the starting pose.',
  },
  sleep: {
    zh: '睡觉', loop: true,
    key: 'sleeping while floating lower, curled slightly, eyes closed peacefully, small "z" shapes drawn as simple cyan symbols above its head, core glowing very softly, orbit cubes resting close.',
    vid: 'The character slowly breathes while asleep, the body gently expands and contracts, floating up and down very slowly, the z symbols drift upward and fade, the core glows softly.',
  },
  drag: {
    zh: '被拖拽', loop: true,
    key: 'being picked up from the top of its head, body stretched slightly like soft mochi, arms dangling, surprised round eyes and small open mouth.',
    keyArmless: 'being picked up from the top of its head, round body stretched slightly like soft mochi, surprised round eyes and small open mouth.',
    vid: 'The character dangles and sways like soft mochi as if held from the top, arms swinging gently, little surprised blinks.',
    vidArmless: 'The character dangles and sways like soft mochi as if held from the top, body stretching and squishing gently, little surprised blinks.',
  },
  alert: {
    zh: '待审批提醒', loop: true,
    key: 'attention pose, one arm raised high waving, eyes wide and eager, a small bold yellow exclamation mark above its head, antenna star flashing.',
    keyArmless: 'attention pose, stretched tall, eyes wide and eager, a small bold yellow exclamation mark above its head, antenna star flashing.',
    vid: 'The character waves its raised arm eagerly, bouncing slightly, the exclamation mark above its head pulses bigger and smaller, the antenna star flashes.',
    vidArmless: 'The character bounces eagerly up and down, the exclamation mark above its head pulses bigger and smaller, the antenna star flashes.',
  },
  levelup: {
    zh: '升级', loop: false,
    key: 'power up pose, arms spread wide, eyes shining with star highlights, the cyan core blazing bright, upward rising cyan light particles and cubes around it.',
    keyArmless: 'power up pose, puffed up proudly, eyes shining with star highlights, the cyan core blazing bright, upward rising cyan light particles and cubes around it.',
    vid: 'The cyan core flares brightly, light particles and glowing cubes spiral upward around the character, a ring of light expands outward and fades, the character strikes a proud pose, then returns to the starting pose.',
  },
}
const BASIC = ['idle', 'think', 'work', 'happy', 'error', 'sleep']
const EXTRA = ['drag', 'alert', 'levelup']

// ---------- static design prompts ----------
const DESIGN = {
  ref: `Character design reference sheet of "Gravi", an original cute floating creature mascot. Show the same character three times side by side: front view, 3/4 view, side view, all identical in design and size. Gravi has a soft round mochi-like body shaped like a slightly squashed droplet, no legs, it hovers in the air. Two tiny stubby rounded arms. Big glossy navy eyes, small happy mouth, faint pink blush. One thin curly antenna on top of the head ending in a small glowing warm-yellow five-point star. A glowing electric-cyan circular energy core visible on its belly like a soft gem. Three tiny glowing cyan cubes orbit around its body on a thin faint ring. Clean model sheet, evenly spaced, no labels, no text.`,
  egg: `A cute floating creature egg from the same species as the reference character Gravi. Smooth oval egg in periwinkle with lavender highlights, a few thin glowing electric-cyan crack lines in a zigzag across the middle, cyan light softly leaking from the cracks. A tiny curly antenna with a small yellow star poking out from the top of the shell. One single small glowing cyan cube orbiting the egg on a faint ring. The egg hovers slightly above nothing, tilted a few degrees, looks alive and about to hatch.`,
  bit: `Baby stage of the reference character Gravi: a very small round chubby ball-shaped body, almost a perfect sphere, no arms yet, oversized glossy eyes taking up much of the face, tiny smile, rosy blush. A very short curly antenna with a small dim yellow star. A small faintly glowing cyan dot core on its belly. One tiny glowing cyan cube orbiting it. Hovering, innocent and sleepy-curious expression. Proportions: head and body are one ball, extremely cute baby creature.`,
  byte: `Juvenile stage of the reference character Gravi: bigger droplet-shaped mochi body, two tiny stubby arms, confident cheerful expression, longer curly antenna ending in a bright glowing yellow star. A clearly glowing electric-cyan circular core on its belly. Three glowing cyan cubes orbiting on a faint thin ring. A small soft fin-like tuft at the back of the head. Energetic, ready to work.`,
  kernel: `Adult engineer evolution of the reference character Gravi: slightly larger and sleeker droplet body, two small arms, a sleek translucent visor goggles over its eyes showing tiny scrolling amber code lines, the antenna tip is a glowing yellow star with a tiny blinking cursor shape beside it. A bright intense electric-cyan core on its belly with a subtle hexagon pattern. Five glowing cyan cubes orbiting, some shaped like tiny curly brace symbols { }. A small floating holographic cyan keyboard hovering in front of it. Focused, smart, cool expression.`,
  voyager: `Adult explorer evolution of the reference character Gravi: slightly larger droplet body, two small arms, wearing a flowing warm red scarf and a tiny brown explorer satchel strap, the antenna tip is a glowing yellow star inside a small compass ring. A bright electric-cyan core on its belly. Five glowing cyan cubes orbiting. Holding a tiny brass spyglass in one hand. Adventurous, curious, excited expression.`,
  quill: `Adult scribe evolution of the reference character Gravi: slightly larger droplet body, two small arms, wearing small round golden glasses, the antenna curls into the shape of a feather quill pen with a glowing yellow star at its tip. A bright electric-cyan core on its belly. Instead of cubes, three small floating parchment pages and two glowing cyan cubes orbit around it. Holding a tiny open book. Gentle, wise, thoughtful expression.`,
  core: `Adult balanced evolution of the reference character Gravi: slightly larger droplet body, two small arms, a radiant electric-cyan core on its belly that glows strongly with soft light rays, two thin glowing orbit rings crossing each other like an atom with six glowing cyan cubes, the antenna tip is a big bright yellow star with a tiny sparkle. A short lavender cape-like fin flowing behind its head. Calm, confident, heroic but cute expression.`,
}

// ---------- render ----------
let n = 0
const lines = []
const p = (s = '') => lines.push(s)
const code = (s) => { p('```text'); p(s); p('```') }
const id = () => String(++n).padStart(2, '0')

function entryDesign(key, title, refNote, save, comp = 'single') {
  p(`### ${id()} · ${title}`)
  p(`- 类型：🖼️ 图片　参考图：${refNote}　保存为：\`${save}\``)
  p()
  code(img(DESIGN[key], comp))
  p()
}

function entryAction(formKey, actKey) {
  const f = FORMS[formKey]; const a = ACTIONS[actKey]
  const over = a.byForm?.[formKey] ?? {}
  const keyText = over.key ?? (f.armless && a.keyArmless) ?? a.key
  const vidText = over.vid ?? (f.armless && a.vidArmless) ?? a.vid
  const no = id()
  p(`### ${no} · ${f.zh} · ${a.zh}（${actKey}）`)
  p()
  p(`**① 首帧图** 🖼️　参考图：\`assets/ref/${f.ref}\`　保存为：\`assets/keyframes/${formKey}/${actKey}.png\``)
  p()
  code(img(`${f.form}, ${keyText}`))
  p()
  p(`**② 动画** 🎬　首帧：① 的图　尾帧：${a.loop ? '**同一张图**（无缝循环）' : '同一张图（回到起始姿势）'}　保存为：\`assets/video/${formKey}/${actKey}.mp4\``)
  p()
  code(vid(vidText, true))
  p()
}

function entryEgg(actKey, zh, key, video, loop, save) {
  const no = id()
  p(`### ${no} · 蛋 · ${zh}（${actKey}）`)
  p()
  p(`**① 首帧图** 🖼️　参考图：\`assets/ref/egg.png\`　保存为：\`assets/keyframes/egg/${actKey}.png\``)
  p()
  code(img(key))
  p()
  p(`**② 动画** 🎬　首帧：① 的图　尾帧：${loop ? '**同一张图**（无缝循环）' : '不设置'}　保存为：\`assets/video/egg/${actKey}.mp4\``)
  p()
  code(video.replace('{CAM}', CAMERA(loop)))
  p()
}

p('# Gravi · Flow 即拿即用提示词')
p()
p('> 本文件由 `tools/art/build-flow-prompts.mjs` 自动生成，请勿手改；改提示词请改脚本后重新运行 `node tools/art/build-flow-prompts.mjs`。')
p('> 设定说明见 [prompts.md](./prompts.md)。')
p()
p('## 使用方法')
p()
p('1. **按编号顺序做**，每个代码块就是一次完整输入，点右上角复制 → 粘贴到 Flow。')
p('2. 🖼️ = 图片生成；🎬 = 视频「首尾帧生成」。')
p('3. 「参考图」= 在 Flow 中把该图片作为参考 / 素材（Ingredient）一起带上。')
p('4. 每次生成多张，挑**天线、核心、眼睛、色板都和设定图一致**的；跑偏就重来。')
p('5. 按「保存为」的路径放进仓库，后续脚本会自动处理。')
p()
p('**进度建议**：第一阶段（MVP）做完即可开始联调；第二、三阶段可以边开发边补。')
p()

p('---')
p()
p('## 第一阶段 · MVP')
p()
p('### 设定图')
p()
entryDesign('ref', '物种总设定（最先做）', '无', 'assets/ref/gravi_ref.png', 'sheet')
entryDesign('egg', '蛋 Egg', '`gravi_ref.png`', 'assets/ref/egg.png')
entryDesign('bit', '幼年 Gravi Bit', '`gravi_ref.png`', 'assets/ref/bit.png')
entryDesign('byte', '成长 Gravi Byte', '`gravi_ref.png`', 'assets/ref/byte.png')

p('### 蛋的动作')
p()
entryEgg('idle', '待机',
  'The Gravi egg from the reference image, floating upright, calm, cracks glowing softly.',
  'The egg floats gently up and down, the cyan light in the cracks pulses slowly, the orbiting cube circles once around it.\n\n{CAM}', true)
entryEgg('wobble', '活动时晃动',
  'The Gravi egg from the reference image, tilted to one side mid-wobble, cracks glowing brighter, tiny motion lines beside it.',
  'The egg rocks side to side three times, cyan light flickers in the cracks, the orbiting cube circles once.\n\n{CAM}', true)
entryEgg('hatch', '孵化',
  'The Gravi egg from the reference image, floating upright, cracks glowing very bright, small shell fragments starting to lift at the top.',
  'The egg trembles, cracks spread and glow brighter, the top of the shell pops off and floats away, bright cyan light bursts out, the baby creature (tiny round ball body, no arms, oversized eyes) pops out and blinks curiously.\n\n{CAM}', false)

for (const formKey of ['bit', 'byte']) {
  p(`### ${FORMS[formKey].zh} · 基础动作`)
  p()
  for (const a of BASIC) entryAction(formKey, a)
}

p('---')
p()
p('## 第二阶段 · 补全幼年/成长动作')
p()
for (const formKey of ['bit', 'byte']) {
  p(`### ${FORMS[formKey].zh} · 扩展动作`)
  p()
  for (const a of EXTRA) entryAction(formKey, a)
}

p('---')
p()
p('## 第三阶段 · 完全体')
p()
p('> 先把 4 个完全体的设定图都做出来，确认风格统一后再做动作。')
p()
entryDesign('kernel', '工程师 Gravi Kernel', '`gravi_ref.png` + `byte.png`', 'assets/ref/kernel.png')
entryDesign('voyager', '探险家 Gravi Voyager', '`gravi_ref.png` + `byte.png`', 'assets/ref/voyager.png')
entryDesign('quill', '书写者 Gravi Quill', '`gravi_ref.png` + `byte.png`', 'assets/ref/quill.png')
entryDesign('core', '均衡型 Gravi Core', '`gravi_ref.png` + `byte.png`', 'assets/ref/core.png')
for (const formKey of ['kernel', 'voyager', 'quill', 'core']) {
  p(`### ${FORMS[formKey].zh} · 动作`)
  p()
  for (const a of [...BASIC, ...EXTRA]) entryAction(formKey, a)
}

p('---')
p()
p('## 附加 · 徽章 / UI / 特效')
p()
const extras = [
  ['Antigravity 伙伴徽章', 'assets/emblems/antigravity.png', img('A tiny cute floating companion emblem item for a mascot game, simple iconic shape, readable at 32px: a small glowing periwinkle and cyan orbit ring around a tiny floating star, like a mini planet ring defying gravity. No logos.', 'item')],
  ['Claude Code 伙伴徽章（后期）', 'assets/emblems/claude-code.png', img('A tiny cute floating companion emblem item for a mascot game, simple iconic shape, readable at 32px: a small warm coral-orange eight-ray starburst badge with a soft glow, rounded rays. No logos.', 'item')],
  ['Codex 伙伴徽章（后期）', 'assets/emblems/codex.png', img('A tiny cute floating companion emblem item for a mascot game, simple iconic shape, readable at 32px: a small monochrome black and white rounded terminal window badge with a tiny glowing prompt cursor. No logos.', 'item')],
  ['应用图标（参考图 byte.png）', 'assets/ui/app-icon.png', img('App icon of the juvenile Gravi Byte face close-up from the reference image, smiling, antenna star glowing, inside a rounded square.', 'item', 'BACKGROUND: soft periwinkle to indigo gradient inside the rounded square, plain white outside, no text.')],
  ['托盘图标', 'assets/ui/tray-icon.png', img('Minimal simplified icon of the Gravi head silhouette with its curly antenna and star, two-color periwinkle and cyan, bold simple shapes, readable at 16px.', 'item')],
  ['Token 经验粒子', 'assets/ui/token-cube.png', img('A single tiny glowing electric-cyan cube with a bright white highlight and soft cyan glow, isometric view.', 'item')],
  ['升级光环', 'assets/ui/levelup-burst.png', img('A circular burst of cyan and yellow light rays and small star sparkles, radial, symmetric, no character.', 'fx')],
  ['进化白光剪影', 'assets/ui/evolve-glow.png', img('A bright radiant white and cyan light silhouette of a round floating creature with a curly antenna, glowing energy aura, no inner details.', 'fx')],
  ['闪光色设定（可选，参考图 byte.png）', 'assets/ref/byte_shiny.png', img('Shiny rare color variant of the juvenile Gravi Byte from the reference image, identical design and pose, but body in pearl white with soft pastel rainbow iridescent highlights, core glowing warm gold instead of cyan, orbiting cubes gold. Keep navy outlines.')],
]
for (const [title, save, prompt] of extras) {
  p(`### ${id()} · ${title}`)
  p(`- 类型：🖼️ 图片　保存为：\`${save}\``)
  p()
  code(prompt)
  p()
}

mkdirSync(dirname(out), { recursive: true })
writeFileSync(out, lines.join('\n'), 'utf8')
console.log(`Wrote ${out} (${n} entries)`)
