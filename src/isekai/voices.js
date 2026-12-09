import { castLook } from './people.js'

/**
 * Character voices: the babble an old JRPG or a visual novel gives each speaker, a blip per
 * few letters in that character's own pitch and timbre. Real speech synthesis is missing
 * from most Android WebViews, and this works everywhere, offline, in any language.
 */

const NAMED = {
  hero: { pitch: 190, type: 'triangle', formant: 1400 },
  hikaru: { pitch: 210, type: 'square', formant: 1700 },
  daigo: { pitch: 120, type: 'sawtooth', formant: 900 },
  kaito: { pitch: 170, type: 'square', formant: 1300 },
  ayane: { pitch: 360, type: 'triangle', formant: 2200 },
  goddess: { pitch: 470, type: 'sine', formant: 2800, shimmer: true },
  demon: { pitch: 80, type: 'sawtooth', formant: 600, growl: true },
  pet: { pitch: 280, type: 'triangle', formant: 1900 },
  teacher: { pitch: 300, type: 'triangle', formant: 1900 },
  king: { pitch: 110, type: 'sawtooth', formant: 800 },
  system: { pitch: 880, type: 'square', formant: 3000 },
}

const LOW = new Set(['beard'])
const HIGH = new Set(['long', 'twintails', 'ponytail', 'bob'])

function hashOf(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619)
  return h >>> 0
}

const cache = new Map()

/** The voice of a cast member, by key. */
export function voiceOf(key) {
  if (cache.has(key)) return cache.get(key)
  let v = NAMED[key]
  if (!v) {
    const look = castLook(key)
    const h = hashOf(key)
    const base = LOW.has(look.style) ? 105 : HIGH.has(look.style) ? 320 : 180
    v = { pitch: base * (0.88 + ((h >>> 4) % 100) / 400), type: ['triangle', 'square', 'sine'][h % 3], formant: base * 7 }
  }
  cache.set(key, v)
  return v
}
