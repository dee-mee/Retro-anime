import { castLook, EXPR, paintFace } from './people.js'

/**
 * Anime bust portraits, painted on a canvas from the same look as the character's 3D model:
 * hair style and colour, eye colour, skin, and what they wear. Used by the dialogue box and
 * the cutscenes, so the person talking to you looks like the person standing in front of you.
 */

const INK = '#2a1a1a'
const hex = (n) => `#${n.toString(16).padStart(6, '0')}`

function shade(n, k) {
  const r = Math.min(255, Math.round(((n >> 16) & 255) * k))
  const g = Math.min(255, Math.round(((n >> 8) & 255) * k))
  const b = Math.min(255, Math.round((n & 255) * k))
  return `rgb(${r},${g},${b})`
}

/** Who wears the Seiran High uniform: the summoned students of Class 2-B. */
const STUDENTS = new Set(['hero', 'hikaru', 'ayane', 'daigo', 'kaito', 'classmate'])

export const exprOf = (name) => (typeof name === 'number' ? name : EXPR[name] ?? EXPR.neutral)

/**
 * Paint `key`'s portrait into `canvas` (its size is the canvas's). `expr` is a name from
 * `EXPR` ('happy', 'sad', ...) or its number.
 */
export function drawPortrait(canvas, key, expr = 'neutral', { student, hero = false } = {}) {
  const look = castLook(key)
  const ctx = canvas.getContext('2d')
  const W = canvas.width
  const H = canvas.height
  ctx.clearRect(0, 0, W, H)
  ctx.save()
  // Everything is drawn on a 300 × 360 card and scaled to fit.
  const k = Math.min(W / 300, H / 360)
  ctx.translate((W - 300 * k) / 2, H - 360 * k)
  ctx.scale(k, k)
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  const cx = 150
  const cy = 150
  const hair = hex(look.hair)
  const hairDark = shade(look.hair, 0.72)
  const skin = hex(look.skin)
  const top = hex(look.top ?? (STUDENTS.has(key) || student || hero ? 0x1f2a48 : look.bottom ?? 0x6a5a44))
  const outline = (w = 3.2) => {
    ctx.strokeStyle = INK
    ctx.lineWidth = w
    ctx.stroke()
  }

  // Hair that falls behind the shoulders.
  ctx.fillStyle = hairDark
  if (look.style === 'long') {
    ctx.beginPath()
    ctx.moveTo(cx - 98, cy - 20)
    ctx.quadraticCurveTo(cx - 118, cy + 150, cx - 92, cy + 210)
    ctx.lineTo(cx + 92, cy + 210)
    ctx.quadraticCurveTo(cx + 118, cy + 150, cx + 98, cy - 20)
    ctx.closePath()
    ctx.fill()
    outline()
  } else if (look.style === 'bob') {
    ctx.beginPath()
    ctx.ellipse(cx, cy + 10, 108, 100, 0, 0, Math.PI * 2)
    ctx.fill()
    outline()
  } else if (look.style === 'ponytail') {
    ctx.beginPath()
    ctx.moveTo(cx + 70, cy - 70)
    ctx.quadraticCurveTo(cx + 175, cy - 40, cx + 128, cy + 140)
    ctx.quadraticCurveTo(cx + 112, cy + 40, cx + 60, cy - 30)
    ctx.closePath()
    ctx.fill()
    outline()
  } else if (look.style === 'twintails') {
    for (const s of [-1, 1]) {
      ctx.beginPath()
      ctx.moveTo(cx + s * 85, cy - 55)
      ctx.quadraticCurveTo(cx + s * 165, cy + 20, cx + s * 120, cy + 170)
      ctx.quadraticCurveTo(cx + s * 108, cy + 60, cx + s * 78, cy - 15)
      ctx.closePath()
      ctx.fill()
      outline()
    }
  }

  // Shoulders and clothes.
  ctx.fillStyle = top
  ctx.beginPath()
  ctx.moveTo(cx - 130, 360)
  ctx.quadraticCurveTo(cx - 125, 262, cx - 40, 246)
  ctx.lineTo(cx + 40, 246)
  ctx.quadraticCurveTo(cx + 125, 262, cx + 130, 360)
  ctx.closePath()
  ctx.fill()
  outline()
  // Neck.
  ctx.fillStyle = skin
  ctx.beginPath()
  ctx.moveTo(cx - 24, 215)
  ctx.lineTo(cx - 24, 252)
  ctx.lineTo(cx, 272)
  ctx.lineTo(cx + 24, 252)
  ctx.lineTo(cx + 24, 215)
  ctx.closePath()
  ctx.fill()
  outline(2.4)
  if (STUDENTS.has(key) || student) {
    // Seiran High: white shirt collar and a red ribbon.
    ctx.fillStyle = '#f4f4f8'
    for (const s of [-1, 1]) {
      ctx.beginPath()
      ctx.moveTo(cx, 272)
      ctx.lineTo(cx + s * 40, 246)
      ctx.lineTo(cx + s * 50, 268)
      ctx.closePath()
      ctx.fill()
      outline(2.2)
    }
    ctx.fillStyle = '#d0303a'
    ctx.beginPath()
    ctx.moveTo(cx, 274)
    ctx.lineTo(cx - 20, 264)
    ctx.lineTo(cx - 18, 290)
    ctx.closePath()
    ctx.moveTo(cx, 274)
    ctx.lineTo(cx + 20, 264)
    ctx.lineTo(cx + 18, 290)
    ctx.closePath()
    ctx.fill()
    outline(2)
  } else {
    ctx.strokeStyle = shade(look.top ?? 0x6a5a44, 0.6)
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.moveTo(cx - 38, 250)
    ctx.quadraticCurveTo(cx, 285, cx + 38, 250)
    ctx.stroke()
  }

  // Head, with pointed ears for an elf.
  if (key === 'lyra') {
    ctx.fillStyle = skin
    for (const s of [-1, 1]) {
      ctx.beginPath()
      ctx.moveTo(cx + s * 80, cy + 5)
      ctx.lineTo(cx + s * 128, cy - 40)
      ctx.lineTo(cx + s * 84, cy + 30)
      ctx.closePath()
      ctx.fill()
      outline(2.6)
    }
  }
  ctx.fillStyle = skin
  ctx.beginPath()
  ctx.moveTo(cx - 86, cy - 10)
  ctx.quadraticCurveTo(cx - 88, cy + 60, cx - 40, cy + 92)
  ctx.quadraticCurveTo(cx, cy + 112, cx + 40, cy + 92)
  ctx.quadraticCurveTo(cx + 88, cy + 60, cx + 86, cy - 10)
  ctx.quadraticCurveTo(cx + 86, cy - 100, cx, cy - 102)
  ctx.quadraticCurveTo(cx - 86, cy - 100, cx - 86, cy - 10)
  ctx.fill()
  outline()

  // The face, from the same drawing the 3D heads wear.
  const S = 172
  paintFace(ctx, cx - S / 2, cy - S / 2 + 4, S, exprOf(expr), look.eye)

  // Beard over the jaw.
  if (look.style === 'beard') {
    ctx.fillStyle = hair
    ctx.beginPath()
    ctx.moveTo(cx - 80, cy + 20)
    ctx.quadraticCurveTo(cx - 70, cy + 130, cx, cy + 142)
    ctx.quadraticCurveTo(cx + 70, cy + 130, cx + 80, cy + 20)
    ctx.quadraticCurveTo(cx + 40, cy + 70, cx + 18, cy + 52)
    ctx.quadraticCurveTo(cx, cy + 40, cx - 18, cy + 52)
    ctx.quadraticCurveTo(cx - 40, cy + 70, cx - 80, cy + 20)
    ctx.fill()
    outline()
  }

  // Front hair: the crown and a jagged fringe.
  ctx.fillStyle = hair
  ctx.beginPath()
  ctx.moveTo(cx - 96, cy + (look.style === 'spiky' || look.style === 'short' || look.style === 'beard' ? -2 : 70))
  ctx.quadraticCurveTo(cx - 104, cy - 112, cx, cy - 116)
  ctx.quadraticCurveTo(cx + 104, cy - 112, cx + 96, cy + (look.style === 'spiky' || look.style === 'short' || look.style === 'beard' ? -2 : 70))
  // Side lock, right.
  ctx.lineTo(cx + 78, cy - 20)
  // Fringe, right to left.
  const tips = 7
  for (let i = 0; i <= tips; i++) {
    const x = cx + 74 - (148 * i) / tips
    const deep = i % 2 === 0
    const y = cy - (deep ? 26 + Math.abs(i - tips / 2) * 3 : 58)
    ctx.lineTo(x + (deep ? -6 : 0), y)
  }
  ctx.lineTo(cx - 78, cy - 20)
  ctx.closePath()
  ctx.fill()
  outline()
  // The shine band every anime head of hair has.
  ctx.strokeStyle = 'rgba(255,255,255,0.32)'
  ctx.lineWidth = 7
  ctx.beginPath()
  ctx.arc(cx, cy - 10, 84, Math.PI * 1.22, Math.PI * 1.42)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(cx, cy - 10, 84, Math.PI * 1.56, Math.PI * 1.72)
  ctx.stroke()

  if (look.style === 'spiky') {
    ctx.fillStyle = hair
    const spikes = [[-95, -60, -150, -95], [-70, -100, -95, -165], [-20, -116, -10, -185], [35, -110, 75, -170], [85, -80, 140, -110], [98, -30, 150, -40]]
    for (const [x1, y1, x2, y2] of spikes) {
      ctx.beginPath()
      ctx.moveTo(cx + x1 - 22, cy + y1 + 14)
      ctx.lineTo(cx + x2, cy + y2)
      ctx.lineTo(cx + x1 + 22, cy + y1 + 6)
      ctx.closePath()
      ctx.fill()
      outline(2.8)
    }
  }
  if (look.style === 'ponytail' || look.style === 'twintails') {
    ctx.fillStyle = '#e0405a'
    for (const s of look.style === 'twintails' ? [-1, 1] : [1]) {
      ctx.beginPath()
      ctx.arc(cx + s * 86, cy - 66, 11, 0, Math.PI * 2)
      ctx.fill()
      outline(2.2)
    }
  }
  if (key === 'goddess') {
    ctx.strokeStyle = 'rgba(255,220,120,0.9)'
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.ellipse(cx, cy - 132, 70, 14, 0, 0, Math.PI * 2)
    ctx.stroke()
  }
  if (key === 'demon') {
    ctx.fillStyle = '#3a2a3a'
    for (const s of [-1, 1]) {
      ctx.beginPath()
      ctx.moveTo(cx + s * 50, cy - 90)
      ctx.quadraticCurveTo(cx + s * 110, cy - 150, cx + s * 90, cy - 190)
      ctx.quadraticCurveTo(cx + s * 80, cy - 140, cx + s * 30, cy - 100)
      ctx.closePath()
      ctx.fill()
      outline(2.6)
    }
  }
  ctx.restore()
}

/** A portrait canvas sized for the screen it will be shown on. */
export function portraitCanvas(w = 300, h = 360) {
  const c = document.createElement('canvas')
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  c.width = Math.round(w * dpr)
  c.height = Math.round(h * dpr)
  return c
}
