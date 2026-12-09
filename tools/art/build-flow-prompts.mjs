// Generates docs/art/flow-prompts.md: ready-to-paste Google Flow prompts.
// Style: Minimalist Dark Pixel Art + Classic Digimon-inspired Creature (clean, low-detail, no heavy cyber clutter).
// Edit wording here, then run:
//   node tools/art/build-flow-prompts.mjs
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const out = resolve(root, 'docs/art/flow-prompts.md')

// ---------- style blocks ----------
const STYLE = `STYLE: minimalist retro Japanese monster-tamer pixel art sprite (classic GBA / virtual pet aesthetic), clean 1px near-black pixel outline (#0D0E17), simple 2-to-3 tone flat pixel shading, uncluttered clean silhouette, cute-cool dark little creature proportions, crisp nearest-neighbor pixels, no anti-aliasing, no blurry gradients, no complex armor or mechanical details, no sci-fi clutter.
PALETTE: deep charcoal-navy body #26283B, muted slate highlight #494E6E, dark shadow #151624, warm amber-gold eyes and small accents #FFB830, single soft cyan gem accent #45E3FF, crisp white eye shine. Absolutely no green on the character.`

const BG_GREEN = `BACKGROUND: perfectly flat solid pure green chroma key background #00FF00, no gradient, no floor, no cast shadow, no reflections, no grid lines, no UI, no text, no watermark, no border.`

const COMP = {
  single: `COMPOSITION: single minimalist pixel art creature sprite, full body, centered, 3/4 front view, occupying about 55% of the frame, generous empty margin on all sides.`,
  sheet: `COMPOSITION: three minimalist pixel art sprites side by side (front view, 3/4 view, side view), evenly spaced, identical scale and proportions, generous margins.`,
  item: `COMPOSITION: single tiny minimalist pixel art icon centered, about 45% of the frame, generous empty margin on all sides.`,
  fx: `COMPOSITION: single simple pixel art visual effect centered, about 65% of the frame, generous empty margin on all sides.`,
}
const img = (body, comp = 'single', bg = BG_GREEN) => `${body}\n\n${STYLE}\n${COMP[comp]}\n${bg}`

const CAMERA = (loop) => `CAMERA & SCENE: locked-off static camera, no zoom, no pan, no camera shake. The pixel art creature stays centered at the same size for the whole clip, with the entire character (ears, feet, tail, thought bubbles, smoke puffs and pads) completely inside the frame and generous green margin on all sides; never crop any part. Perfectly flat solid pure green #00FF00 background for the entire video, no shadow, no lighting change on the background, no new objects entering. Clean retro 2D pixel sprite animation (snappy 10-12fps classic handheld game motion, no 3D rotation, no blur). Keep the exact same minimalist character design, dark colors and pixel outlines as the first frame.${loop ? ' The last frame returns cleanly to the first frame pose for a seamless loop.' : ''} No text.`
const vid = (body, loop = true) => `${body}\n\n${CAMERA(loop)}`

// ---------- forms ----------
const FORMS = {
  bit: {
    zh: '幼年期 Gravi Bit',
    ref: 'bit.png',
    form: 'The minimalist baby pixel art dark creature Gravi Bit from the reference image (tiny round charcoal-navy puff creature with no arms or legs, two small pointy ears, big amber-gold eyes, tiny fang smile, a small cyan gem dot on its belly)',
    armless: true,
  },
  byte: {
    zh: '成长期 Gravi Byte',
    ref: 'byte.png',
    form: 'The minimalist Rookie-stage pixel art dark creature Gravi Byte from the reference image (compact charcoal-navy little monster with twin swept-back pointy ears, bright amber-gold eyes, small fang grin, short stubby arms, small feet hovering slightly, a little tail, a small cyan diamond gem on its chest, and one tiny floating yellow star spark beside it)',
  },
  kernel: {
    zh: '完全体·工程师 Gravi Kernel',
    ref: 'kernel.png',
    form: 'The minimalist evolved dark pixel creature Gravi Kernel from the reference image (sleek dark charcoal-navy monster wearing simple brass-gold goggles on its forehead and a short dark slate scarf-cape, bright amber eyes, glowing cyan chest gem, one small floating cyan cube beside it)',
  },
  voyager: {
    zh: '完全体·探险家 Gravi Voyager',
    ref: 'voyager.png',
    form: 'The minimalist evolved dark pixel creature Gravi Voyager from the reference image (agile dark charcoal-navy monster with a flowing deep-red pixel scarf, small dark bat-like wings on its back, bright amber eyes, cyan chest gem, holding a tiny brass spyglass)',
  },
  quill: {
    zh: '完全体·书写者 Gravi Quill',
    ref: 'quill.png',
    form: 'The minimalist evolved dark pixel creature Gravi Quill from the reference image (mystic dark charcoal-navy mage creature wearing a simple dark cloak with gold trim and tiny round glasses, bright amber eyes, cyan chest gem, holding a small glowing feather quill)',
  },
  core: {
    zh: '完全体·均衡型 Gravi Core',
    ref: 'core.png',
    form: 'The minimalist evolved dark pixel creature Gravi Core from the reference image (noble dark charcoal-navy creature with small golden horns, a pair of simple glowing cyan mini-wings, bright amber eyes, radiant cyan diamond chest gem, two tiny floating golden star sparks)',
  },
}

// ---------- actions ----------
const ACTIONS = {
  idle: {
    zh: '待机', loop: true,
    key: 'calm hovering idle pose, slight confident smile, ears perked up, chest gem softly lit.',
    keyArmless: 'gentle bouncing idle pose, tiny cheeky fang smile, small pointy ears perked up.',
    vid: 'Simple classic handheld game idle animation: the creature bobs gently up and down, blinks once, ears twitch slightly, tail sways softly.',
  },
  think: {
    zh: '思考', loop: true,
    key: 'thinking pose, one small hand on its chin, eyes looking upward, a simple small pixel thought bubble with three dots above its head.',
    keyArmless: 'thinking pose, tilted slightly to one side, eyes looking upward, a simple small pixel thought bubble with three dots above its head.',
    vid: 'Simple pixel animation: the creature taps its chin (or tilts slightly) with small gentle motion, eyes glance sideways, the three dots in the thought bubble appear one by one while keeping the entire thought bubble and feet completely inside the frame.',
    vidArmless: 'Simple pixel animation: the little round limbless creature tilts gently left and right, ears wiggle, the three dots in the thought bubble appear one by one while keeping the entire thought bubble completely inside the frame.',
  },
  work: {
    zh: '工作', loop: true,
    key: 'focused working pose, leaning forward tapping on a simple small dark pixel notepad/tablet floating in front of it, determined eyes, tiny yellow spark.',
    keyArmless: 'focused working pose, bouncing eagerly on a tiny dark pixel button/pad in front of it, determined eyes, tiny yellow spark.',
    vid: 'Snappy retro pixel animation: the creature stays in place and taps quickly and rhythmically on the small floating pad, little pixel sparks pop up gently, ears bounce slightly with focus, feet stay completely inside the frame.',
    vidArmless: 'Snappy retro pixel animation: the little round creature (STRICTLY no arms and no legs—keep its round limbless ball body throughout) makes small gentle bounces in place onto the tiny pad, little pixel sparks pop up on each bounce, keeping both ear tips and the entire pad well inside the frame.',
    byForm: {
      voyager: {
        key: 'scouting pose, holding its tiny spyglass up to one eye looking ahead, red pixel scarf fluttering gently, excited expression.',
        vid: 'The creature peers through its spyglass, nods eagerly, small wings flap slowly and red scarf flutters.',
      },
      quill: {
        key: 'writing pose, jotting on a small floating pixel parchment page with its glowing feather quill, calm focused expression.',
        vid: 'The creature moves its feather quill briskly across the small floating page, tiny light dots appear on the page, cloak hem sways softly.',
      },
    },
  },
  happy: {
    zh: '完成·开心', loop: false,
    key: 'happy victory pose, both arms raised up, joyful closed arc eyes, wide grin, a few crisp yellow pixel sparkles around it.',
    keyArmless: 'happy victory hop, stretched upward joyfully, closed arc eyes, wide grin, a few crisp yellow pixel sparkles around it.',
    vid: 'Classic virtual pet happy animation: the creature makes a small cheerful hop in place (staying low enough that ear tips and feet never leave the frame), waves its arms happily, tiny yellow pixel stars pop around it, then lands back to the starting pose.',
    vidArmless: 'Classic virtual pet happy animation: the little creature bounces up joyfully in place, does a cute spin, tiny yellow pixel stars pop around it, then settles back.',
  },
  error: {
    zh: '报错', loop: false,
    key: 'classic RPG dizzy pose, pixel spiral eyes, tilted slightly, a tiny pixel sweat drop and a small gray puff of smoke above its head.',
    vid: 'Classic RPG confused animation: the creature wobbles side to side dizzily with spiral eyes, a small compact gray smoke puff drifts slightly upward (staying well inside the top of the frame), then it shakes its head and recovers with feet fully visible.',
  },
  sleep: {
    zh: '睡觉', loop: true,
    key: 'cozy sleeping pose resting low, curled slightly, eyes peacefully shut, simple small pixel "Z" letters floating above its head.',
    vid: 'Slow cozy virtual pet sleep animation: the creature gently breathes up and down, small pixel "Z" letters drift upward and fade one by one.',
  },
  drag: {
    zh: '被拖拽', loop: true,
    key: 'surprised dangling pose as if lifted by the top of its head, little legs kicking, wide startled eyes and tiny "o" mouth.',
    keyArmless: 'surprised dangling pose as if lifted by the top of its head, ears drooping slightly, wide startled eyes and tiny "o" mouth.',
    vid: 'The creature dangles and sways gently left and right, kicking its little feet (or wiggling ears), blinking in surprise.',
    vidArmless: 'The little creature dangles and sways gently left and right, wiggling its ears, blinking in surprise.',
  },
  alert: {
    zh: '待审批提醒', loop: true,
    key: 'attention pose, one arm raised waving, wide eager eyes, a bold simple yellow pixel exclamation mark "!" above its head.',
    keyArmless: 'attention pose, stretched upright with ears tall, wide eager eyes, a bold simple yellow pixel exclamation mark "!" above its head.',
    vid: 'The creature waves eagerly and hops in place, the yellow pixel exclamation mark bounces up and down.',
    vidArmless: 'The little creature hops eagerly in place, ears flapping, the yellow pixel exclamation mark bounces up and down.',
  },
  levelup: {
    zh: '升级', loop: false,
    key: 'proud level-up pose, arms spread wide, eyes shining, chest cyan gem glowing brightly, a few simple golden and cyan pixel stars rising upward.',
    keyArmless: 'proud level-up pose, puffed up happily, eyes shining, belly cyan gem glowing brightly, a few simple golden and cyan pixel stars rising upward.',
    vid: 'Clean classic RPG level-up animation: the chest gem shines brightly, a simple ring of golden and cyan pixel stars spirals upward around the creature, it strikes a proud pose, then returns to the starting pose.',
  },
}
const BASIC = ['idle', 'think', 'work', 'happy', 'error', 'sleep']
const EXTRA = ['drag', 'alert', 'levelup']

// ---------- static design prompts ----------
const DESIGN = {
  ref: `Minimalist pixel art sprite reference sheet of "Gravi Byte", an original cool-cute Rookie-stage dark little creature (classic Digimon / virtual pet GBA sprite feel, very clean and uncluttered, completely original). Show the same creature three times side by side: front view, 3/4 view, side view, identical in design and pixel scale. Gravi Byte has a compact deep charcoal-navy body, twin swept-back pointy ears, bright warm amber-gold eyes with crisp white shine, a tiny playful fang grin, short stubby arms, small tucked feet hovering slightly, a small pointed tail, a single small glowing cyan diamond gem on its chest, and one tiny floating golden pixel star beside it. Keep shapes simple and iconic, no armor, no circuits, no busy rings, no labels, no text.`,
  egg: `A minimalist retro monster egg ("Digitama" feel) matching the reference pixel creature Gravi. Clean oval pixel egg hovering slightly: deep charcoal-navy shell with muted slate shading, decorated with just two simple bold cyan chevron bands and a tiny glowing crack in the middle, and one tiny floating golden star spark above it. Very clean, iconic, not cluttered.`,
  bit: `Minimalist In-Training (Baby) stage of the reference dark pixel creature Gravi: a tiny compact round charcoal-navy puff creature with no arms or legs, hovering slightly. Two small pointy ears, big expressive warm amber-gold eyes with crisp white shine, a tiny cheeky fang smile, and one tiny cyan gem dot on its belly. Super clean classic virtual-pet baby monster silhouette, no extra accessories.`,
  byte: `Minimalist Rookie stage of the reference dark pixel creature Gravi matching the reference sheet: compact deep charcoal-navy little monster with twin swept-back pointy ears, bright amber-gold eyes, tiny fang grin, short stubby arms, small feet hovering slightly, a little tail, a single small cyan diamond gem on its chest, and one tiny floating golden pixel star beside it. Clean classic handheld monster RPG pose.`,
  kernel: `Minimalist evolved Engineer form of the reference dark pixel creature Gravi: sleek slightly taller dark charcoal-navy monster with larger swept-back ears, wearing a simple pair of dark brass-gold goggles resting on its forehead and a short dark slate scarf-cape, bright amber-gold eyes, glowing cyan diamond chest gem, and one small floating cyan cube beside it. Clean organic creature silhouette, no heavy armor.`,
  voyager: `Minimalist evolved Explorer form of the reference dark pixel creature Gravi: agile dark charcoal-navy monster wearing a flowing deep-red pixel scarf, a pair of small dark bat-like wings on its back, bright amber-gold eyes, glowing cyan chest gem, holding a tiny brass spyglass in one hand. Clean classic adventure monster silhouette.`,
  quill: `Minimalist evolved Sage form of the reference dark pixel creature Gravi: mystic dark charcoal-navy little mage monster wearing a simple dark hooded mantle with thin gold trim and tiny round golden glasses, bright amber-gold eyes, glowing cyan chest gem, holding a small glowing feather quill. Clean classic RPG wizard-monster silhouette.`,
  core: `Minimalist evolved Balanced form of the reference dark pixel creature Gravi: noble sleek dark charcoal-navy monster with a pair of small golden horns, small glowing cyan energy wings on its back, bright amber-gold eyes, a brighter cyan diamond chest gem, and two tiny floating golden star sparks beside it. Clean heroic classic monster silhouette.`,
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

// Videos flagged for redo during Stage 1 QA (16:9 padded keyframes already generated in assets/keyframes_16x9/)
const REDO = {
  'bit/think': '原视频右上角思考气泡被裁 → 改用 `assets/keyframes_16x9/bit/think.png` 作首尾帧',
  'bit/work': '原视频底部按键被裁且跳起时长出手脚 → 改用 `assets/keyframes_16x9/bit/work.png` 作首尾帧，提示词已锁定无手脚',
  'bit/error': '原视频头顶灰烟被裁 → 改用 `assets/keyframes_16x9/bit/error.png` 作首尾帧',
  'byte/idle': '原视频双脚被裁 → 改用 `assets/keyframes_16x9/byte/idle.png` 作首尾帧',
  'byte/think': '原视频头顶气泡与双脚被裁 → 改用 `assets/keyframes_16x9/byte/think.png` 作首尾帧',
  'byte/work': '原视频双脚被裁 → 改用 `assets/keyframes_16x9/byte/work.png` 作首尾帧',
  'byte/happy': '原视频起跳时耳朵与双脚出画 → 改用 `assets/keyframes_16x9/byte/happy.png` 作首尾帧，提示词已改为原地轻跳',
  'byte/error': '原视频头顶灰烟与双脚被裁 → 改用 `assets/keyframes_16x9/byte/error.png` 作首尾帧',
  'byte/sleep': '原视频底部轻微裁边 → 改用 `assets/keyframes_16x9/byte/sleep.png` 作首尾帧',
  'bit/evolve': '原视频结尾变身成长期后双脚被裁 → 首帧用 `assets/keyframes_16x9/bit/idle.png`，尾帧用 `assets/keyframes_16x9/byte/idle.png`',
}

function entryAction(formKey, actKey) {
  const f = FORMS[formKey]; const a = ACTIONS[actKey]
  const over = a.byForm?.[formKey] ?? {}
  const keyText = over.key ?? (f.armless && a.keyArmless) ?? a.key
  const vidText = over.vid ?? (f.armless && a.vidArmless) ?? a.vid
  const no = id()
  const redoNote = REDO[`${formKey}/${actKey}`]
  p(`### ${no} · ${f.zh} · ${a.zh}（${actKey}）${redoNote ? ' 🔄【待重做视频】' : ''}`)
  if (redoNote) {
    p(`> 🔄 **重做说明**：${redoNote}（首帧图已通过，**无需重画**，只重出 ② 视频）`)
  }
  p()
  p(`**① 首帧图** 🖼️　参考图：\`assets/ref/${f.ref}\`　保存为：\`assets/keyframes/${formKey}/${actKey}.png\``)
  p()
  code(img(`${f.form}, ${keyText}`))
  p()
  const frameSrc = redoNote ? `\`assets/keyframes_16x9/${formKey}/${actKey}.png\`` : '① 的图'
  p(`**② 动画** 🎬　首帧：${frameSrc}　尾帧：${redoNote ? '**同一张 16:9 补边图**' : (a.loop ? '**同一张图**（无缝循环）' : '同一张图（回到起始姿势）')}　保存为：\`assets/video/${formKey}/${actKey}.mp4\``)
  p()
  code(vid(vidText, true))
  p()
}

function entryEvolve(fromZh, toZh, startPath, endPath, save, promptBody, redoKey) {
  const no = id()
  const redoNote = redoKey ? REDO[redoKey] : null
  p(`### ${no} · 进化动画：${fromZh} → ${toZh}${redoNote ? ' 🔄【待重做视频】' : ''}`)
  if (redoNote) {
    p(`> 🔄 **重做说明**：${redoNote}`)
  }
  p(`- 类型：🎬 视频（无需新画首帧图）　首帧：\`${startPath}\`　尾帧：\`${endPath}\`　保存为：\`${save}\``)
  p()
  code(vid(promptBody, false))
  p()
}
function entryEgg(actKey, zh, key, video, loop, endFrameNote) {
  const no = id()
  p(`### ${no} · 数码蛋 · ${zh}（${actKey}）`)
  p()
  p(`**① 首帧图** 🖼️　参考图：\`assets/ref/egg.png\`　保存为：\`assets/keyframes/egg/${actKey}.png\``)
  p()
  code(img(key))
  p()
  const tail = endFrameNote ?? (loop ? '**同一张图**（无缝循环）' : '不设置')
  p(`**② 动画** 🎬　首帧：① 的图　尾帧：${tail}　保存为：\`assets/video/egg/${actKey}.mp4\``)
  p()
  code(video.replace('{CAM}', CAMERA(loop)))
  p()
}

p('# Gravi · Flow 即拿即用提示词（简约深色像素 × 数码兽风格）')
p()
p('> 本文件由 `tools/art/build-flow-prompts.mjs` 自动生成，请勿手改；改提示词请改脚本后重新运行 `node tools/art/build-flow-prompts.mjs`。')
p('> 设定说明见 [prompts.md](./prompts.md)。')
p()
p('## 使用方法')
p()
p('1. **按编号顺序做**，每个代码块就是一次完整输入，点右上角复制 → 粘贴到 Flow。')
p('2. 🖼️ = 图片生成；🎬 = 视频「首尾帧生成」。')
p('3. 比例建议：`01` 选 **16:9**；`02–04` / `27–30` / `71–79` 选 **1:1**；所有动作的 **① 首帧图** 选 **16:9**（对齐视频比例）。')
p('4. 「参考图」= 在 Flow 中点该图的 **添加到提示**（或输入框左边的 `+`）。')
p('5. 每次生成多张（x4 / x2），挑**轮廓简洁、耳朵/眼睛/宝石/色板一致**的；跑偏就重来。')
p('6. 后期处理脚本抽帧后会自动做最近邻缩放还原真像素分辨率（如 48×48 / 64×64），保持硬朗像素感。')
p()
p('**进度建议**：第一阶段（01–20，19 图 + 16 视频）做完即可联调；第二、三阶段边开发边补。')
p()
p('## 🔄 第一阶段待重做清单（共 10 段视频，无需重画首帧图）')
p()
p('> 所有 19 张首帧图已全部通过；已自动生成 16:9 纯绿幕补边图放在 `assets/keyframes_16x9/`，直接上传到 Flow 视频模式的 **帧（首帧 + 尾帧）** 即可彻底避免上下裁切。')
p()
p('| 编号 | 目标视频 | 上传的首帧 / 尾帧（16:9 补边图） | 重做原因 |')
p('|---|---|---|---|')
p('| 09 | `assets/video/bit/think.mp4` | 首尾帧同用 `keyframes_16x9/bit/think.png` | 思考气泡顶部被裁 |')
p('| 10 | `assets/video/bit/work.mp4` | 首尾帧同用 `keyframes_16x9/bit/work.png` | 底部按键被裁 + 跳起长出手脚（已改提示词锁定无手脚） |')
p('| 12 | `assets/video/bit/error.mp4` | 首尾帧同用 `keyframes_16x9/bit/error.png` | 头顶灰烟被裁 |')
p('| 14 | `assets/video/byte/idle.mp4` | 首尾帧同用 `keyframes_16x9/byte/idle.png` | 双脚被裁 |')
p('| 15 | `assets/video/byte/think.mp4` | 首尾帧同用 `keyframes_16x9/byte/think.png` | 头顶气泡和双脚被裁 |')
p('| 16 | `assets/video/byte/work.mp4` | 首尾帧同用 `keyframes_16x9/byte/work.png` | 双脚被裁 |')
p('| 17 | `assets/video/byte/happy.mp4` | 首尾帧同用 `keyframes_16x9/byte/happy.png` | 起跳耳朵和双脚出画（已改提示词为原地轻跳） |')
p('| 18 | `assets/video/byte/error.mp4` | 首尾帧同用 `keyframes_16x9/byte/error.png` | 头顶灰烟和双脚被裁 |')
p('| 19 | `assets/video/byte/sleep.mp4` | 首尾帧同用 `keyframes_16x9/byte/sleep.png` | 底部轻微裁边 |')
p('| 20 | `assets/video/bit/evolve.mp4` | 首帧 `keyframes_16x9/bit/idle.png` → 尾帧 `keyframes_16x9/byte/idle.png` | 变身成长期后双脚被裁 |')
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
  'The minimalist dark pixel monster egg from the reference image, hovering upright, calm, cyan band softly lit.',
  'Simple classic virtual pet animation: the egg bobs gently up and down, the tiny floating star spark twinkles softly.\n\n{CAM}', true)
entryEgg('wobble', '活动时晃动',
  'The minimalist dark pixel monster egg from the reference image, tilted to one side mid-wobble, center crack glowing slightly brighter, two tiny pixel motion lines beside it.',
  'Simple classic virtual pet animation: the egg rocks side to side three times energetically, the tiny crack flickers softly.\n\n{CAM}', true)
entryEgg('hatch', '孵化',
  'The minimalist dark pixel monster egg from the reference image, hovering upright, center crack glowing bright cyan, top shell starting to pop open.',
  'Classic virtual pet egg hatching animation: the dark pixel egg from the first frame wobbles and trembles, its cyan crack flares into a crisp white-cyan pixel flash, the shell halves pop apart and vanish into tiny cyan pixel sparks, smoothly revealing the exact tiny round charcoal-navy baby creature with pointy ears, amber-gold eyes and cyan belly gem shown in the last frame, which hops once and blinks curiously as it settles cleanly into the last frame pose.\n\n{CAM}',
  false,
  '**08 的 ① 首帧图**（`assets/keyframes/bit/idle.png`，锁死破壳后的幼年期形象）')

for (const formKey of ['bit', 'byte']) {
  p(`### ${FORMS[formKey].zh} · 基础动作`)
  p()
  for (const a of BASIC) entryAction(formKey, a)
}

p('### 进化过渡动画（幼年期 → 成长期）')
p()
entryEvolve(
  '幼年期 Gravi Bit',
  '成长期 Gravi Byte',
  'assets/keyframes_16x9/bit/idle.png',
  'assets/keyframes_16x9/byte/idle.png',
  'assets/video/bit/evolve.mp4',
  'Classic digital monster evolution pixel animation: the tiny round baby dark creature from the first frame hops slightly in place as its cyan belly gem flares brightly, a clean swirling aura of white and cyan pixel light and rising pixel stars wraps around it, turning its body into a glowing white pixel silhouette that grows taller and sprouts stubby arms, feet and a tail, then the bright flash pops outward into pixel sparkles to cleanly reveal the exact Rookie-stage dark creature shown in the last frame, landing proudly into the last frame pose with both ears and feet staying completely inside the frame.',
  'bit/evolve'
)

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
p('> 先把 4 个完全体的设定图（27–30）都做出来，确认简约像素风格统一后再做动作。')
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

p('### 进化过渡动画（成长期 → 完全体四分支）')
p()
for (const [key, zh] of [['kernel', '工程师 Gravi Kernel'], ['voyager', '探险家 Gravi Voyager'], ['quill', '书写者 Gravi Quill'], ['core', '均衡型 Gravi Core']]) {
  entryEvolve(
    '成长期 Gravi Byte',
    zh,
    'assets/keyframes/byte/idle.png',
    `assets/keyframes/${key}/idle.png`,
    `assets/video/byte/evolve_${key}.mp4`,
    'Classic digital monster evolution pixel animation: the Rookie-stage dark creature from the first frame raises its arms as its cyan chest gem blazes brightly, a clean swirling aura of white and cyan pixel light and rising golden pixel stars wraps around it, turning its body into a glowing white pixel silhouette that grows taller and takes on its evolved shape, then the bright flash bursts outward into crisp pixel sparkles to reveal the exact evolved dark creature shown in the last frame, settling proudly into the last frame pose.'
  )
}

p('---')
p()
p('## 附加 · 徽章 / UI / 特效')
p()
const extras = [
  ['Antigravity 伙伴徽章', 'assets/emblems/antigravity.png', img('A tiny minimalist pixel art badge icon readable at 24px: a simple dark charcoal ring with one bright cyan gem and a tiny golden star. No logos.', 'item')],
  ['Claude Code 伙伴徽章（后期）', 'assets/emblems/claude-code.png', img('A tiny minimalist pixel art badge icon readable at 24px: a simple warm coral-orange pixel star emblem on a dark charcoal circle. No logos.', 'item')],
  ['Codex 伙伴徽章（后期）', 'assets/emblems/codex.png', img('A tiny minimalist pixel art badge icon readable at 24px: a simple dark charcoal square badge with a crisp white ">" pixel symbol. No logos.', 'item')],
  ['应用图标（参考图 byte.png）', 'assets/ui/app-icon.png', img('Minimalist pixel art app icon of the dark creature Gravi Byte face close-up from the reference image, bright amber eyes, pointy ears, tiny fang smile, inside a clean rounded square.', 'item', 'BACKGROUND: solid deep midnight-navy #151624 inside the rounded square, plain white outside, no text.')],
  ['托盘图标', 'assets/ui/tray-icon.png', img('Ultra-minimal crisp 16x16 style pixel art icon of Gravi head silhouette with pointy ears and bright amber eyes, dark charcoal and gold, bold readable shape.', 'item')],
  ['Token 经验粒子', 'assets/ui/token-cube.png', img('A single tiny minimalist pixel art glowing cyan diamond spark with a crisp white center pixel.', 'item')],
  ['升级光环', 'assets/ui/levelup-burst.png', img('A simple minimalist pixel art level-up sparkle burst: a clean ring of golden and cyan pixel stars, symmetric, no character.', 'fx')],
  ['进化白光剪影', 'assets/ui/evolve-glow.png', img('A classic monster evolution silhouette: clean bright white-and-cyan glowing pixel silhouette of a small pointy-eared creature, simple aura, no inner details.', 'fx')],
  ['闪光色设定（可选，参考图 byte.png）', 'assets/ref/byte_shiny.png', img('Rare shiny variant of the minimalist pixel creature Gravi Byte from the reference image, identical simple design and pose, but body in crisp snow-white and soft silver-gray with bright crimson-gold eyes and warm gold chest gem. Keep dark pixel outlines.')],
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
