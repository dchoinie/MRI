// Builds the favicon and app icons from the MRI logo: the "MRI" lettering on
// white, with the logo's black/red/gray pipe stripes underneath on larger sizes.
// Run from the project root: node scripts/make-icons.cjs
// Re-run when MRI supplies a better logo file (update the crop box below).
const path = require("path")
const fs = require("fs")
const sharp = require("sharp")
const root = process.argv[2] ?? process.cwd()
const write = (rel, data) => fs.writeFileSync(path.join(root, rel), data)
const logo = path.join(root, "public/brand/mri-logo.png")

async function letters() {
  // Letter bounding box measured from the logo: x 37–439, y 15–172.
  return sharp(logo).extract({ left: 35, top: 13, width: 407, height: 162 }).png().toBuffer()
}

/** size: px. stripes: draw pipe stripes. pad: fraction of size kept clear on each side. */
async function icon(size, { stripes, pad, radius = 0 }) {
  const L = await letters()
  const inner = size * (1 - pad * 2)
  const lw = Math.round(inner)
  const lh = Math.round((lw * 162) / 407)
  const stripeH = Math.max(1, Math.round(size * 0.045))
  const gap = Math.round(stripeH * 0.9)
  const stack = stripes ? lh + gap * 1.6 + stripeH * 3 + gap * 2 : lh
  const top = Math.round((size - stack) / 2)
  const left = Math.round((size - lw) / 2)
  const letterPng = await sharp(L).resize(lw, lh).png().toBuffer()
  const bars = stripes
    ? ["#0A1514", "#C50A14", "#9C9EA0"]
        .map((c, i) => {
          const y = Math.round(top + lh + gap * 1.6 + i * (stripeH + gap))
          return `<rect x="${left}" y="${y}" width="${lw}" height="${stripeH}" fill="${c}"/>`
        })
        .join("")
    : ""
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    <rect width="${size}" height="${size}" rx="${radius * size}" fill="#ffffff"/>${bars}</svg>`
  return sharp(Buffer.from(svg))
    .composite([{ input: letterPng, top, left }])
    .png()
    .toBuffer()
}

function ico(pngs) {
  // ICO container holding PNG images (supported by every current browser).
  const header = Buffer.alloc(6 + 16 * pngs.length)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(pngs.length, 4)
  let offset = header.length
  pngs.forEach(({ size, data }, i) => {
    const e = 6 + 16 * i
    header.writeUInt8(size >= 256 ? 0 : size, e)
    header.writeUInt8(size >= 256 ? 0 : size, e + 1)
    header.writeUInt16LE(1, e + 4)
    header.writeUInt16LE(32, e + 6)
    header.writeUInt32LE(data.length, e + 8)
    header.writeUInt32LE(offset, e + 12)
    offset += data.length
  })
  return Buffer.concat([header, ...pngs.map((p) => p.data)])
}

;(async () => {
  const small = await Promise.all(
    [16, 32, 48].map(async (size) => ({ size, data: await icon(size, { stripes: false, pad: 0.04 }) })),
  )
  write("app/favicon.ico", ico(small))
  write("app/icon.png", await icon(512, { stripes: true, pad: 0.1, radius: 0.18 }))
  write("app/apple-icon.png", await icon(180, { stripes: true, pad: 0.12 }))
  write("public/icons/icon-192.png", await icon(192, { stripes: true, pad: 0.1 }))
  write("public/icons/icon-512.png", await icon(512, { stripes: true, pad: 0.1 }))
  // Maskable: Android crops to a circle, so keep everything in the middle 80%.
  write("public/icons/icon-maskable-512.png", await icon(512, { stripes: true, pad: 0.2 }))
  console.log("Icons written.")
})()
