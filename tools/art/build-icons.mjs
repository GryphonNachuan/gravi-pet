// Generates resources/tray-icon.png (32x32), resources/icon.png (256x256), and resources/icon.ico
import { writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const spritePath = resolve(root, 'src/renderer/public/sprites/byte/idle.png')
const resDir = resolve(root, 'resources')

async function main() {
  const frame = await sharp(spritePath)
    .extract({ left: 0, top: 0, width: 128, height: 128 })
    .png()
    .toBuffer()

  // 1. 32x32 transparent tray icon
  await sharp(frame)
    .extract({ left: 20, top: 20, width: 88, height: 88 })
    .resize(32, 32, { kernel: sharp.kernel.nearest })
    .png()
    .toFile(resolve(resDir, 'tray-icon.png'))

  // 2. 256x256 rounded badge app icon
  const bgSvg = Buffer.from(
    '<svg width="256" height="256" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="8" y="8" width="240" height="240" rx="52" fill="#151624" stroke="#45E3FF" stroke-width="6"/>' +
    '</svg>'
  )
  const graviBig = await sharp(frame)
    .extract({ left: 16, top: 16, width: 96, height: 96 })
    .resize(200, 200, { kernel: sharp.kernel.nearest })
    .png()
    .toBuffer()

  const iconPng = await sharp(bgSvg)
    .composite([{ input: graviBig, left: 28, top: 28 }])
    .png()
    .toBuffer()

  writeFileSync(resolve(resDir, 'icon.png'), iconPng)

  // 3. Wrap 256x256 PNG into standard Windows .ico
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(1, 4)

  const entry = Buffer.alloc(16)
  entry.writeUInt8(0, 0) // 0 = 256px
  entry.writeUInt8(0, 1) // 0 = 256px
  entry.writeUInt8(0, 2)
  entry.writeUInt8(0, 3)
  entry.writeUInt16LE(1, 4)
  entry.writeUInt16LE(32, 6)
  entry.writeUInt32LE(iconPng.length, 8)
  entry.writeUInt32LE(22, 12)

  writeFileSync(resolve(resDir, 'icon.ico'), Buffer.concat([header, entry, iconPng]))
  console.log('✓ Generated resources/tray-icon.png, resources/icon.png, resources/icon.ico')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
