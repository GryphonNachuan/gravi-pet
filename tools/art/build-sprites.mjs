// Converts assets/video/{form}/{anim}.mp4 -> transparent pixel sprite sheets
// Output:
//   src/renderer/public/sprites/{form}/{anim}.png
//   src/renderer/public/sprites/manifest.json
//   tools/art/preview.html (interactive browser preview)
//   tools/art/contact-sheet.png (QA visual verification)
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import ffmpegPath from 'ffmpeg-static'
import sharp from 'sharp'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const videoRoot = resolve(root, 'assets/video')
const outRoot = resolve(root, 'src/renderer/public/sprites')
const previewPath = resolve(root, 'tools/art/preview.html')
const contactPath = resolve(root, 'tools/art/contact-sheet.png')

const FPS = 10
const FRAME_SIZE = 128 // final square frame size (px)
const ONE_SHOTS = new Set(['hatch', 'evolve', 'happy', 'error'])
const TRANSITIONS = new Set(['hatch', 'evolve'])

// Videos generated from our 1920x1080 padded keyframes (drawSize=720 on 1080h -> 480px inner square in 720p video)
// vs earlier unpadded 1:1 videos (~720px height in 720p video).
// Using fixed centered crop squares guarantees identical character scale across all actions of the same form!
const PADDED_VIDEOS = new Set([
  'bit/think', 'bit/work', 'bit/error', 'bit/evolve',
  'byte/idle', 'byte/think', 'byte/work', 'byte/happy', 'byte/error', 'byte/sleep',
])

// Chroma-key green screen removal + despill in-place on RGBA buffer
function chromaKeyRGBA(data, width, height) {
  let minX = width, minY = height, maxX = -1, maxY = -1
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const maxRB = r > b ? r : b
    const greenExcess = g - maxRB

    if (g > 115 && greenExcess > 48) {
      // Pure chroma green background -> fully transparent
      data[i] = 0
      data[i + 1] = 0
      data[i + 2] = 0
      data[i + 3] = 0
    } else if (g > 80 && greenExcess > 18) {
      // Anti-aliased edge / green halo -> soft alpha + despill
      const t = Math.min(1, Math.max(0, (greenExcess - 18) / 30))
      const alpha = Math.round((1 - t) * 255)
      if (alpha < 48) {
        data[i] = 0
        data[i + 1] = 0
        data[i + 2] = 0
        data[i + 3] = 0
      } else {
        data[i + 1] = Math.min(g, maxRB)
        data[i + 3] = alpha
      }
    } else if (greenExcess > 12) {
      // Mild green spill on foreground edge -> despill only
      data[i + 1] = Math.min(g, maxRB + 6)
    }

    if (data[i + 3] >= 64) {
      const px = i >> 2
      const x = px % width
      const y = (px - x) / width
      if (x < minX) minX = x
      if (x > maxX) maxX = x
      if (y < minY) minY = y
      if (y > maxY) maxY = y
    }
  }
  return { minX, minY, maxX, maxY }
}

// Compute Mean Absolute Difference on RGBA between two same-sized frames (focusing on non-empty pixels)
function frameDiff(a, b) {
  let sum = 0
  let count = 0
  for (let i = 0; i < a.length; i += 4) {
    if (a[i + 3] === 0 && b[i + 3] === 0) continue
    sum += Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) + Math.abs(a[i + 3] - b[i + 3])
    count += 4
  }
  return count === 0 ? 0 : sum / count
}

async function processVideo(form, anim, mp4Path) {
  const key = `${form}/${anim}`
  const tmp = mkdtempSync(join(tmpdir(), `gravi-${form}-${anim}-`))
  try {
    // 1. Extract frames at 10 fps
    execFileSync(ffmpegPath, [
      '-v', 'error',
      '-i', mp4Path,
      '-vf', `fps=${FPS}`,
      join(tmp, 'f_%04d.png'),
    ], { stdio: 'pipe' })

    const files = readdirSync(tmp).filter((f) => f.endsWith('.png')).sort()
    if (files.length === 0) throw new Error(`No frames extracted for ${key}`)

    // 2. Decode & chroma-key all frames
    const decoded = []
    let uMinX = Infinity, uMinY = Infinity, uMaxX = -1, uMaxY = -1
    let srcW = 0, srcH = 0

    for (const f of files) {
      const { data, info } = await sharp(join(tmp, f))
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true })
      srcW = info.width
      srcH = info.height
      const bb = chromaKeyRGBA(data, srcW, srcH)
      if (bb.maxX >= 0) {
        if (bb.minX < uMinX) uMinX = bb.minX
        if (bb.minY < uMinY) uMinY = bb.minY
        if (bb.maxX > uMaxX) uMaxX = bb.maxX
        if (bb.maxY > uMaxY) uMaxY = bb.maxY
      }
      decoded.push({ data, width: srcW, height: srcH })
    }

    // 3. Trim trailing static duplicate frames (Flow videos often freeze after ~2s)
    const isTransition = TRANSITIONS.has(anim)
    const isLoop = !ONE_SHOTS.has(anim)
    let endIdx = decoded.length - 1
    while (endIdx > 5) {
      const diff = frameDiff(decoded[endIdx].data, decoded[endIdx - 1].data)
      if (diff < 1.2) {
        endIdx--
      } else {
        break
      }
    }
    // For transitions (hatch/evolve), keep 2 hold frames at the end so the reveal lands cleanly
    if (isTransition) {
      endIdx = Math.min(decoded.length - 1, endIdx + 2)
    } else if (isLoop && endIdx > 6) {
      // If last frame is almost identical to frame 0, drop it to avoid double-frame hitch in loop
      if (frameDiff(decoded[endIdx].data, decoded[0].data) < 2.0) {
        endIdx--
      }
    }
    const trimmed = decoded.slice(0, endIdx + 1)

    // 4. Fixed centered crop & scale normalization so all actions of the same form share identical body size!
    //    - PADDED_VIDEOS (10): 1:1 keyframe occupies ~480px centered in 1280x720 -> extract fixed 460x460 centered -> 128x128
    //    - UNPADDED bit (idle/happy/sleep): 1:1 keyframe fills 720px height -> resize 74x74 -> center on 128x128 (matches bit/evolve h=70px!)
    //    - UNPADDED egg (idle/wobble/hatch): extract 720x720 centered -> resize 100x100 -> center on 128x128
    const isPadded = PADDED_VIDEOS.has(key)
    const cropSize = isPadded ? 460 : srcH
    const left = Math.round((srcW - cropSize) / 2)
    const top = Math.round((srcH - cropSize) / 2)
    const targetDraw = isPadded ? FRAME_SIZE : (form === 'egg' ? 100 : 74)
    const padOffset = Math.round((FRAME_SIZE - targetDraw) / 2)

    // 5. Resize each frame (nearest-neighbor for crisp pixel art) & pack horizontal strip
    const resizedFrames = []
    for (const fr of trimmed) {
      let pipeline = sharp(fr.data, { raw: { width: fr.width, height: fr.height, channels: 4 } })
        .extract({ left, top, width: cropSize, height: cropSize })
        .resize(targetDraw, targetDraw, { kernel: sharp.kernel.nearest })
      if (targetDraw < FRAME_SIZE) {
        pipeline = pipeline.extend({
          top: padOffset,
          bottom: FRAME_SIZE - targetDraw - padOffset,
          left: padOffset,
          right: FRAME_SIZE - targetDraw - padOffset,
          background: { r: 0, g: 0, b: 0, alpha: 0 },
        })
      }
      const buf = await pipeline.png().toBuffer()
      resizedFrames.push(buf)
    }

    const outDir = join(outRoot, form)
    mkdirSync(outDir, { recursive: true })
    const outPng = join(outDir, `${anim}.png`)
    const sheetWidth = FRAME_SIZE * resizedFrames.length

    await sharp({
      create: {
        width: sheetWidth,
        height: FRAME_SIZE,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    })
      .composite(resizedFrames.map((input, idx) => ({ input, left: idx * FRAME_SIZE, top: 0 })))
      .png({ compressionLevel: 9 })
      .toFile(outPng)

    console.log(
      `✓ ${key.padEnd(12)} ${String(decoded.length).padStart(2)}f -> ${String(trimmed.length).padStart(2)}f | crop ${cropSize} -> ${targetDraw}px -> ${sheetWidth}x${FRAME_SIZE}`
    )

    return {
      src: `sprites/${form}/${anim}.png`,
      frameWidth: FRAME_SIZE,
      frameHeight: FRAME_SIZE,
      frames: resizedFrames.length,
      fps: FPS,
      loop: isLoop,
      sampleFirst: resizedFrames[0],
      sampleMid: resizedFrames[Math.floor(resizedFrames.length / 2)],
    }
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
}

async function buildContactSheet(entries) {
  // 4 columns x 4 rows, each cell shows first + mid frame side by side on dark/light split bg
  const cellW = FRAME_SIZE * 2 + 16
  const cellH = FRAME_SIZE + 28
  const cols = 4
  const rows = Math.ceil(entries.length / cols)
  const W = cols * cellW
  const H = rows * cellH

  // Create dark slate background with alternating subtle checkerboard
  const bgSvg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${W}" height="${H}" fill="#1e2230"/>
    ${entries.map((e, i) => {
      const c = i % cols
      const r = Math.floor(i / cols)
      const x = c * cellW
      const y = r * cellH
      return `
        <rect x="${x + 4}" y="${y + 4}" width="${FRAME_SIZE}" height="${FRAME_SIZE}" fill="#2b3042" rx="6"/>
        <rect x="${x + 8 + FRAME_SIZE}" y="${y + 4}" width="${FRAME_SIZE}" height="${FRAME_SIZE}" fill="#e6e9f0" rx="6"/>
        <text x="${x + 8}" y="${y + FRAME_SIZE + 20}" fill="#c8d0e8" font-family="monospace" font-size="13">${e.key} (${e.meta.frames}f)</text>
      `
    }).join('')}
  </svg>`

  const composites = []
  entries.forEach((e, i) => {
    const c = i % cols
    const r = Math.floor(i / cols)
    const x = c * cellW
    const y = r * cellH
    composites.push({ input: e.meta.sampleFirst, left: x + 4, top: y + 4 })
    composites.push({ input: e.meta.sampleMid, left: x + 8 + FRAME_SIZE, top: y + 4 })
  })

  await sharp(Buffer.from(bgSvg)).composite(composites).png().toFile(contactPath)
  console.log(`✓ Contact sheet -> ${contactPath}`)
}

function buildPreviewHtml(manifest) {
  const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>Gravi Pet · M0 精灵图验收预览</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; background: #141722; color: #e5e9f5; padding: 20px; }
  header { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin-bottom: 20px; }
  h1 { margin: 0; font-size: 18px; }
  button { background: #2a3048; color: #e5e9f5; border: 1px solid #3f486b; padding: 6px 12px; border-radius: 6px; cursor: pointer; }
  button.active { background: #38e8ff; color: #0d0e17; border-color: #38e8ff; font-weight: 600; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 14px; }
  .card { background: #1e2233; border: 1px solid #2f3652; border-radius: 10px; padding: 12px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
  .stage { width: 144px; height: 144px; border-radius: 8px; display: flex; align-items: center; justify-content: center; overflow: hidden; }
  .bg-dark .stage { background: #11131c; }
  .bg-light .stage { background: #f2f4f8; }
  .bg-check .stage { background: repeating-conic-gradient(#2c3247 0% 25%, #202536 0% 50%) 50% / 16px 16px; }
  canvas { image-rendering: pixelated; width: 128px; height: 128px; }
  .meta { font-size: 12px; color: #9aa5c4; text-align: center; }
  .title { font-weight: 600; color: #fff; font-size: 13px; }
</style>
</head>
<body class="bg-check">
<header>
  <h1>Gravi Pet · 第一阶段 16 段透明精灵图验收</h1>
  <button onclick="setBg('bg-check')" id="btn-check" class="active">透明棋盘格</button>
  <button onclick="setBg('bg-dark')" id="btn-dark">深色桌面</button>
  <button onclick="setBg('bg-light')" id="btn-light">浅色桌面</button>
</header>
<div class="grid" id="grid"></div>
<script>
const MANIFEST = ${JSON.stringify(manifest, null, 2)};
const grid = document.getElementById('grid');
const players = [];

function setBg(cls) {
  document.body.className = cls;
  ['check','dark','light'].forEach(k => document.getElementById('btn-'+k).classList.toggle('active', cls === 'bg-'+k));
}

for (const [form, anims] of Object.entries(MANIFEST)) {
  for (const [anim, info] of Object.entries(anims)) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = \`
      <div class="stage"><canvas width="\${info.frameWidth}" height="\${info.frameHeight}"></canvas></div>
      <div class="title">\${form} / \${anim}</div>
      <div class="meta">\${info.frames} 帧 · \${info.fps}fps · \${info.loop ? '循环' : '单次'}</div>
    \`;
    grid.appendChild(card);
    const canvas = card.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const img = new Image();
    img.src = '../../src/renderer/public/' + info.src;
    players.push({ img, ctx, info, frame: 0, acc: 0 });
  }
}

let last = performance.now();
function tick(now) {
  const dt = (now - last) / 1000;
  last = now;
  for (const p of players) {
    if (!p.img.complete || p.img.naturalWidth === 0) continue;
    p.acc += dt;
    const step = 1 / p.info.fps;
    while (p.acc >= step) {
      p.acc -= step;
      p.frame = (p.frame + 1) % p.info.frames;
    }
    p.ctx.clearRect(0, 0, p.info.frameWidth, p.info.frameHeight);
    p.ctx.drawImage(
      p.img,
      p.frame * p.info.frameWidth, 0, p.info.frameWidth, p.info.frameHeight,
      0, 0, p.info.frameWidth, p.info.frameHeight
    );
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
</script>
</body>
</html>`
  writeFileSync(previewPath, html, 'utf8')
  console.log(`✓ Preview HTML -> ${previewPath}`)
}

async function main() {
  const forms = ['egg', 'bit', 'byte']
  const manifest = {}
  const contactEntries = []

  for (const form of forms) {
    const dir = join(videoRoot, form)
    if (!existsSync(dir)) continue
    const files = readdirSync(dir).filter((f) => f.endsWith('.mp4')).sort()
    manifest[form] = {}
    for (const f of files) {
      const anim = f.replace(/\.mp4$/, '')
      const res = await processVideo(form, anim, join(dir, f))
      const { sampleFirst, sampleMid, ...publicMeta } = res
      manifest[form][anim] = publicMeta
      contactEntries.push({ key: `${form}/${anim}`, meta: res })
    }
  }

  mkdirSync(outRoot, { recursive: true })
  writeFileSync(join(outRoot, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8')
  console.log(`✓ Manifest -> ${join(outRoot, 'manifest.json')}`)

  await buildContactSheet(contactEntries)
  buildPreviewHtml(manifest)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
