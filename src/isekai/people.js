import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { FACE } from '../agents/faces.js'

/**
 * Anime people instead of astronauts.
 *
 * The colony's crew is a mannequin with a helmet and a screen for a face. Here the helmet,
 * visor, antenna, backpack and chest lamp are put away, and every character gets a head with
 * skin, an anime face (big eyes with highlights, a few expressions) and one of several
 * hairstyles in their own colour. The body is dressed in a top, bottoms, bare hands and
 * shoes (see `decorateSkinned`'s `outfit`). Everything stays instanced: a hairstyle is one
 * draw call however many people wear it.
 *
 * Who looks like what is decided once per character, from the cast list below or, for
 * anyone not on it, from a hash of their id, so a villager looks the same on every visit.
 */

/** Head radius, in the rig's own units (the helmet was 0.48). */
const HR = 0.46

export const SKIN = { fair: 0xffe2cc, light: 0xf6d2b4, warm: 0xecc29c, tan: 0xd4a47c, deep: 0xa8784e, pale: 0xfff0ea }

const STYLES = ['spiky', 'short', 'long', 'ponytail', 'twintails', 'beard', 'bob']

/** The named cast: summoned students, villagers with a story, the goddess. */
const CAST = {
  hero: { hair: 0x1d1d28, style: 'spiky', eye: 0x3a62c8, skin: SKIN.fair, bottom: 0x23252e },
  pet: { hair: 0xdedfe8, style: 'spiky', eye: 0xf0b030, skin: SKIN.light, bottom: 0x4a3a2a },
  // Class 2-B.
  hikaru: { hair: 0xf2d060, style: 'spiky', eye: 0x2a8ae8, skin: SKIN.fair, bottom: 0x23252e, top: 0x1f2a48 },
  ayane: { hair: 0x232440, style: 'long', eye: 0x8a5ae0, skin: SKIN.pale, bottom: 0x3a3a58, top: 0x1f2a48 },
  daigo: { hair: 0x6a3418, style: 'short', eye: 0x6a3a1a, skin: SKIN.warm, bottom: 0x23252e, top: 0x1f2a48 },
  kaito: { hair: 0x283048, style: 'spiky', eye: 0xd83a3a, skin: SKIN.fair, bottom: 0x23252e, top: 0x303848 },
  // The meadows.
  mika: { hair: 0xd07a3a, style: 'ponytail', eye: 0x3aa060, skin: SKIN.fair },
  genzo: { hair: 0xeeeeee, style: 'beard', eye: 0x5a4a3a, skin: SKIN.warm },
  tetsu: { hair: 0x3a3a3a, style: 'beard', eye: 0x4a3a2a, skin: SKIN.tan },
  hana: { hair: 0x7ac87a, style: 'long', eye: 0xc86a3a, skin: SKIN.fair },
  merla: { hair: 0x8a4ac8, style: 'long', eye: 0xe0a030, skin: SKIN.pale },
  daichi: { hair: 0x5a3a1a, style: 'short', eye: 0x5a3a1a, skin: SKIN.tan },
  yui: { hair: 0x9a5a2a, style: 'twintails', eye: 0x3a7ad8, skin: SKIN.fair },
  kenta: { hair: 0x2a2a2a, style: 'short', eye: 0x4a3a2a, skin: SKIN.warm },
  ren: { hair: 0xc8ccd8, style: 'short', eye: 0x3a6a9a, skin: SKIN.light },
  sora: { hair: 0x3ab0a8, style: 'ponytail', eye: 0x2a8a8a, skin: SKIN.fair },
  // The jungle.
  lyra: { hair: 0xf2e6a8, style: 'long', eye: 0x3ab870, skin: SKIN.pale },
  bram: { hair: 0xb04a20, style: 'beard', eye: 0x4a6a3a, skin: SKIN.warm },
  pip: { hair: 0xf0a040, style: 'bob', eye: 0x3a8a3a, skin: SKIN.fair },
  oz: { hair: 0xdcdcf0, style: 'beard', eye: 0x6a5ac8, skin: SKIN.light },
  nami: { hair: 0x2a5aa8, style: 'bob', eye: 0x2a6ab8, skin: SKIN.tan },
  oro: { hair: 0x4a4a4a, style: 'short', eye: 0x4a3a2a, skin: SKIN.deep },
  chika: { hair: 0x161620, style: 'long', eye: 0xd83a5a, skin: SKIN.pale, top: 0xf4f4f4, bottom: 0xc82a3a },
  // The desert.
  zahra: { hair: 0x1a1414, style: 'long', eye: 0xd8a030, skin: SKIN.tan },
  kamal: { hair: 0x1a1414, style: 'beard', eye: 0x4a3a2a, skin: SKIN.deep },
  sefa: { hair: 0x3a2418, style: 'ponytail', eye: 0x3a8a6a, skin: SKIN.tan },
  azir: { hair: 0x3ac8f0, style: 'spiky', eye: 0xf0d040, skin: SKIN.tan },
  idris: { hair: 0x2a1a14, style: 'beard', eye: 0x4a3a2a, skin: SKIN.deep },
  mina: { hair: 0x4a2a1a, style: 'twintails', eye: 0x6a4a2a, skin: SKIN.tan },
  tarek: { hair: 0x2a1a10, style: 'spiky', eye: 0xc89a3a, skin: SKIN.tan },
  // The tundra.
  freya: { hair: 0xf6eedc, style: 'long', eye: 0x4ab0f0, skin: SKIN.pale },
  olaf: { hair: 0xd89040, style: 'beard', eye: 0x3a6a9a, skin: SKIN.light },
  ingrid: { hair: 0xe8d8a0, style: 'bob', eye: 0x5a9ad8, skin: SKIN.pale },
  runa: { hair: 0x9ab8e8, style: 'ponytail', eye: 0x6a5ae0, skin: SKIN.pale },
  sven: { hair: 0xa86a2a, style: 'short', eye: 0x3a6a4a, skin: SKIN.light },
  elsa: { hair: 0xd0ecff, style: 'twintails', eye: 0x3ac0f0, skin: SKIN.pale },
  bjorn: { hair: 0x8a4a1a, style: 'beard', eye: 0x3a5a3a, skin: SKIN.light },
  // The Demon Lord's domain.
  aria: { hair: 0xffe08a, style: 'long', eye: 0x3aa0e0, skin: SKIN.pale, top: 0xf4f0e8 },
  gaius: { hair: 0x9a9a9a, style: 'beard', eye: 0x4a4a4a, skin: SKIN.warm },
  luna: { hair: 0xc8b8f0, style: 'long', eye: 0xc83a8a, skin: SKIN.pale, top: 0x3a2a5a },
  mira: { hair: 0xe85a5a, style: 'ponytail', eye: 0x3a8a6a, skin: SKIN.fair },
  // Only ever seen in cutscenes.
  teacher: { hair: 0x5a3a2a, style: 'bob', eye: 0x5a4a3a, skin: SKIN.light, top: 0x6a6a74 },
  classmate: { hair: 0x3a2a22, style: 'short', eye: 0x4a3a2a, skin: SKIN.light, top: 0x1f2a48 },
  king: { hair: 0xe8c860, style: 'beard', eye: 0x3a5a8a, skin: SKIN.light, top: 0x8a2a3a },
  demon: { hair: 0x1a1020, style: 'long', eye: 0xff3030, skin: 0xd8c8e0, top: 0x2a1a2a },
  // The sky.
  goddess: { hair: 0xfff2c8, style: 'long', eye: 0xf0c040, skin: SKIN.pale, top: 0xfaf6ee, bottom: 0xf0e6c8 },
  mika2: { hair: 0xd07a3a, style: 'ponytail', eye: 0x3aa060, skin: SKIN.fair },
  tetsu2: { hair: 0x6a6a6a, style: 'beard', eye: 0x4a3a2a, skin: SKIN.tan },
}

const HAIR = [0x2a1e16, 0x4a2e1a, 0x7a4a24, 0xa86a34, 0xe0b860, 0x1c1c22, 0xb84a2a, 0x8a8a90, 0xc8a070]
const EYES = [0x5a3a22, 0x3a6ab8, 0x3a8a5a, 0x6a4a2a, 0x8a5ad8, 0x2a2a2a]
const SKINS = [SKIN.fair, SKIN.light, SKIN.light, SKIN.warm, SKIN.tan]
const BOTTOMS = [0x4a3a2a, 0x3a3a44, 0x5a4a32, 0x2e3440, 0x6a5a44]
const RANDOM_STYLES = ['short', 'short', 'ponytail', 'long', 'spiky', 'twintails', 'bob', 'beard']

function hashOf(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619)
  return h >>> 0
}

/** The look of a character, by id: the cast list first, then a stable pick from the hash. */
export function lookOf(id) {
  const key = id.startsWith('npc:') ? id.split(':').pop() : id
  const named = CAST[key]
  const h = hashOf(id)
  const pick = (list, shift) => list[(h >>> shift) % list.length]
  const look = {
    hair: pick(HAIR, 2),
    style: pick(RANDOM_STYLES, 7),
    eye: pick(EYES, 11),
    skin: pick(SKINS, 15),
    bottom: pick(BOTTOMS, 19),
    ...named,
  }
  look.styleIndex = STYLES.indexOf(look.style)
  return look
}

/** The cast member's colours, for portraits drawn outside the 3D world. */
export const castLook = (key) => lookOf(key === 'hero' || key === 'pet' ? key : `npc:x:${key}`)

// ── geometry ──────────────────────────────────────────────────────────────────────────

const UP = new THREE.Vector3(0, 1, 0)

/** A lock of hair: a cone from `base` toward `dir`, flattened across its width. */
function lock(radius, length, base, dir, flat = 0.55) {
  const g = new THREE.ConeGeometry(radius, length, 7)
  g.scale(1, 1, flat)
  g.translate(0, length / 2, 0)
  const d = dir.clone().normalize()
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d))
  g.translate(base.x, base.y, base.z)
  return g
}

const v = (x, y, z) => new THREE.Vector3(x * HR, y * HR, z * HR)

function plain(g) {
  // One set of attributes for merging: no uvs, nothing indexed.
  const out = g.index ? g.toNonIndexed() : g
  out.deleteAttribute('uv')
  return out
}

function hairGeometry(style) {
  const parts = []
  // The crown, down to just above the brows, and the back of the head, down to the nape.
  parts.push(new THREE.SphereGeometry(HR * 1.07, 26, 14, 0, Math.PI * 2, 0, Math.PI * 0.36))
  parts.push(new THREE.SphereGeometry(HR * 1.055, 22, 12, Math.PI * 0.92, Math.PI * 1.16, Math.PI * 0.3, Math.PI * (style === 'short' || style === 'spiky' || style === 'beard' ? 0.42 : 0.5)))
  // Bangs over the forehead: the one thing every anime haircut has.
  const bangs = style === 'beard' ? 4 : 7
  for (let k = 0; k < bangs; k++) {
    const a = (k - (bangs - 1) / 2) * 0.27
    const sweep = style === 'bob' || style === 'long' ? 0 : 0.18
    // Longer at the sides than in the middle, the way a fringe is cut.
    const len = 0.4 + Math.abs(a) * 0.25
    parts.push(lock(HR * 0.24, HR * len, v(Math.sin(a) * 0.88, 0.74, Math.cos(a) * 0.88), new THREE.Vector3(Math.sin(a) * 0.45 + sweep, -1, 0.42)))
  }
  // Side locks framing the face.
  if (style !== 'spiky' && style !== 'beard') {
    for (const s of [-1, 1]) parts.push(lock(HR * 0.17, HR * (style === 'short' ? 0.7 : 1.05), v(s * 0.92, 0.42, 0.28), new THREE.Vector3(s * 0.12, -1, 0.05)))
  }
  if (style === 'spiky') {
    const dirs = [
      [0, 1, -0.2], [0.55, 0.8, -0.25], [-0.55, 0.8, -0.25], [0.35, 0.55, -0.85], [-0.35, 0.55, -0.85],
      [0, 0.25, -1], [0.85, 0.35, -0.2], [-0.85, 0.35, -0.2], [0.2, 0.95, 0.35],
    ]
    for (const [x, y, z] of dirs) {
      const d = new THREE.Vector3(x, y, z).normalize()
      parts.push(lock(HR * 0.24, HR * 0.62, d.clone().multiplyScalar(HR * 0.82), d, 0.7))
    }
  }
  if (style === 'short' || style === 'beard') {
    for (const [x, z] of [[0.6, -0.6], [-0.6, -0.6], [0, -0.9]]) parts.push(lock(HR * 0.22, HR * 0.4, v(x, 0.3, z), new THREE.Vector3(x * 0.4, -1, z * 0.6)))
  }
  if (style === 'long') {
    // A curtain of hair down the back to the shoulder blades.
    const back = new THREE.CylinderGeometry(HR * 0.95, HR * 1.05, HR * 2.1, 18, 1, false, Math.PI * 0.5, Math.PI)
    back.scale(1, 1, 0.62)
    back.translate(0, -HR * 0.55, -HR * 0.32)
    parts.push(back)
  }
  if (style === 'bob') {
    const back = new THREE.CylinderGeometry(HR * 1.04, HR * 1.12, HR * 0.95, 18, 1, false, Math.PI * 0.62, Math.PI * 0.76)
    back.translate(0, -HR * 0.1, 0)
    parts.push(back)
  }
  if (style === 'ponytail') {
    const tie = new THREE.SphereGeometry(HR * 0.17, 10, 8)
    tie.translate(0, HR * 0.35, -HR * 1.02)
    parts.push(tie)
    parts.push(lock(HR * 0.3, HR * 1.5, v(0, 0.35, -1.05), new THREE.Vector3(0, -1, -0.35), 0.8))
  }
  if (style === 'twintails') {
    for (const s of [-1, 1]) {
      const tie = new THREE.SphereGeometry(HR * 0.15, 10, 8)
      tie.translate(s * HR * 0.92, HR * 0.5, -HR * 0.35)
      parts.push(tie)
      parts.push(lock(HR * 0.27, HR * 1.45, v(s * 0.98, 0.5, -0.38), new THREE.Vector3(s * 0.35, -1, -0.2), 0.8))
    }
  }
  if (style === 'beard') {
    const beard = new THREE.SphereGeometry(HR * 0.55, 14, 10, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.65)
    beard.scale(1.05, 1.15, 0.8)
    beard.translate(0, -HR * 0.5, HR * 0.42)
    parts.push(beard)
  }
  const merged = mergeGeometries(parts.map(plain), false)
  merged.computeVertexNormals()
  return merged
}

/** The front of the head, with planar uvs, a hair's breadth proud of the skull. */
function faceGeometry() {
  const g = new THREE.SphereGeometry(HR * 1.008, 28, 20, Math.PI * 0.15, Math.PI * 0.7, Math.PI * 0.22, Math.PI * 0.6)
  const pos = g.attributes.position
  const uv = g.attributes.uv
  const span = HR * 0.82
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / (2 * span) + 0.5, pos.getY(i) / (2 * span) + 0.5)
  return g
}

// ── the face atlas ────────────────────────────────────────────────────────────────────

const COLS = 4
const ROWS = 2
export const EXPR = { neutral: 0, blink: 1, happy: 2, surprised: 3, hurt: 4, sad: 5, talk: 6, determined: 7 }

/** Faces in the colony's vocabulary, read as anime expressions. */
const FROM_FACE = new Map([
  [FACE.blink, EXPR.blink], [FACE.strollBlink, EXPR.blink], [FACE.strollBlinkLeft, EXPR.blink], [FACE.strollBlinkRight, EXPR.blink],
  [FACE.sleep, EXPR.blink], [FACE.happy, EXPR.happy], [FACE.cheer, EXPR.happy], [FACE.love, EXPR.happy], [FACE.strollGrin, EXPR.happy],
  [FACE.wink, EXPR.happy], [FACE.alert, EXPR.surprised], [FACE.strollOpen, EXPR.talk], [FACE.error, EXPR.hurt], [FACE.sad, EXPR.sad],
  [FACE.work, EXPR.determined], [FACE.whistle, EXPR.talk],
])

/**
 * Draw one expression into a cell. `ink` is the line colour, and `mask` draws the same shapes
 * but only the irises in white, so the shader can tint them each person's eye colour.
 */
function drawFace(ctx, x0, y0, S, expr, mask, iris = null) {
  const X = (u) => x0 + u * S
  const Y = (t) => y0 + t * S
  ctx.save()
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  const ink = mask ? '#000' : '#2a1a1a'
  const eyeY = 0.5
  const mouthY = 0.77

  const closed = (cx, up) => {
    ctx.strokeStyle = ink
    ctx.lineWidth = S * 0.028
    ctx.beginPath()
    if (up) ctx.arc(X(cx), Y(eyeY + 0.035), S * 0.075, Math.PI * 1.15, Math.PI * 1.85)
    else ctx.arc(X(cx), Y(eyeY - 0.03), S * 0.075, Math.PI * 0.15, Math.PI * 0.85)
    ctx.stroke()
  }
  const open = (cx, side, { small = false, angry = false, sad = false } = {}) => {
    const w = S * 0.085
    const h = S * (small ? 0.1 : 0.125)
    // White of the eye.
    if (!mask) {
      ctx.fillStyle = '#fff'
      ctx.beginPath()
      ctx.ellipse(X(cx), Y(eyeY), w, h, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    // Iris and pupil.
    const iw = w * (small ? 0.6 : 0.82)
    const ih = h * (small ? 0.6 : 0.86)
    ctx.fillStyle = mask ? '#fff' : iris || '#d8d8d8'
    ctx.beginPath()
    ctx.ellipse(X(cx), Y(eyeY + 0.012), iw, ih, 0, 0, Math.PI * 2)
    ctx.fill()
    if (!mask) {
      const g = ctx.createLinearGradient(0, Y(eyeY - 0.12), 0, Y(eyeY + 0.12))
      g.addColorStop(0, 'rgba(0,0,0,0.55)')
      g.addColorStop(0.55, 'rgba(0,0,0,0)')
      g.addColorStop(1, 'rgba(255,255,255,0.35)')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.ellipse(X(cx), Y(eyeY + 0.012), iw, ih, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#1a1020'
      ctx.beginPath()
      ctx.ellipse(X(cx), Y(eyeY + 0.02), iw * 0.42, ih * 0.5, 0, 0, Math.PI * 2)
      ctx.fill()
      // Highlights: the sparkle that makes them anime eyes.
      ctx.fillStyle = '#fff'
      ctx.beginPath()
      ctx.ellipse(X(cx - side * 0.025), Y(eyeY - 0.035), iw * 0.36, ih * 0.3, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(X(cx + side * 0.03), Y(eyeY + 0.06), iw * 0.16, 0, Math.PI * 2)
      ctx.fill()
    }
    // Upper lash line, heavy and winged at the outer corner.
    ctx.strokeStyle = ink
    ctx.lineWidth = S * 0.032
    ctx.beginPath()
    ctx.moveTo(X(cx - side * 0.09), Y(eyeY - 0.06))
    ctx.quadraticCurveTo(X(cx), Y(eyeY - 0.17), X(cx + side * 0.1), Y(eyeY - 0.09))
    ctx.lineTo(X(cx + side * 0.125), Y(eyeY - 0.06))
    ctx.stroke()
    // Brows.
    ctx.lineWidth = S * 0.018
    ctx.beginPath()
    const by = eyeY - 0.21
    if (angry) {
      ctx.moveTo(X(cx - side * 0.09), Y(by + 0.06))
      ctx.lineTo(X(cx + side * 0.08), Y(by - 0.01))
    } else if (sad) {
      ctx.moveTo(X(cx - side * 0.09), Y(by - 0.02))
      ctx.lineTo(X(cx + side * 0.08), Y(by + 0.04))
    } else {
      ctx.moveTo(X(cx - side * 0.08), Y(by + 0.015))
      ctx.quadraticCurveTo(X(cx), Y(by - 0.02), X(cx + side * 0.09), Y(by + 0.02))
    }
    ctx.stroke()
  }

  const L = 0.31
  const R = 0.69
  switch (expr) {
    case EXPR.blink:
      closed(L, false)
      closed(R, false)
      break
    case EXPR.happy:
      closed(L, true)
      closed(R, true)
      break
    case EXPR.surprised:
      open(L, -1, { small: true })
      open(R, 1, { small: true })
      break
    case EXPR.hurt:
      // >  <
      ctx.strokeStyle = ink
      ctx.lineWidth = S * 0.03
      for (const [cx, s] of [[L, 1], [R, -1]]) {
        ctx.beginPath()
        ctx.moveTo(X(cx - s * 0.07), Y(eyeY - 0.07))
        ctx.lineTo(X(cx + s * 0.06), Y(eyeY))
        ctx.lineTo(X(cx - s * 0.07), Y(eyeY + 0.07))
        ctx.stroke()
      }
      break
    case EXPR.sad:
      open(L, -1, { sad: true })
      open(R, 1, { sad: true })
      break
    case EXPR.determined:
      open(L, -1, { angry: true })
      open(R, 1, { angry: true })
      break
    default:
      open(L, -1)
      open(R, 1)
  }

  // Mouths.
  ctx.strokeStyle = ink
  ctx.fillStyle = mask ? '#000' : '#8a2a2a'
  ctx.lineWidth = S * 0.02
  ctx.beginPath()
  if (expr === EXPR.happy || expr === EXPR.talk) {
    ctx.moveTo(X(0.43), Y(mouthY - 0.01))
    ctx.quadraticCurveTo(X(0.5), Y(mouthY + (expr === EXPR.happy ? 0.09 : 0.06)), X(0.57), Y(mouthY - 0.01))
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
  } else if (expr === EXPR.surprised) {
    ctx.ellipse(X(0.5), Y(mouthY + 0.01), S * 0.03, S * 0.042, 0, 0, Math.PI * 2)
    ctx.fill()
  } else if (expr === EXPR.hurt) {
    ctx.moveTo(X(0.43), Y(mouthY + 0.02))
    ctx.lineTo(X(0.47), Y(mouthY - 0.01))
    ctx.lineTo(X(0.53), Y(mouthY + 0.02))
    ctx.lineTo(X(0.57), Y(mouthY - 0.01))
    ctx.stroke()
  } else if (expr === EXPR.sad) {
    ctx.arc(X(0.5), Y(mouthY + 0.05), S * 0.045, Math.PI * 1.2, Math.PI * 1.8)
    ctx.stroke()
  } else if (expr === EXPR.determined) {
    ctx.moveTo(X(0.45), Y(mouthY))
    ctx.lineTo(X(0.55), Y(mouthY))
    ctx.stroke()
  } else {
    ctx.arc(X(0.5), Y(mouthY - 0.04), S * 0.045, Math.PI * 0.25, Math.PI * 0.75)
    ctx.stroke()
  }
  // A blush on the cheeks.
  if (!mask) {
    ctx.fillStyle = expr === EXPR.happy || expr === EXPR.talk ? 'rgba(255,110,120,0.38)' : 'rgba(255,120,130,0.2)'
    for (const cx of [0.24, 0.76]) {
      ctx.beginPath()
      ctx.ellipse(X(cx), Y(0.65), S * 0.06, S * 0.025, 0, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.restore()
}

function faceAtlas(cell, mask) {
  const canvas = document.createElement('canvas')
  canvas.width = cell * COLS
  canvas.height = cell * ROWS
  const ctx = canvas.getContext('2d')
  if (mask) {
    ctx.fillStyle = '#000'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }
  for (let e = 0; e < COLS * ROWS; e++) drawFace(ctx, (e % COLS) * cell, Math.floor(e / COLS) * cell, cell, e, mask)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = mask ? THREE.NoColorSpace : THREE.SRGBColorSpace
  tex.anisotropy = 2
  return tex
}

/** Draw a face onto any canvas, for the portraits in dialogue. */
export function paintFace(ctx, x, y, size, expr = EXPR.neutral, eye = null) {
  drawFace(ctx, x, y, size, expr, false, eye == null ? null : `#${eye.toString(16).padStart(6, '0')}`)
}

// ── the people ────────────────────────────────────────────────────────────────────────

export class People {
  constructor(astronauts) {
    this.crew = astronauts
    this.capacity = 0
    this.meshes = null
    this.override = new Map()
    const cell = 256
    this.faceMap = faceAtlas(cell, false)
    this.faceMask = faceAtlas(cell, true)
    this._m = new THREE.Matrix4()
    this._t = new THREE.Matrix4()
    this._c = new THREE.Color()
  }

  /** Set a face for someone for a moment (a cutscene, a hit): `expr` from `EXPR`, for `secs`. */
  express(id, expr, secs = 1.5) {
    this.override.set(id, { expr, until: performance.now() + secs * 1000 })
  }

  _build(capacity) {
    const group = this.crew.group
    if (this.meshes) for (const m of this.all) (group.remove(m), m.geometry.dispose())
    this.capacity = capacity
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, metalness: 0 })
    const hairMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0 })
    const make = (geo, mat, shadow) => {
      const mesh = new THREE.InstancedMesh(geo, mat, capacity)
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
      mesh.count = 0
      mesh.frustumCulled = false
      mesh.castShadow = shadow
      const white = new THREE.Color(1, 1, 1)
      for (let i = 0; i < capacity; i++) mesh.setColorAt(i, white)
      mesh.instanceColor.setUsage(THREE.DynamicDrawUsage)
      group.add(mesh)
      return mesh
    }
    const head = new THREE.SphereGeometry(HR, 26, 18)
    head.scale(0.98, 1.02, 0.96)
    const face = faceGeometry()
    const faceAttr = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 2), 2).setUsage(THREE.DynamicDrawUsage)
    const skinAttr = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 3).fill(1), 3).setUsage(THREE.DynamicDrawUsage)
    face.setAttribute('aFace', faceAttr)
    face.setAttribute('aSkinTone', skinAttr)
    this.meshes = {
      head: make(head, skinMat, true),
      face: make(face, this._faceMaterial(), false),
      hair: STYLES.map((s) => make(hairGeometry(s), hairMat, true)),
    }
    this.all = [this.meshes.head, this.meshes.face, ...this.meshes.hair]
    this.faceAttr = faceAttr
    this.skinAttr = skinAttr
  }

  _faceMaterial() {
    const mat = new THREE.MeshStandardMaterial({ map: this.faceMap, roughness: 0.8, metalness: 0 })
    const mask = this.faceMask
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uMask = { value: mask }
      shader.uniforms.uCell = { value: new THREE.Vector2(1 / COLS, 1 / ROWS) }
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
           attribute vec2 aFace;
           attribute vec3 aSkinTone;
           varying vec2 vFaceOrigin;
           varying vec3 vSkinTone;
           varying vec2 vFaceUv;`
        )
        .replace(
          '#include <uv_vertex>',
          `#include <uv_vertex>
           vFaceOrigin = aFace;
           vSkinTone = aSkinTone;
           vFaceUv = uv;`
        )
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
           uniform sampler2D uMask;
           uniform vec2 uCell;
           varying vec2 vFaceOrigin;
           varying vec3 vSkinTone;
           varying vec2 vFaceUv;`
        )
        .replace(
          '#include <map_fragment>',
          `vec2 fuv = clamp( vFaceUv, 0.002, 0.998 ) * uCell + vFaceOrigin;
           vec4 art = texture2D( map, fuv );
           float iris = texture2D( uMask, fuv ).r;
           vec3 ink = mix( art.rgb, art.rgb * vColor.rgb * 1.35, iris );
           diffuseColor.rgb = mix( vSkinTone, ink, art.a );`
        )
        .replace('#include <color_fragment>', '')
    }
    return mat
  }

  begin(astronauts) {
    if (this.capacity !== astronauts.capacity) this._build(astronauts.capacity)
    // The astronaut's own headgear stays in the cupboard (it is rebuilt with the crew).
    const p = astronauts.parts
    for (const k of ['helmet', 'visor', 'face', 'antenna', 'tip', 'pack', 'lamp']) if (p[k]) p[k].visible = false
    this.styleCount = STYLES.map(() => 0)
    this.now = performance.now()
  }

  write(agent, i, worn, headUp) {
    const look = (agent.look ||= lookOf(agent.id))
    const m = this._m.makeTranslation(0, headUp, 0).premultiply(worn)
    const { head, face, hair } = this.meshes
    head.setMatrixAt(i, m)
    face.setMatrixAt(i, m)
    const s = look.styleIndex
    hair[s].setMatrixAt(this.styleCount[s], m)
    hair[s].setColorAt(this.styleCount[s]++, this._c.setHex(look.hair))

    const c = this._c
    head.setColorAt(i, c.setHex(look.skin))
    face.setColorAt(i, c.setHex(look.eye))
    c.setHex(look.skin)
    this.skinAttr.setXYZ(i, c.r, c.g, c.b)

    // Expression: a moment's override (a cutscene, a hit), else the colony's own face.
    let expr = FROM_FACE.get(agent.faceFrame) ?? EXPR.neutral
    const o = this.override.get(agent.id)
    if (o) {
      if (o.until > this.now) expr = o.expr
      else this.override.delete(agent.id)
    }
    this.faceAttr.setXY(i, (expr % COLS) / COLS, 1 - (Math.floor(expr / COLS) + 1) / ROWS)

    // Clothes: the top is the agent's suit (set by whoever dresses them); legs and hands here.
    const geo = this.crew.crew?.geometry
    if (geo) {
      if (look.top && agent.suit !== look.top && !agent.keepSuit) {
        agent.suit = look.top
        agent.colorDirty = true
      }
      c.setHex(look.bottom)
      geo.getAttribute('aBottom')?.setXYZ(i, c.r, c.g, c.b)
      c.setHex(look.skin)
      geo.getAttribute('aSkin')?.setXYZ(i, c.r, c.g, c.b)
    }
  }

  end(n) {
    const { head, face, hair } = this.meshes
    for (const mesh of [head, face]) {
      mesh.count = n
      mesh.instanceMatrix.needsUpdate = true
      mesh.instanceColor.needsUpdate = true
    }
    hair.forEach((mesh, s) => {
      mesh.count = this.styleCount[s]
      mesh.instanceMatrix.needsUpdate = true
      mesh.instanceColor.needsUpdate = true
    })
    this.faceAttr.needsUpdate = true
    this.skinAttr.needsUpdate = true
    const geo = this.crew.crew?.geometry
    if (geo?.getAttribute('aBottom')) {
      geo.getAttribute('aBottom').needsUpdate = true
      geo.getAttribute('aSkin').needsUpdate = true
    }
  }
}
