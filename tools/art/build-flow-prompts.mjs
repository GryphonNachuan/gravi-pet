// Generates docs/art/flow-prompts.md: ready-to-paste Google Flow prompts.
// Style: Pixel Art + Digimon-inspired Digital Monster (GBA / DS monster-tamer sprite aesthetic).
// Edit wording here, then run:
//   node tools/art/build-flow-prompts.mjs
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const out = resolve(root, 'docs/art/flow-prompts.md')

// ---------- style blocks ----------
const STYLE = `STYLE: crisp retro Japanese digital monster RPG pixel art sprite (GBA / Nintendo DS monster-tamer aesthetic), clean 1px near-black pixel outline (#0B0D18), vibrant 3-tone pixel cel-shading with crisp specular highlights, cool-cute cyber creature proportions, bold readable silhouette, sharp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no smooth vector lines, no pillow shading.
PALETTE: dark obsidian-navy cyber body #242942, cool steel-indigo highlights #4A5580, deep abyssal shadows #141729, glowing electric cyan digital energy #38E8FF, fiery amber-gold accents #FFB830, crisp white pixel shine. Absolutely no green on the character.`

const BG_GREEN = `BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.`

const COMP = {
  single: `COMPOSITION: single digital monster sprite, full body, centered, dynamic 3/4 front RPG battle-sprite pose, occupying about 60% of the frame, generous empty margin on all sides.`,
  sheet: `COMPOSITION: three pixel art sprites side by side (front view, 3/4 battle view, side view), evenly spaced, identical scale and proportions, generous margins.`,
  item: `COMPOSITION: single small pixel art icon/item centered, about 45% of the frame, generous empty margin on all sides.`,
  fx: `COMPOSITION: single pixel art visual effect centered, about 70% of the frame, generous empty margin on all sides.`,
}
const img = (body, comp = 'single', bg = BG_GREEN) => `${body}\n\n${STYLE}\n${COMP[comp]}\n${bg}`

const CAMERA = (loop) => `CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art monster stays centered at the same size for the whole clip. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Maintain crisp retro 2D pixel art sprite animation look (12fps snappy game-sprite motion, no 3D rotation, no blur). Keep the exact same character design, colors and dark pixel outlines as the first frame.${loop ? ' The last frame returns cleanly to the first frame pose for a seamless loop.' : ''} No text.`
const vid = (body, loop = true) => `${body}\n\n${CAMERA(loop)}`

// ---------- forms ----------
const FORMS = {
  bit: {
    zh: '幼年期 Gravi Bit',
    ref: 'bit.png',
    form: 'The In-Training pixel art digital monster Gravi Bit from the reference image (compact round spiky-cute head-body critter with no limbs, two short swept-back digital ear-fins, expressive sharp-cute eyes, tiny cheeky fang grin, short zigzag antenna with a glowing pixel star, small cyan diamond data-core on its chest, one orbiting pixel data cube)',
    armless: true,
  },
  byte: {
    zh: '成长期 Gravi Byte',
    ref: 'byte.png',
    form: 'The Rookie-stage pixel art digital monster Gravi Byte from the reference image (compact energetic hovering cyber-critter with stubby clawed hands and small tucked feet, twin swept-back ear-fins, bold expressive eyes and confident grin, curly zigzag antenna with a bright pixel yellow star, glowing electric-cyan diamond core on its chest, floating cyan anti-gravity ring and three orbiting pixel data cubes)',
  },
  kernel: {
    zh: '完全体·工程师 Gravi Kernel',
    ref: 'kernel.png',
    form: 'The Champion/Ultimate engineer pixel art digital monster Gravi Kernel from the reference image (sleek armored cyber-monster, glowing amber-code pixel visor over eyes, cybernetic gauntlets, glowing cyan hexagonal chest core, floating pixel cape of data streams, orbiting pixel cubes and curly-brace runes { })',
  },
  voyager: {
    zh: '完全体·探险家 Gravi Voyager',
    ref: 'voyager.png',
    form: 'The Champion/Ultimate explorer pixel art digital monster Gravi Voyager from the reference image (agile winged cyber-monster, pilot goggles on forehead, flowing vibrant red pixel scarf, twin glowing cyan anti-gravity wing thrusters, compass-star antenna, holding a pixel brass-cyan scanner scope)',
  },
  quill: {
    zh: '完全体·书写者 Gravi Quill',
    ref: 'quill.png',
    form: 'The Champion/Ultimate sage pixel art digital monster Gravi Quill from the reference image (mystic digital wizard-monster, dark indigo pixel mantle with gold trim, small glowing round glasses, quill-shaped star antenna, floating pixel grimoire and orbiting glowing data scrolls)',
  },
  core: {
    zh: '完全体·均衡型 Gravi Core',
    ref: 'core.png',
    form: 'The Champion/Ultimate celestial-paladin pixel art digital monster Gravi Core from the reference image (heroic radiant hovering cyber-monster, blazing cyan crystal core on chest, twin crossing pixel orbit rings with six glowing data cubes, crystalline energy wings, bright star crest on head)',
  },
}

// ---------- actions ----------
const ACTIONS = {
  idle: {
    zh: '待机', loop: true,
    key: 'alert RPG battle-ready hovering idle pose, confident slight grin, eyes sharp and lively, glowing cyan core steady.',
    keyArmless: 'bouncy hovering idle pose, cheeky small fang smile, ear-fins perked up, eyes lively.',
    vid: 'Snappy retro RPG sprite idle animation: the monster bobs gently up and down while hovering, ear-fins twitch slightly, blinks once, the cyan chest core pulses, and the orbiting pixel cubes slowly circle around it.',
  },
  think: {
    zh: '思考', loop: true,
    key: 'thinking pose, one clawed hand on its chin, eyes looking upward in concentration, a crisp pixel-art cyan speech bubble with three loading dots floating above its head, antenna star glowing brighter.',
    keyArmless: 'thinking pose, body tilted sideways, eyes looking up intently, a crisp pixel-art cyan speech bubble with three loading dots floating above its head, antenna star glowing brighter.',
    vid: 'The monster taps its chin thoughtfully (or tilts side to side), eyes glance left and right, the three pixel dots in the bubble light up one by one in sequence, antenna star blinks.',
    vidArmless: 'The little monster tilts left and right thoughtfully, ear-fins wiggle, the three pixel dots in the bubble light up one by one in sequence, antenna star blinks.',
  },
  work: {
    zh: '工作', loop: true,
    key: 'energetic coding/battle-action pose, leaning forward with intense focused eyes, both hands rapidly typing on a floating glowing cyan pixel holographic terminal keyboard in front of it, small pixel sparks flying.',
    keyArmless: 'energetic working pose, hovering excitedly over a small floating glowing cyan pixel keyboard, headbutting/bouncing onto the keys with determined eyes, tiny pixel sparks.',
    vid: 'Snappy pixel animation: the monster rapidly taps the glowing holographic pixel keyboard, cyan pixel sparks and tiny binary bits pop upward from the keys, orbiting cubes spin fast, ear-fins vibrate with energy.',
    vidArmless: 'Snappy pixel animation: the little monster bounces rapidly up and down onto the glowing pixel keyboard, keys flash cyan with pixel sparks on each bounce, the orbiting cube spins fast.',
    byForm: {
      voyager: {
        key: 'agile scouting pose, peering through its glowing cyan scanner scope at a floating holographic pixel map/browser window, red pixel scarf billowing, excited expression.',
        vid: 'The monster scans through its scope, then taps the floating holographic pixel window which scrolls with glowing lines, red pixel scarf flutters briskly, wing thrusters flicker.',
      },
      quill: {
        key: 'mystic scribing pose, floating beside an open pixel grimoire, writing rapidly in mid-air with a glowing cyan quill-staff as pixel runes appear on floating data scrolls.',
        vid: 'The monster waves its glowing quill-staff in snappy strokes, cyan pixel runes light up line by line on the floating scrolls, mantle hems flutter softly.',
      },
    },
  },
  happy: {
    zh: '完成·开心', loop: false,
    key: 'classic RPG victory pose, both arms thrust upward in triumph, eyes closed in happy arcs, big cheerful grin, crisp yellow and cyan pixel sparkles bursting around it.',
    keyArmless: 'joyful RPG victory bounce, stretched upward mid-hop, happy closed arc eyes, big cheeky grin, yellow and cyan pixel sparkles bursting around it.',
    vid: 'Classic RPG victory animation: the monster hops up energetically, pumps both arms (or spins happily in mid-air), pixel stars and sparkles pop around it, then lands back smoothly to the starting pose.',
    vidArmless: 'Classic RPG victory animation: the little monster bounces high, does a joyful spin in mid-air, pixel stars pop around it, then settles back to the starting pose.',
  },
  error: {
    zh: '报错', loop: false,
    key: 'classic RPG hit/confused status pose, swirly pixel spiral eyes, tilted off-balance, a pixel sweat drop and a tiny gray pixel smoke puff rising from its antenna, chest core flickering dim.',
    vid: 'Classic RPG dizzy status animation: the monster wobbles side to side with spinning spiral eyes, a tiny pixel smoke puff drifts up from the antenna, then it shakes itself sharply and recovers to the starting pose.',
  },
  sleep: {
    zh: '睡觉', loop: true,
    key: 'peaceful sleeping pose hovering low, curled slightly, eyes shut calmly, crisp cyan pixel "Z" letters floating above its head, chest core dimmed to a soft pulse.',
    vid: 'Slow cozy pixel sleep animation: the monster gently breathes and drifts slightly up and down, pixel "Z" letters float upward and pop away one by one, chest core glows softly.',
  },
  drag: {
    zh: '被拖拽', loop: true,
    key: 'dangling surprised pose as if lifted by its scruff/top of head, limbs kicking slightly, wide startled pixel eyes and small "o" mouth.',
    keyArmless: 'dangling surprised pose as if lifted by the top of its head, body stretched slightly, ear-fins drooping, wide startled pixel eyes and small "o" mouth.',
    vid: 'The monster dangles and swings slightly left and right while kicking its little limbs (or wiggling its ear-fins), blinking in surprise.',
    vidArmless: 'The little monster dangles and swings gently left and right, ear-fins wiggling, blinking in surprise.',
  },
  alert: {
    zh: '待审批提醒', loop: true,
    key: 'urgent RPG alert pose, one arm raised waving briskly, wide eager eyes, a bold yellow pixel exclamation mark "!" flashing above its head, antenna star blazing.',
    keyArmless: 'urgent RPG alert pose, bouncing tall with ear-fins straight up, wide eager eyes, a bold yellow pixel exclamation mark "!" above its head, antenna star blazing.',
    vid: 'The monster waves eagerly and hops in place, the yellow pixel exclamation mark pulses bigger and smaller, antenna star flashes brightly.',
    vidArmless: 'The little monster hops eagerly in place, ear-fins flapping, the yellow pixel exclamation mark pulses bigger and smaller, antenna star flashes.',
  },
  levelup: {
    zh: '升级', loop: false,
    key: 'epic RPG level-up power surge pose, chest puffed out, arms raised wide, eyes shining with bright pixel star highlights, blazing cyan energy aura and rising pixel data cubes spiraling upward.',
    keyArmless: 'epic RPG level-up power surge pose, puffed up proudly, eyes shining with bright pixel star highlights, blazing cyan energy aura and rising pixel data cubes spiraling upward.',
    vid: 'Epic RPG level-up animation: the cyan chest core flares brightly, pixel energy rings expand outward and cyan pixel cubes spiral upward around the monster, it strikes a proud heroic pose, then returns to the starting pose.',
  },
}
const BASIC = ['idle', 'think', 'work', 'happy', 'error', 'sleep']
const EXTRA = ['drag', 'alert', 'levelup']

// ---------- static design prompts ----------
const DESIGN = {
  ref: `Character sprite design reference sheet of "Gravi Byte", an original cool-cute Rookie-stage digital monster mascot (classic Digimon-inspired GBA/DS RPG style, completely original creature). Show the same character three times side by side: front view, 3/4 battle view, side view, identical in design and pixel scale. Gravi Byte is a compact hovering cyber-critter with a dark obsidian-navy body and cool steel-indigo accents, twin swept-back spiky-cute ear-fins, bold glowing amber-gold eyes with crisp white pixel shine, a confident little fang grin, two stubby clawed arms and small tucked feet floating off the ground. A zigzag curly antenna on top of its head ends in a bright glowing amber-gold pixel star. A glowing electric-cyan diamond energy core sits on its chest. A thin glowing cyan anti-gravity ring and three tiny glowing cyan pixel cubes orbit around it. Clean pixel model sheet, evenly spaced, no labels, no text.`,
  egg: `A retro digital monster egg ("Digitama" style) matching the reference sprite Gravi. Crisp pixel art oval egg hovering slightly in mid-air: dark obsidian-navy shell with steel-indigo highlights, decorated with bold glowing electric-cyan geometric circuit stripes and pixel chevron patterns, subtle glowing cyan cracks across the center, a tiny amber-gold pixel antenna spark poking from the top, and one small glowing cyan pixel cube orbiting it. Classic dark-cyber monster-tamer egg aesthetic, sleek and mysterious.`,
  bit: `In-Training (Baby II) stage of the reference pixel art digital monster Gravi: a tiny compact round spiky-cute head-only digital critter with no arms or legs, hovering slightly. Features a dark obsidian-navy body, twin short swept-back dark ear-fins, oversized expressive glowing amber-gold eyes with crisp white pixel shine, a cheeky tiny fang smile, a short zigzag antenna with a small amber-gold pixel star, a tiny cyan diamond core dot on its front, and one small glowing cyan pixel cube orbiting it. Classic baby dark-cyber digital monster silhouette.`,
  byte: `Rookie stage of the reference pixel art digital monster Gravi: energetic compact hovering cyber-critter matching the reference sheet, dark obsidian-navy body with cool steel-indigo highlights, twin swept-back ear-fins, confident glowing amber-gold eyes and small fang grin, two stubby clawed arms and small tucked feet levitating off the ground, zigzag antenna ending in a bright amber-gold pixel star, glowing electric-cyan diamond core on its chest, glowing cyan anti-gravity ring with three orbiting pixel data cubes. Classic Rookie digital monster RPG battle pose.`,
  kernel: `Champion/Ultimate Engineer evolution of the reference pixel art digital monster Gravi: sleek taller armored cyber-monster with dark charcoal-obsidian and midnight-indigo data-armor plates, a cool translucent visor over its eyes displaying glowing amber-gold pixel code lines, sleek dark cybernetic clawed gauntlets, a blazing cyan hexagonal core on its chest, a flowing holographic cyan data-stream cape, and five orbiting pixel cubes mixed with tiny glowing cyan curly-brace runes { }. Cool heroic dark cyber-monster silhouette.`,
  voyager: `Champion/Ultimate Explorer evolution of the reference pixel art digital monster Gravi: agile heroic winged cyber-monster, dark obsidian-navy body with steel-indigo trim, aviator goggles resting on its forehead, a bold flowing crimson-red pixel scarf, twin glowing electric-cyan anti-gravity energy wing thrusters on its back, antenna star framed by a pixel compass ring, glowing cyan chest core, holding a small pixel dark-steel and cyan scanner scope, five orbiting pixel cubes. Adventurous dark-cyber RPG hero silhouette.`,
  quill: `Champion/Ultimate Sage evolution of the reference pixel art digital monster Gravi: mystic dark digital wizard-monster wearing a floating abyssal-black and midnight-indigo pixel mantle with amber-gold trim, small glowing golden pixel glasses, antenna curled like a glowing feather quill with an amber-gold star tip, bright cyan diamond core on its chest, holding a glowing cyan quill-staff, with an open floating dark-bound pixel grimoire and glowing data scrolls orbiting alongside cyan pixel cubes. Wise dark-cyber RPG mage-monster silhouette.`,
  core: `Champion/Ultimate Balanced Celestial evolution of the reference pixel art digital monster Gravi: heroic radiant hovering dark cyber-paladin monster, sleek obsidian-navy and midnight-indigo armor body with crisp amber-gold trim, a blazing electric-cyan crystal core on its chest emitting crisp pixel light rays, twin crossing glowing pixel orbit rings like an atom with six orbiting cyan cubes, crystalline cyan energy wings, and a bright amber-gold star crest on its head. Noble iconic digital monster evolution silhouette.`,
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

function entryEgg(actKey, zh, key, video, loop) {
  const no = id()
  p(`### ${no} · 数码蛋 · ${zh}（${actKey}）`)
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

p('# Gravi · Flow 即拿即用提示词（像素风 × 数码宝贝风格）')
p()
p('> 本文件由 `tools/art/build-flow-prompts.mjs` 自动生成，请勿手改；改提示词请改脚本后重新运行 `node tools/art/build-flow-prompts.mjs`。')
p('> 设定说明见 [prompts.md](./prompts.md)。')
p()
p('## 使用方法')
p()
p('1. **按编号顺序做**，每个代码块就是一次完整输入，点右上角复制 → 粘贴到 Flow。')
p('2. 🖼️ = 图片生成；🎬 = 视频「首尾帧生成」。')
p('3. 比例建议：`01` 选 **16:9**；`02–04` / `26–29` / `66–74` 选 **1:1**；所有动作的 **① 首帧图** 选 **16:9**（对齐 Veo 视频比例）。')
p('4. 「参考图」= 在 Flow 中点该图的 **添加到提示**（或输入框左边的 `+`）。')
p('5. 每次生成多张（x4 / x2），挑**像素边缘干净、耳朵/天线/核心/色板与设定图一致**的；跑偏就重来。')
p('6. 像素视频在 Veo 里可能会有轻微平滑感，属于正常现象——后期处理脚本抽帧后会自动缩放到真像素分辨率（如 64×64 / 96×96 最近邻缩放），立刻还原硬朗像素感。')
p()
p('**进度建议**：第一阶段（01–19）做完即可联调；第二、三阶段边开发边补。')
p()

p('---')
p()
p('## 第一阶段 · MVP')
p()
p('### 设定图')
p()
entryDesign('ref', '物种总设定（最先做）', '无', 'assets/ref/gravi_ref.png', 'sheet')
entryDesign('egg', '数码蛋 Egg', '`gravi_ref.png`', 'assets/ref/egg.png')
entryDesign('bit', '幼年期 Gravi Bit', '`gravi_ref.png`', 'assets/ref/bit.png')
entryDesign('byte', '成长期 Gravi Byte', '`gravi_ref.png`', 'assets/ref/byte.png')

p('### 数码蛋的动作')
p()
entryEgg('idle', '待机',
  'The pixel art digital monster egg from the reference image, hovering upright, calm, cyan circuit patterns glowing softly.',
  'Snappy pixel animation: the egg hovers gently up and down, the cyan pixel circuit stripes pulse softly, the orbiting pixel cube circles once around it.\n\n{CAM}', true)
entryEgg('wobble', '活动时晃动',
  'The pixel art digital monster egg from the reference image, tilted to one side mid-wobble, cyan circuit cracks glowing brighter, crisp pixel motion lines beside it.',
  'Snappy pixel animation: the egg rocks energetically side to side three times, cyan light flickers brightly in the circuit cracks, the orbiting pixel cube spins around it.\n\n{CAM}', true)
entryEgg('hatch', '孵化',
  'The pixel art digital monster egg from the reference image, hovering upright, cyan cracks glowing intensely, top pixel shell pieces starting to burst apart with bright cyan pixel sparks.',
  'Classic digital egg hatching pixel animation: the egg trembles, cyan cracks flare brightly, pixel shell shards pop off and dissolve into cyan data cubes, bright flash clears to reveal the tiny round spiky-cute baby monster Gravi Bit blinking curiously.\n\n{CAM}', false)

for (const formKey of ['bit', 'byte']) {
  p(`### ${FORMS[formKey].zh} · 基础动作`)
  p()
  for (const a of BASIC) entryAction(formKey, a)
}

p('---')
p()
p('## 第二阶段 · 补全幼年期 / 成长期动作')
p()
for (const formKey of ['bit', 'byte']) {
  p(`### ${FORMS[formKey].zh} · 扩展动作`)
  p()
  for (const a of EXTRA) entryAction(formKey, a)
}

p('---')
p()
p('## 第三阶段 · 完全体进化分支')
p()
p('> 先把 4 个完全体的设定图（26–29）都做出来，确认像素风格与进化气势统一后再做动作。')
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
  ['Antigravity 伙伴徽章', 'assets/emblems/antigravity.png', img('A tiny crisp pixel art floating digital crest item for a monster-tamer RPG, readable at 32px: a dark obsidian-navy and glowing electric-cyan orbit ring around a tiny amber-gold pixel star, defying gravity. No logos.', 'item')],
  ['Claude Code 伙伴徽章（后期）', 'assets/emblems/claude-code.png', img('A tiny crisp pixel art floating digital crest item for a monster-tamer RPG, readable at 32px: a warm coral-orange eight-ray pixel starburst emblem set on a dark charcoal badge with a soft pixel glow. No logos.', 'item')],
  ['Codex 伙伴徽章（后期）', 'assets/emblems/codex.png', img('A tiny crisp pixel art floating digital crest item for a monster-tamer RPG, readable at 32px: a sleek monochrome obsidian-black and white pixel terminal window badge with a glowing cyan prompt cursor. No logos.', 'item')],
  ['应用图标（参考图 byte.png）', 'assets/ui/app-icon.png', img('Pixel art app icon of the Rookie digital monster Gravi Byte face close-up from the reference image, confident grin, glowing amber eyes, ear-fins and glowing star antenna, framed inside a sleek rounded square.', 'item', 'BACKGROUND: deep midnight-black to dark navy subtle pixel cyber grid inside the rounded square, plain white outside, no text.')],
  ['托盘图标', 'assets/ui/tray-icon.png', img('Minimal crisp 16x16 style pixel art icon of Gravi head silhouette with twin ear-fins and star antenna, high-contrast dark obsidian and electric cyan, bold readable shape.', 'item')],
  ['Token 经验粒子', 'assets/ui/token-cube.png', img('A single tiny crisp pixel art glowing electric-cyan isometric data cube with bright white pixel edge highlight.', 'item')],
  ['升级光环', 'assets/ui/levelup-burst.png', img('A crisp pixel art RPG level-up burst: radial cyan and warm yellow pixel light rays and pixel star sparkles, symmetric, no character.', 'fx')],
  ['进化白光剪影', 'assets/ui/evolve-glow.png', img('A classic digital monster evolution silhouette: bright glowing white-and-cyan pixel energy aura in the shape of a hovering spiky-eared creature, surrounded by swirling pixel data bits, no inner details.', 'fx')],
  ['闪光色设定（可选，参考图 byte.png）', 'assets/ref/byte_shiny.png', img('Rare shiny variant of the Rookie pixel art digital monster Gravi Byte from the reference image, identical pixel design and pose, but body in pearl-white and silver-lavender with warm gold energy core and gold orbiting pixel cubes. Keep dark navy pixel outlines.')],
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
