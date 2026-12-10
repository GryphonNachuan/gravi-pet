<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import type { PetAnim, PetCommand, PetFacing, PetForm, SpriteEntry, SpriteManifest } from '@shared/types'
import { nextFormAfterTransition, resolveAnim, type LogicalAction } from '@shared/fsm'

const canvasRef = ref<HTMLCanvasElement | null>(null)
const form = ref<PetForm>('byte')
const anim = ref<PetAnim>('idle')
const facing = ref<PetFacing>('left')
const bubbleText = ref<string>('')
const bubbleVisible = ref<boolean>(false)

let manifest: SpriteManifest | null = null
const imageCache = new Map<string, HTMLImageElement>()

let frameIndex = 0
let frameAcc = 0
let lastTick = 0
let rafId = 0
let bubbleTimer: ReturnType<typeof setTimeout> | null = null
let unsubscribeCmd: (() => void) | null = null

// Pointer / drag / click-through state
let isDragging = false
let lastScreenX = 0
let lastScreenY = 0
let dragDistance = 0
let lastIgnoreState: boolean | null = null

function showBubble(text: string, durationMs = 2400): void {
  bubbleText.value = text
  bubbleVisible.value = true
  if (bubbleTimer) clearTimeout(bubbleTimer)
  bubbleTimer = setTimeout(() => {
    bubbleVisible.value = false
  }, durationMs)
}

function setIgnoreMouse(ignore: boolean): void {
  if (lastIgnoreState === ignore) return
  lastIgnoreState = ignore
  window.graviApi?.setIgnoreMouseEvents(ignore)
}

function getCurrentSprite(): { entry: SpriteEntry; img: HTMLImageElement } | null {
  if (!manifest) return null
  const formMap = manifest[form.value]
  if (!formMap) return null
  const entry = formMap[anim.value] ?? formMap.idle
  if (!entry) return null
  const img = imageCache.get(entry.src)
  if (!img || !img.complete || img.naturalWidth === 0) return null
  return { entry, img }
}

function playAnim(nextAnim: PetAnim): void {
  anim.value = nextAnim
  frameIndex = 0
  frameAcc = 0
}

function triggerAction(action: LogicalAction): void {
  const resolved = resolveAnim(form.value, action)
  playAnim(resolved)
}

function handleCommand(cmd: PetCommand): void {
  switch (cmd.type) {
    case 'set-form':
      if (cmd.form) {
        form.value = cmd.form
        playAnim('idle')
        showBubble(`切换形态：${cmd.form}`)
      }
      break
    case 'set-anim':
      if (cmd.anim) {
        triggerAction(cmd.anim as LogicalAction)
      }
      break
    case 'set-facing':
      if (cmd.facing) {
        facing.value = cmd.facing
      }
      break
    case 'play-hatch':
      form.value = 'egg'
      playAnim('hatch')
      showBubble('🥚 正在孵化...', 3200)
      break
    case 'play-evolve':
      form.value = 'bit'
      playAnim('evolve')
      showBubble('✨ 进化之光！', 3200)
      break
    case 'toast':
      if (cmd.text) showBubble(cmd.text)
      break
  }
}

function hitTestCanvas(clientX: number, clientY: number): boolean {
  const canvas = canvasRef.value
  if (!canvas) return false
  const rect = canvas.getBoundingClientRect()
  if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) {
    return false
  }
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return false
  const cx = Math.floor(((clientX - rect.left) / rect.width) * canvas.width)
  const cy = Math.floor(((clientY - rect.top) / rect.height) * canvas.height)
  // Check a small 7x7 neighborhood so clicking thin outlines feels responsive
  const r = 3
  const sx = Math.max(0, cx - r)
  const sy = Math.max(0, cy - r)
  const sw = Math.min(canvas.width - sx, r * 2 + 1)
  const sh = Math.min(canvas.height - sy, r * 2 + 1)
  if (sw <= 0 || sh <= 0) return false
  const pixels = ctx.getImageData(sx, sy, sw, sh).data
  for (let i = 3; i < pixels.length; i += 4) {
    if (pixels[i] > 20) return true
  }
  return false
}

function onPointerMove(e: PointerEvent): void {
  if (isDragging) {
    const dx = e.screenX - lastScreenX
    const dy = e.screenY - lastScreenY
    if (dx !== 0 || dy !== 0) {
      dragDistance += Math.hypot(dx, dy)
      lastScreenX = e.screenX
      lastScreenY = e.screenY
      window.graviApi?.dragMove(dx, dy)
    }
    return
  }
  const overPet = hitTestCanvas(e.clientX, e.clientY)
  setIgnoreMouse(!overPet)
}

function onPointerDown(e: PointerEvent): void {
  if (e.button !== 0) return
  if (!hitTestCanvas(e.clientX, e.clientY)) return
  isDragging = true
  dragDistance = 0
  lastScreenX = e.screenX
  lastScreenY = e.screenY
  setIgnoreMouse(false)
  ;(e.currentTarget as HTMLElement)?.setPointerCapture(e.pointerId)
}

function onPointerUp(e: PointerEvent): void {
  if (!isDragging) return
  isDragging = false
  window.graviApi?.dragEnd()
  if (dragDistance < 5) {
    // Short click = poke pet
    if (anim.value !== 'hatch' && anim.value !== 'evolve') {
      triggerAction('happy')
      const lines = ['✨ 干劲满满！', '🐾 戳到我啦~', '⚡ 准备吃 Token！']
      showBubble(lines[Math.floor(Math.random() * lines.length)], 1800)
    }
  }
  const overPet = hitTestCanvas(e.clientX, e.clientY)
  setIgnoreMouse(!overPet)
}

function onContextMenu(e: MouseEvent): void {
  e.preventDefault()
  if (!hitTestCanvas(e.clientX, e.clientY)) return
  window.graviApi?.openContextMenu({ form: form.value, anim: anim.value })
}

function tick(now: number): void {
  const dt = Math.min(0.1, (now - lastTick) / 1000)
  lastTick = now

  const current = getCurrentSprite()
  const canvas = canvasRef.value
  if (current && canvas) {
    const { entry, img } = current
    frameAcc += dt
    const step = 1 / entry.fps
    while (frameAcc >= step) {
      frameAcc -= step
      if (frameIndex + 1 < entry.frames) {
        frameIndex++
      } else if (entry.loop) {
        frameIndex = 0
      } else {
        // Non-looping animation finished
        const evolvedTo = nextFormAfterTransition(form.value, anim.value)
        if (evolvedTo) {
          form.value = evolvedTo
          playAnim('idle')
          showBubble(
            evolvedTo === 'bit' ? '🎉 破壳啦！Gravi Bit' : '⚡ 进化成功！Gravi Byte',
            2800
          )
        } else {
          playAnim('idle')
        }
        break
      }
    }

    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (ctx) {
      ctx.imageSmoothingEnabled = false
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.save()
      if (facing.value === 'left') {
        ctx.translate(canvas.width, 0)
        ctx.scale(-1, 1)
      }
      ctx.drawImage(
        img,
        frameIndex * entry.frameWidth,
        0,
        entry.frameWidth,
        entry.frameHeight,
        0,
        0,
        canvas.width,
        canvas.height
      )
      ctx.restore()
    }
  }

  rafId = requestAnimationFrame(tick)
}

async function loadSprites(): Promise<void> {
  const res = await fetch('./sprites/manifest.json')
  manifest = (await res.json()) as SpriteManifest
  for (const formMap of Object.values(manifest)) {
    for (const entry of Object.values(formMap)) {
      if (!entry) continue
      const img = new Image()
      img.src = `./${entry.src}`
      imageCache.set(entry.src, img)
    }
  }
}

onMounted(async () => {
  await loadSprites()
  unsubscribeCmd = window.graviApi?.onCommand(handleCommand) ?? null
  lastTick = performance.now()
  rafId = requestAnimationFrame(tick)
  showBubble('👾 Gravi 已就绪！右键可调试', 3200)
})

onUnmounted(() => {
  cancelAnimationFrame(rafId)
  unsubscribeCmd?.()
  if (bubbleTimer) clearTimeout(bubbleTimer)
})
</script>

<template>
  <div
    class="stage"
    @pointermove="onPointerMove"
    @pointerdown="onPointerDown"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
    @contextmenu="onContextMenu"
  >
    <transition name="pop">
      <div v-if="bubbleVisible" class="bubble">{{ bubbleText }}</div>
    </transition>
    <canvas ref="canvasRef" class="pet-canvas" width="128" height="128" />
  </div>
</template>

<style>
html,
body,
#app {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: transparent;
  user-select: none;
  -webkit-user-select: none;
}

.stage {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding-bottom: 10px;
  box-sizing: border-box;
}

.pet-canvas {
  width: 168px;
  height: 168px;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  cursor: grab;
}

.pet-canvas:active {
  cursor: grabbing;
}

.bubble {
  position: absolute;
  top: 12px;
  max-width: 196px;
  padding: 5px 10px;
  border-radius: 10px;
  background: rgba(18, 21, 36, 0.92);
  border: 1px solid rgba(69, 227, 255, 0.55);
  color: #eef4ff;
  font-family: 'Segoe UI', system-ui, sans-serif;
  font-size: 12px;
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
}

.pop-enter-active,
.pop-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.pop-enter-from,
.pop-leave-to {
  opacity: 0;
  transform: translateY(6px);
}
</style>
