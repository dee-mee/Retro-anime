import { drawPortrait, portraitCanvas } from './portraits.js'
import { voiceOf } from './voices.js'
import { save } from './world.js'
import { esc } from './ui.js'

/**
 * Cutscenes, the way an anime tells its story: a painted background, characters sliding in
 * from the sides, a name box and a line of dialogue at the bottom, and the occasional white
 * flash or speed lines when something big happens.
 *
 * A scene is a list of steps:
 *   { bg: 'classroom' }                          change the background
 *   { left: 'hikaru', right: 'ayane' }           who stands where (null clears a side)
 *   { who: 'hikaru', expr: 'happy', text: '…' }  a line (no `who`: narration)
 *   { fx: 'flash' | 'shake' | 'circle' | 'speed' | 'rain' | 'petals' | 'sparkle' | 'dark', off? }
 *   { card: 'Episode 1', sub: 'I Was the Extra One' }   a title card inside the scene
 *   { wait: 800 }
 * `{name}` and `{pet}` in any text become the hero's and the beast's names.
 */

// ── backgrounds ────────────────────────────────────────────────────────────────────────

const svg = (body, sky = ['#8ac8f0', '#d8f0ff']) => `
<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff6c8" stop-opacity="1"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#sky)"/>
  ${body}
</svg>`

const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
/** Deterministic scatter, so a background looks the same every time it is shown. */
const rnd = (i, s = 1) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453
  return x - Math.floor(x)
}

const hills = (y, color, amp = 60, seed = 1) => {
  let d = `M0 900 L0 ${y}`
  for (let x = 0; x <= 1600; x += 100) d += ` Q${x + 50} ${y - amp * rnd(x, seed)} ${x + 100} ${y + amp * 0.3 * (rnd(x + 7, seed) - 0.5)}`
  return `<path d="${d} L1600 900 Z" fill="${color}"/>`
}

const tree = (x, y, s, leaf = '#3a7a3a', trunk = '#5a3a24') =>
  `<rect x="${x - 8 * s}" y="${y - 60 * s}" width="${16 * s}" height="${60 * s}" fill="${trunk}"/>
   <circle cx="${x}" cy="${y - 90 * s}" r="${48 * s}" fill="${leaf}"/>
   <circle cx="${x - 30 * s}" cy="${y - 66 * s}" r="${34 * s}" fill="${leaf}"/>
   <circle cx="${x + 32 * s}" cy="${y - 64 * s}" r="${36 * s}" fill="${leaf}"/>`

const house = (x, y, s, wall = '#f0e4c8', roof = '#b8483a') =>
  `<rect x="${x}" y="${y - 90 * s}" width="${130 * s}" height="${90 * s}" fill="${wall}" stroke="#3a2a1a" stroke-width="3"/>
   <path d="M${x - 14 * s} ${y - 88 * s} L${x + 65 * s} ${y - 150 * s} L${x + 144 * s} ${y - 88 * s} Z" fill="${roof}" stroke="#3a2a1a" stroke-width="3"/>
   <rect x="${x + 20 * s}" y="${y - 70 * s}" width="${26 * s}" height="${24 * s}" fill="#ffe8a0" stroke="#3a2a1a" stroke-width="2"/>
   <rect x="${x + 80 * s}" y="${y - 52 * s}" width="${28 * s}" height="${52 * s}" fill="#6a4a2a" stroke="#3a2a1a" stroke-width="2"/>`

const lantern = (x, y) =>
  `<line x1="${x}" y1="${y - 40}" x2="${x}" y2="${y - 14}" stroke="#3a2a1a" stroke-width="2"/>
   <ellipse cx="${x}" cy="${y}" rx="14" ry="18" fill="#ff7a3a" stroke="#3a1a0a" stroke-width="2"/>
   <circle cx="${x}" cy="${y}" r="26" fill="url(#glow)" opacity="0.6"/>`

export const BACKGROUNDS = {
  classroom: () =>
    svg(`
    <rect width="1600" height="900" fill="#d8cdb4"/>
    <rect y="640" width="1600" height="260" fill="#9a7a58"/>
    ${range(9, (i) => `<line x1="0" y1="${660 + i * 28}" x2="1600" y2="${660 + i * 28}" stroke="#8a6a48" stroke-width="2"/>`)}
    <rect x="80" y="120" width="560" height="300" fill="#2a4a3a" stroke="#6a4a2a" stroke-width="14"/>
    <text x="120" y="200" font-family="sans-serif" font-size="40" fill="#e8f0e0" opacity="0.85">数学 — 2-B</text>
    <text x="120" y="270" font-family="sans-serif" font-size="34" fill="#e8f0e0" opacity="0.7">x² + 2x − 31 = 0 ?</text>
    ${range(3, (i) => `<g transform="translate(${820 + i * 250} 110)"><rect width="210" height="330" fill="#5a7a9a" stroke="#ece4d0" stroke-width="12"/><rect x="0" y="0" width="210" height="330" fill="#3a4a5a" opacity="0.5"/>${range(14, (j) => `<line x1="${rnd(i * 20 + j) * 210}" y1="${rnd(j, 3) * 300}" x2="${rnd(i * 20 + j) * 210 - 10}" y2="${rnd(j, 3) * 300 + 40}" stroke="#c8d8e8" stroke-width="2" opacity="0.6"/>`)}</g>`)}
    ${range(5, (i) => `<g transform="translate(${60 + i * 330} 700)"><rect width="230" height="24" fill="#c8a070" stroke="#5a3a20" stroke-width="3"/><rect x="20" y="24" width="10" height="120" fill="#6a6a70"/><rect x="200" y="24" width="10" height="120" fill="#6a6a70"/></g>`)}
  `),
  summon: () =>
    svg(
      `
    <rect width="1600" height="900" fill="#100a20"/>
    <circle cx="800" cy="520" r="520" fill="url(#glow)" opacity="0.55"/>
    <g transform="translate(800 560) scale(1 0.42)" class="spin">
      <circle r="400" fill="none" stroke="#ffd86a" stroke-width="10"/>
      <circle r="340" fill="none" stroke="#ffd86a" stroke-width="5"/>
      <circle r="180" fill="none" stroke="#ffe8a0" stroke-width="6"/>
      <polygon points="${range(6, (i) => `${Math.cos((i / 6) * Math.PI * 2) * 340},${Math.sin((i / 6) * Math.PI * 2) * 340} `)}" fill="none" stroke="#ffd86a" stroke-width="5"/>
      <polygon points="${range(6, (i) => `${Math.cos((i / 6) * Math.PI * 2 + Math.PI / 6) * 340},${Math.sin((i / 6) * Math.PI * 2 + Math.PI / 6) * 340} `)}" fill="none" stroke="#ffd86a" stroke-width="5"/>
      ${range(24, (i) => `<text x="${Math.cos((i / 24) * Math.PI * 2) * 370}" y="${Math.sin((i / 24) * Math.PI * 2) * 370}" font-size="30" fill="#ffe8a0" text-anchor="middle">${'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ'[i % 12]}</text>`)}
    </g>
    ${range(40, (i) => `<rect x="${rnd(i) * 1600}" y="${rnd(i, 2) * 900}" width="3" height="${30 + rnd(i, 5) * 90}" fill="#ffe8a0" opacity="${0.2 + rnd(i, 9) * 0.6}"/>`)}
  `,
      ['#100a20', '#2a1a40']
    ),
  goddess: () =>
    svg(
      `
    ${range(14, (i) => `<polygon points="800,-50 ${700 + i * 120 - 780},950 ${760 + i * 120 - 780},950" fill="#fffbe8" opacity="0.18"/>`)}
    <circle cx="800" cy="260" r="360" fill="url(#glow)"/>
    ${range(10, (i) => `<ellipse cx="${rnd(i) * 1600}" cy="${700 + rnd(i, 4) * 200}" rx="${200 + rnd(i, 2) * 200}" ry="70" fill="#fff" opacity="0.85"/>`)}
    ${range(8, (i) => `<rect x="${200 + i * 170}" y="380" width="40" height="420" fill="#f8f2e0" stroke="#d8c8a0" stroke-width="4" opacity="0.8"/>`)}
  `,
      ['#fff0c8', '#ffffff']
    ),
  forest: () =>
    svg(
      `
    <circle cx="1200" cy="160" r="70" fill="#e8f0ff" opacity="0.8"/>
    ${range(14, (i) => tree(rnd(i) * 1700 - 50, 560 + rnd(i, 3) * 60, 2.2 + rnd(i, 4), '#1a3a2a', '#2a1a14'))}
    ${hills(640, '#1a2a1a', 40, 3)}
    ${range(10, (i) => tree(rnd(i, 7) * 1700 - 50, 860, 2.6 + rnd(i, 8), '#244a30', '#3a2418'))}
    <circle cx="980" cy="420" r="22" fill="#ffd36a"/><circle cx="980" cy="420" r="90" fill="url(#glow)"/>
    ${range(30, (i) => `<circle cx="${rnd(i, 11) * 1600}" cy="${rnd(i, 12) * 700}" r="3" fill="#c8ffb0" opacity="0.7"/>`)}
  `,
      ['#0a1a24', '#1a3a3a']
    ),
  village: () =>
    svg(`
    ${range(5, (i) => `<ellipse cx="${200 + i * 330}" cy="${120 + rnd(i) * 80}" rx="120" ry="36" fill="#fff" opacity="0.9"/>`)}
    ${hills(560, '#7ac070', 70, 1)}
    ${hills(640, '#5aa858', 50, 2)}
    ${house(160, 720, 1.4)}${house(560, 700, 1.1, '#f4ecd8', '#3a6ab8')}${house(1180, 730, 1.5, '#ece0c0', '#c86a3a')}
    <g transform="translate(900 640)"><rect x="-14" y="-160" width="28" height="160" fill="#e8dcc0" stroke="#3a2a1a" stroke-width="3"/>${range(4, (i) => `<rect x="-6" y="-300" width="12" height="140" fill="#f4f0e8" stroke="#3a2a1a" stroke-width="2" transform="rotate(${i * 90 + 20} 0 -160)"/>`)}</g>
    ${tree(80, 760, 1.6, '#f0a8c0')}${tree(1500, 770, 1.8, '#f0a8c0')}${tree(1000, 790, 1.2, '#4a9a4a')}
    <path d="M0 900 Q500 760 800 800 T1600 760 L1600 900 Z" fill="#c8a878"/>
    ${lantern(420, 690)}${lantern(1100, 700)}
  `),
  guild: () =>
    svg(
      `
    <rect width="1600" height="900" fill="#8a5a34"/>
    ${range(12, (i) => `<rect x="${i * 140}" y="0" width="12" height="900" fill="#6a4224"/>`)}
    <rect y="680" width="1600" height="220" fill="#5a3a20"/>
    <rect x="160" y="160" width="520" height="340" fill="#c89a5a" stroke="#4a2a14" stroke-width="12"/>
    ${range(8, (i) => `<rect x="${190 + (i % 4) * 120}" y="${190 + Math.floor(i / 4) * 150}" width="96" height="120" fill="#f4ecd0" transform="rotate(${(rnd(i) - 0.5) * 8} ${230 + (i % 4) * 120} 250)"/>`)}
    <text x="420" y="140" text-anchor="middle" font-family="serif" font-size="46" fill="#ffe8a0">QUEST BOARD</text>
    <rect x="900" y="520" width="640" height="160" fill="#a06a3a" stroke="#4a2a14" stroke-width="6"/>
    <circle cx="1220" cy="470" r="60" fill="#8ad8ff" opacity="0.9"/><circle cx="1220" cy="470" r="120" fill="url(#glow)" opacity="0.5"/>
    ${range(5, (i) => lantern(200 + i * 300, 80))}
  `,
      ['#8a5a34', '#8a5a34']
    ),
  tower: () =>
    svg(
      `
    <circle cx="1250" cy="520" r="150" fill="#ffb86a"/>
    ${hills(640, '#6a5a7a', 60, 5)}
    <rect x="300" y="140" width="220" height="560" fill="#b8b0a0" stroke="#3a2a2a" stroke-width="5"/>
    ${range(6, (i) => `<rect x="${300 + i * 40}" y="110" width="24" height="34" fill="#b8b0a0" stroke="#3a2a2a" stroke-width="4"/>`)}
    <rect x="380" y="300" width="60" height="90" fill="#3a2a2a"/>
    <path d="M520 160 L640 200 L520 240 Z" fill="#d83a3a"/>
    ${hills(760, '#4a3a5a', 30, 6)}
  `,
      ['#f08a6a', '#ffd8a0']
    ),
  jungle: () =>
    svg(
      `
    ${range(10, (i) => `<path d="M${rnd(i) * 1600} 0 Q${rnd(i, 2) * 1600} 300 ${rnd(i, 3) * 1600} 500" stroke="#2a6a3a" stroke-width="10" fill="none"/>`)}
    ${hills(560, '#2a7a4a', 90, 7)}
    <path d="M0 720 Q400 640 800 700 T1600 680 L1600 820 Q1200 780 800 820 T0 820 Z" fill="#6ab8c8"/>
    <path d="M0 720 Q400 640 800 700 T1600 680" stroke="#9a5ac8" stroke-width="10" fill="none" opacity="0.6"/>
    ${range(8, (i) => tree(rnd(i, 5) * 1600, 900, 2.4, '#1f6a3a', '#4a3020'))}
  `,
      ['#5ab890', '#c8f0d0']
    ),
  desert: () =>
    svg(
      `
    <circle cx="1100" cy="180" r="70" fill="#fff4c8"/><circle cx="1300" cy="250" r="44" fill="#ffd0a0"/>
    ${hills(600, '#e8b870', 80, 8)}
    ${hills(720, '#d8a058', 70, 9)}
    <g transform="translate(260 640)"><rect width="260" height="120" fill="#f0dcb0" stroke="#5a3a20" stroke-width="4"/><circle cx="130" cy="0" r="80" fill="#e8c890" stroke="#5a3a20" stroke-width="4"/></g>
    ${range(4, (i) => `<g transform="translate(${900 + i * 120} 760)"><rect x="-6" y="-120" width="12" height="120" fill="#7a5a3a"/>${range(5, (j) => `<path d="M0 -120 q${(j - 2) * 40} -30 ${(j - 2) * 70} 20" stroke="#4a8a3a" stroke-width="10" fill="none"/>`)}</g>`)}
  `,
      ['#f0a860', '#ffe8b8']
    ),
  snow: () =>
    svg(
      `
    ${hills(520, '#c8d8f0', 120, 10)}
    <g transform="translate(800 600)">
      <rect x="-260" y="-260" width="520" height="260" fill="#9aa4b8" stroke="#2a2a3a" stroke-width="5"/>
      ${range(3, (i) => `<rect x="${-300 + i * 230}" y="-380" width="140" height="380" fill="#a8b0c4" stroke="#2a2a3a" stroke-width="5"/><path d="M${-310 + i * 230} -380 L${-230 + i * 230} -470 L${-150 + i * 230} -380 Z" fill="#3a5a9a" stroke="#2a2a3a" stroke-width="5"/>`)}
      <path d="M-60 0 L-60 -110 Q0 -170 60 -110 L60 0 Z" fill="#3a2a2a"/>
    </g>
    ${hills(760, '#eef4ff', 40, 11)}
    ${range(60, (i) => `<circle cx="${rnd(i, 21) * 1600}" cy="${rnd(i, 22) * 900}" r="${2 + rnd(i, 23) * 4}" fill="#fff" opacity="0.9"/>`)}
  `,
      ['#8aa0c8', '#e0e8f8']
    ),
  volcano: () =>
    svg(
      `
    <path d="M400 700 L800 220 L1200 700 Z" fill="#3a1a1a"/>
    <path d="M740 260 L800 220 L860 260 L830 400 L770 400 Z" fill="#ff5a2a"/>
    <circle cx="800" cy="200" r="200" fill="#ff7a3a" opacity="0.25"/>
    ${hills(720, '#2a1414', 60, 12)}
    <g transform="translate(1250 700)"><rect x="-80" y="-360" width="160" height="360" fill="#1a0a14"/>${range(3, (i) => `<path d="M${-80 + i * 60} -360 l20 -80 l20 80 Z" fill="#1a0a14"/>`)}<rect x="-20" y="-250" width="40" height="60" fill="#ff3a3a"/></g>
    ${range(50, (i) => `<circle cx="${rnd(i, 31) * 1600}" cy="${rnd(i, 32) * 900}" r="${2 + rnd(i, 33) * 3}" fill="#8a8a8a" opacity="0.6"/>`)}
  `,
      ['#3a0a0a', '#c83a1a']
    ),
  sky: () =>
    svg(
      `
    ${range(12, (i) => `<ellipse cx="${rnd(i, 41) * 1600}" cy="${560 + rnd(i, 42) * 340}" rx="${220 + rnd(i, 43) * 220}" ry="80" fill="#fff" opacity="0.95"/>`)}
    <path d="M500 520 Q800 640 1100 520 L1000 620 Q800 760 600 620 Z" fill="#8a6a4a"/>
    <path d="M500 520 Q800 470 1100 520 Q800 560 500 520 Z" fill="#7ac070"/>
    ${house(700, 520, 0.9, '#fff8e8', '#5a8ad8')}
    ${tree(600, 525, 0.7, '#f0a8c0')}${tree(1000, 525, 0.8, '#f0a8c0')}
  `,
      ['#6ab0f0', '#e0f4ff']
    ),
  night: () =>
    svg(
      `
    ${range(80, (i) => `<circle cx="${rnd(i, 51) * 1600}" cy="${rnd(i, 52) * 520}" r="${1 + rnd(i, 53) * 2}" fill="#fff" opacity="${0.4 + rnd(i, 54) * 0.6}"/>`)}
    <circle cx="1300" cy="160" r="60" fill="#fff8d8"/>
    ${hills(620, '#141c30', 60, 13)}
    ${range(8, (i) => tree(rnd(i, 55) * 1600, 700, 2, '#0e1a20', '#1a1410'))}
    <rect y="700" width="1600" height="200" fill="#10141c"/>
    <circle cx="800" cy="760" r="160" fill="#ff9a4a" opacity="0.25"/>
    <path d="M770 790 Q800 690 830 790 Z" fill="#ffb84a"/><path d="M785 790 Q800 730 815 790 Z" fill="#fff0a0"/>
  `,
      ['#0a0e24', '#1c2448']
    ),
  battle: () =>
    svg(
      `
    ${range(36, (i) => `<polygon points="800,450 ${800 + Math.cos((i / 36) * Math.PI * 2) * 1400},${450 + Math.sin((i / 36) * Math.PI * 2) * 1400} ${800 + Math.cos(((i + 0.45) / 36) * Math.PI * 2) * 1400},${450 + Math.sin(((i + 0.45) / 36) * Math.PI * 2) * 1400}" fill="#fff" opacity="0.18"/>`)}
  `,
      ['#3a0a24', '#c83a3a']
    ),
}

// ── the player ─────────────────────────────────────────────────────────────────────────

const PLACE = ['left', 'center', 'right']

export function names(key) {
  return (
    {
      hero: save.name,
      pet: save.pet?.name || 'the beast',
      goddess: 'Goddess Celestia',
      teacher: 'Ms. Fujimoto',
      classmate: 'Classmate',
      king: 'King Aldric',
      demon: 'Demon Lord Zarvok',
      system: '【System】',
    }[key] || null
  )
}

export class ScenePlayer {
  constructor(game, lookupName) {
    this.game = game
    this.lookupName = lookupName
    const el = (this.el = document.createElement('div'))
    el.className = 'ik-scene'
    el.innerHTML = `
      <div class="bg"></div>
      <div class="fx"></div>
      <div class="chars">${PLACE.map((p) => `<div class="ch ${p}"></div>`).join('')}</div>
      <div class="bars"></div>
      <div class="card"><div class="no"></div><div class="ttl"></div></div>
      <div class="box"><div class="nm"></div><div class="tx"></div><div class="more">▼</div></div>
      <button type="button" class="skip">Skip ▸▸</button>
      <div class="flash"></div>`
    document.querySelector('.ik').appendChild(el)
    this.$ = (s) => el.querySelector(s)
    this.chars = {}
  }

  get playing() {
    return this.el.classList.contains('on')
  }

  _text(t) {
    return (t || '').replaceAll('{name}', save.name).replaceAll('{pet}', save.pet?.name || 'the beast')
  }

  _setBg(name) {
    const bg = this.$('.bg')
    const layer = document.createElement('div')
    layer.className = 'layer'
    layer.innerHTML = (BACKGROUNDS[name] || BACKGROUNDS.night)()
    bg.appendChild(layer)
    requestAnimationFrame(() => layer.classList.add('in'))
    setTimeout(() => {
      while (bg.children.length > 1) bg.firstChild.remove()
    }, 700)
  }

  _setChar(place, key, expr = 'neutral') {
    const slot = this.$(`.ch.${place}`)
    const cur = this.chars[place]
    if (!key) {
      slot.classList.remove('in')
      this.chars[place] = null
      return
    }
    if (cur && cur.key === key && cur.expr === expr) return
    let canvas = slot.querySelector('canvas')
    if (!canvas) {
      canvas = portraitCanvas(420, 504)
      slot.appendChild(canvas)
    }
    drawPortrait(canvas, key, expr)
    slot.classList.toggle('flip', place === 'right')
    slot.classList.add('in')
    this.chars[place] = { key, expr }
  }

  _focus(who) {
    for (const p of PLACE) {
      const c = this.chars[p]
      this.$(`.ch.${p}`).classList.toggle('dim', Boolean(who && c && c.key !== who))
    }
  }

  _fx(kind, off) {
    const fx = this.$('.fx')
    if (kind === 'flash') {
      const f = this.$('.flash')
      f.classList.remove('on')
      void f.offsetWidth
      f.classList.add('on')
      this.game.sfx?.flash?.()
      return
    }
    if (kind === 'shake') {
      this.el.classList.remove('shake')
      void this.el.offsetWidth
      this.el.classList.add('shake')
      this.game.sfx?.thud?.()
      return
    }
    const existing = fx.querySelector(`.${kind}`)
    if (off) return existing?.remove()
    if (existing) return
    const layer = document.createElement('div')
    layer.className = kind
    if (kind === 'rain') layer.innerHTML = range(70, (i) => `<i style="left:${rnd(i, 61) * 100}%;animation-delay:${-rnd(i, 62)}s;animation-duration:${0.5 + rnd(i, 63) * 0.4}s"></i>`)
    if (kind === 'petals') layer.innerHTML = range(28, (i) => `<i style="left:${rnd(i, 71) * 100}%;animation-delay:${-rnd(i, 72) * 8}s;animation-duration:${6 + rnd(i, 73) * 5}s"></i>`)
    if (kind === 'sparkle') layer.innerHTML = range(30, (i) => `<i style="left:${rnd(i, 81) * 100}%;top:${rnd(i, 82) * 100}%;animation-delay:${-rnd(i, 83) * 2}s"></i>`)
    if (kind === 'snow') layer.innerHTML = range(60, (i) => `<i style="left:${rnd(i, 91) * 100}%;animation-delay:${-rnd(i, 92) * 6}s;animation-duration:${4 + rnd(i, 93) * 4}s"></i>`)
    if (kind === 'circle') layer.innerHTML = BACKGROUNDS.summon().replace('<rect width="1600" height="900" fill="url(#sky)"/>', '').replace('<rect width="1600" height="900" fill="#100a20"/>', '')
    fx.appendChild(layer)
  }

  /** Wait for a tap (or a key) to move on; resolves false if the scene was skipped. */
  _tap() {
    return new Promise((resolve) => {
      const done = (v) => {
        this.el.removeEventListener('pointerdown', on)
        window.removeEventListener('keydown', key)
        this._skip = null
        resolve(v)
      }
      const on = (e) => {
        if (e.target.closest('.skip')) return
        done(true)
      }
      const key = (e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'e' || e.key === 'E') done(true)
      }
      this._skip = () => done(false)
      // A tap that arrives in the same instant the line appears is the last line's tap.
      setTimeout(() => {
        this.el.addEventListener('pointerdown', on)
        window.addEventListener('keydown', key)
      }, 120)
    })
  }

  async _line(step) {
    const box = this.$('.box')
    const name = step.who ? names(step.who) || this.lookupName(step.who) || step.who : ''
    box.classList.toggle('narration', !step.who)
    box.classList.toggle('system', step.who === 'system')
    this.$('.nm').innerHTML = name ? esc(name) : ''
    const text = this._text(step.text)
    const tx = this.$('.tx')
    tx.textContent = ''
    box.classList.add('on')
    this._focus(step.who)
    // The speaker's portrait takes the line's expression.
    if (step.who && step.expr) for (const p of PLACE) if (this.chars[p]?.key === step.who) this._setChar(p, step.who, step.expr)
    const voice = step.who && step.who !== 'system' ? voiceOf(step.who) : null
    let i = 0
    let finished = false
    const typer = new Promise((resolve) => {
      const tick = () => {
        if (finished) return resolve()
        i += 1
        tx.textContent = text.slice(0, i)
        const ch = text[i - 1]
        if (voice && ch && /[\p{L}\p{N}]/u.test(ch) && i % 3 === 0) this.game.sfx?.voice?.(voice, ch)
        if (i >= text.length) return resolve()
        setTimeout(tick, /[.!?…]/.test(ch) ? 140 : /[,—]/.test(ch) ? 70 : 24)
      }
      tick()
    })
    // A tap during the typing shows the whole line; the next one moves on.
    const tap = this._tap()
    const first = await Promise.race([typer.then(() => 'typed'), tap])
    finished = true
    tx.textContent = text
    if (first === false) return false
    if (first === 'typed') return tap
    return this._tap()
  }

  async _card(step) {
    const c = this.$('.card')
    c.querySelector('.no').textContent = step.card
    c.querySelector('.ttl').textContent = this._text(step.sub || '')
    c.classList.remove('on')
    void c.offsetWidth
    c.classList.add('on')
    this.game.sfx?.sting?.()
    await new Promise((r) => setTimeout(r, step.hold || 2600))
    c.classList.remove('on')
  }

  /** Play a scene to the end, or until skipped. */
  async play(steps) {
    const el = this.el
    this.$('.fx').innerHTML = ''
    this.$('.bg').innerHTML = ''
    for (const p of PLACE) this._setChar(p, null)
    this.$('.box').classList.remove('on')
    el.classList.add('on')
    let skipped = false
    const skip = this.$('.skip')
    const onSkip = (e) => {
      e.stopPropagation()
      skipped = true
      this._skip?.()
    }
    skip.addEventListener('pointerdown', onSkip)
    for (const step of steps) {
      if (skipped) break
      if (step.bg) {
        // New place, new weather: rain does not follow you into the goddess's hall.
        for (const w of ['rain', 'snow', 'petals', 'sparkle', 'circle']) if (step.fx !== w) this._fx(w, true)
        this._setBg(step.bg)
      }
      for (const p of PLACE) if (p in step) this._setChar(p, step[p], step.exprs?.[p])
      if (step.fx) this._fx(step.fx, step.off)
      if (step.card) await this._card(step)
      if (step.wait) await new Promise((r) => setTimeout(r, step.wait))
      if (step.text !== undefined) {
        if ((await this._line(step)) === false) skipped = true
      }
    }
    skip.removeEventListener('pointerdown', onSkip)
    this.$('.box').classList.remove('on')
    el.classList.add('out')
    await new Promise((r) => setTimeout(r, 450))
    el.classList.remove('on', 'out')
    this.$('.fx').innerHTML = ''
    return !skipped
  }
}
