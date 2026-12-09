/**
 * The soundtrack: an old-school anime RPG score, synthesised on the spot with Web Audio.
 *
 * Each theme is a little piece of written music: a key, a tempo, a chord progression (one
 * chord a bar) and a melody in scale degrees, played by a handful of synth instruments over
 * bass, arpeggios and drums. A scheduler looks a fraction of a second ahead and queues notes
 * on the audio clock, so the timing holds even when a frame stutters. Changing theme
 * crossfades over a couple of seconds, the way a game changes music at a town gate.
 *
 * Melody notation, one token per eighth note: a scale degree 1–7 ('8' and '9' are 1 and 2 an
 * octave up), with `'` for an octave up and `,` for an octave down, `-` to hold the previous
 * note, and `.` for a rest.
 */

const MAJOR = [0, 2, 4, 5, 7, 9, 11]
const MINOR = [0, 2, 3, 5, 7, 8, 10]

/** The themes. `chords` are scale degrees, one per bar; `melody` is one string per bar. */
export const THEMES = {
  // Haru Village: bright, bouncy, a flute over plucked strings.
  village: {
    bpm: 112, root: 65, scale: MAJOR, lead: 'flute', drums: 'light', pad: false,
    chords: [1, 5, 6, 4, 1, 5, 4, 5],
    melody: [
      '5 - 3 5 6 - 5 -', '7, - 2 5 4 - 2 -', '3 - 1 3 6 - 5 3', '4 - 6 - 5 - . .',
      '5 - 3 5 8 - 7 6', '5 - 7 - 9 - 8 7', '6 - 4 6 5 - 3 2', '2 - - - 7, - . .',
    ],
  },
  // The road: the "royal road" progression (IV–V–iii–vi), a brass lead and a backbeat.
  field: {
    bpm: 132, root: 62, scale: MAJOR, lead: 'brass', drums: 'march', pad: true,
    chords: [4, 5, 3, 6, 4, 5, 1, 1],
    melody: [
      '1 - 2 3 - 5 - 3', '2 - - 5, 2 - 1 2', '3 - 5 - 6 5 3 -', '1 - - - . 6, 7, 1',
      '6 - 5 4 - 3 - 4', '5 - - 6 5 - 2 -', '3 - 2 1 - 2 - 3', '1 - - - - - . .',
    ],
  },
  // The Forbidden Forest: minor, slow, a lonely music box and a dark pad.
  forest: {
    bpm: 88, root: 57, scale: MINOR, lead: 'musicbox', drums: 'none', pad: true,
    chords: [1, 6, 3, 7, 1, 6, 4, 5],
    melody: [
      '5 - - 3 - - 1 -', '3 - - 1 - - 6, -', '5 - - 7 - 8 - -', '7 - - - - - . .',
      '5 - - 3 - 5 6 -', '8 - 7 6 - 5 - -', '4 - - 6 - 5 4 -', '5 - - - - - . .',
    ],
  },
  // Night in town: slow, warm, a little lullaby.
  night: {
    bpm: 76, root: 67, scale: MAJOR, lead: 'musicbox', drums: 'none', pad: true,
    chords: [1, 6, 4, 5, 1, 3, 4, 5],
    melody: [
      '3 - 5 - 8 - 7 -', '6 - 5 - 3 - - -', '4 - 6 - 8 - 7 6', '5 - - - - - . .',
      '3 - 5 - 8 - 9 -', '7 - 5 - 3 - - -', '4 - 3 - 2 - 4 -', '1 - - - - - . .',
    ],
  },
  // Indoors: cosy, a soft piano.
  interior: {
    bpm: 92, root: 64, scale: MAJOR, lead: 'piano', drums: 'none', pad: false,
    chords: [1, 4, 1, 5, 6, 4, 2, 5],
    melody: [
      '3 4 5 - 3 - 1 -', '4 - 6 - 8 - 6 -', '5 - 3 - 1 - 3 5', '7, - 2 - 5 - . .',
      '6 - 8 - 6 - 5 -', '4 - 6 - 4 - 3 -', '2 - 4 - 6 - 5 4', '5 - - - - - . .',
    ],
  },
  // Dungeons: tense, minor, a pulsing bass.
  dungeon: {
    bpm: 104, root: 62, scale: MINOR, lead: 'brass', drums: 'march', pad: true,
    chords: [1, 1, 6, 7, 1, 1, 4, 5],
    melody: [
      '1 - . 1 3 - 2 1', '7, - - - 5, - . .', '1 - 3 - 6 - 5 -', '4 - 3 2 - - . .',
      '1 - . 1 3 - 5 -', '6 - 5 3 - - . .', '4 - 6 - 8 - 7 6', '5 - - - 7, - . .',
    ],
  },
  // Boss battle: fast, minor, driving eighth-note bass and full drums.
  battle: {
    bpm: 164, root: 64, scale: MINOR, lead: 'brass', drums: 'battle', pad: true, drive: true,
    chords: [1, 6, 7, 1, 1, 6, 4, 5],
    melody: [
      '5 - 5 6 7 - 6 5', '3 - - - 1 - 3 -', '2 - 2 3 4 - 5 4', '5 - - - - - . .',
      "5 - 5 6 7 - 9 -", '8 - 7 6 5 - 3 -', '4 - 5 6 7 - 6 5', '7 - - - 5 - 7 -',
    ],
  },
  // Cutscenes: the emotional theme. Royal road again, slow, piano and strings.
  scene: {
    bpm: 70, root: 60, scale: MAJOR, lead: 'piano', drums: 'none', pad: true,
    chords: [4, 5, 3, 6, 4, 5, 1, 1],
    melody: [
      '6 - 5 - 4 - 3 -', '2 - - - 5 - - -', '7, - 1 - 2 - 3 -', '3 - - - - - . .',
      '6 - 5 - 4 - 8 -', '7 - - - 5 - - -', '5 - 6 - 7 - 8 -', '8 - - - - - . .',
    ],
  },
}

function parseBar(bar) {
  return bar.split(/\s+/).map((tok) => {
    if (tok === '-' || tok === '.') return tok
    const oct = (tok.match(/'/g) || []).length - (tok.match(/,/g) || []).length
    const n = Number(tok.replace(/[',]/g, ''))
    return { deg: n > 7 ? n - 7 : n, oct: oct + (n > 7 ? 1 : 0) }
  })
}

const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12)

export class Music {
  constructor(ambience, enabled = () => true) {
    this.ambience = ambience
    this.enabled = enabled
    this.theme = null
    this.voice = null
    this.noise = null
    this._timer = null
  }

  get ctx() {
    return this.ambience?.ctx || null
  }

  /** Change to a theme (or null for silence), crossfading. Safe to call every frame. */
  play(name) {
    if (!this.enabled()) name = null
    if (name === this.theme) return
    this.theme = name
    const ctx = this.ctx
    if (!ctx || !this.ambience.master) {
      // No audio yet (the first tap unlocks it): try again shortly.
      this.theme = null
      return
    }
    const now = ctx.currentTime
    if (this.voice) {
      const old = this.voice
      old.bus.gain.setTargetAtTime(0, now, 0.6)
      old.stopped = true
      setTimeout(() => old.bus.disconnect(), 4000)
      this.voice = null
    }
    if (!name) return
    const theme = THEMES[name]
    const bus = ctx.createGain()
    bus.gain.value = 0
    bus.gain.setTargetAtTime(0.34, now + 0.3, 0.8)
    bus.connect(this.ambience.master)
    const beat = 60 / theme.bpm
    this.voice = {
      name,
      theme,
      bus,
      beat,
      melody: theme.melody.map(parseBar),
      bar: 0,
      step: 0,
      next: now + 0.35,
      last: null,
      stopped: false,
    }
    if (!this._timer) this._timer = setInterval(() => this._schedule(), 90)
  }

  stop() {
    this.play(null)
  }

  _noiseBuf(ctx) {
    if (this.noise) return this.noise
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    return (this.noise = buf)
  }

  _note(theme, deg, oct) {
    const scale = theme.scale
    const i = deg - 1
    return theme.root + scale[((i % 7) + 7) % 7] + 12 * (oct + Math.floor(i / 7))
  }

  /** Queue everything that falls in the next ~0.4 s. */
  _schedule() {
    const v = this.voice
    const ctx = this.ctx
    if (!v || !ctx) return
    const ahead = ctx.currentTime + 0.4
    const eighth = v.beat / 2
    while (v.next < ahead) {
      const t = v.next
      const th = v.theme
      const barIdx = v.bar % th.chords.length
      const chordDeg = th.chords[barIdx]
      const triad = [chordDeg, chordDeg + 2, chordDeg + 4].map((d) => this._note(th, d, -1))
      const s = v.step

      // Melody.
      const tok = v.melody[barIdx % v.melody.length][s]
      if (tok && tok !== '-' && tok !== '.') {
        let len = 1
        const bar = v.melody[barIdx % v.melody.length]
        while (bar[s + len] === '-') len++
        this._lead(th.lead, midiHz(this._note(th, tok.deg, tok.oct) + 12), t, len * eighth, v.bus)
      }
      // Bass: the root on the beat, driving eighths in battle.
      if (th.drive || s % 4 === 0) this._bass(midiHz(triad[0] - 12), t, (th.drive ? 1 : 3.6) * eighth, v.bus)
      // Arpeggio or pad.
      if (th.lead !== 'piano' || s % 2 === 0) {
        const arp = [0, 1, 2, 1][s % 4]
        this._pluck(midiHz(triad[arp] + 12), t, eighth * 0.9, v.bus, th.lead === 'piano' ? 0.035 : 0.045)
      }
      if (th.pad && s === 0) this._pad(triad.map(midiHz), t, 8 * eighth, v.bus)
      // Drums.
      this._drums(th.drums, s, t, v.bus)

      v.step++
      if (v.step >= 8) {
        v.step = 0
        v.bar++
      }
      v.next += eighth
    }
  }

  _env(g, t, a, peak, dur, rel = 0.08) {
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(peak, t + a)
    g.gain.setTargetAtTime(peak * 0.6, t + a, dur * 0.4)
    g.gain.setTargetAtTime(0.0001, t + dur, rel)
  }

  _lead(kind, f, t, dur, out) {
    const ctx = this.ctx
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    o.frequency.value = f
    if (kind === 'flute') {
      o.type = 'triangle'
      lp.frequency.value = 3200
      this._env(g, t, 0.05, 0.16, dur, 0.1)
    } else if (kind === 'brass') {
      o.type = 'sawtooth'
      lp.frequency.setValueAtTime(900, t)
      lp.frequency.linearRampToValueAtTime(2600, t + 0.08)
      this._env(g, t, 0.04, 0.09, dur, 0.08)
    } else if (kind === 'musicbox') {
      o.type = 'sine'
      lp.frequency.value = 6000
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.16, t + 0.005)
      g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.6, dur * 1.5))
      // A bell's second partial.
      const o2 = ctx.createOscillator()
      const g2 = ctx.createGain()
      o2.type = 'sine'
      o2.frequency.value = f * 3
      g2.gain.setValueAtTime(0.0001, t)
      g2.gain.exponentialRampToValueAtTime(0.04, t + 0.005)
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.4)
      o2.connect(g2).connect(out)
      o2.start(t)
      o2.stop(t + 0.5)
    } else {
      // Piano-ish: a quick strike that rings away.
      o.type = 'triangle'
      lp.frequency.setValueAtTime(4000, t)
      lp.frequency.exponentialRampToValueAtTime(900, t + 1.2)
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.18, t + 0.008)
      g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.8, dur * 1.8))
    }
    // Vibrato on the held notes, the way a singer leans into them.
    if (kind === 'flute' || kind === 'brass') {
      const lfo = ctx.createOscillator()
      const depth = ctx.createGain()
      lfo.frequency.value = 5.5
      depth.gain.setValueAtTime(0, t)
      depth.gain.linearRampToValueAtTime(f * 0.012, t + Math.min(0.4, dur))
      lfo.connect(depth).connect(o.frequency)
      lfo.start(t)
      lfo.stop(t + dur + 0.4)
    }
    o.connect(lp).connect(g).connect(out)
    o.start(t)
    o.stop(t + dur + 2)
  }

  _bass(f, t, dur, out) {
    const ctx = this.ctx
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    const lp = ctx.createBiquadFilter()
    o.type = 'triangle'
    o.frequency.value = f
    lp.type = 'lowpass'
    lp.frequency.value = 700
    this._env(g, t, 0.01, 0.2, dur, 0.05)
    o.connect(lp).connect(g).connect(out)
    o.start(t)
    o.stop(t + dur + 0.4)
  }

  _pluck(f, t, dur, out, peak) {
    const ctx = this.ctx
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    const lp = ctx.createBiquadFilter()
    o.type = 'square'
    o.frequency.value = f
    lp.type = 'lowpass'
    lp.frequency.setValueAtTime(2400, t)
    lp.frequency.exponentialRampToValueAtTime(500, t + 0.25)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(peak, t + 0.005)
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.2, dur))
    o.connect(lp).connect(g).connect(out)
    o.start(t)
    o.stop(t + dur + 0.3)
  }

  _pad(freqs, t, dur, out) {
    const ctx = this.ctx
    for (const f of freqs) {
      for (const det of [-6, 6]) {
        const o = ctx.createOscillator()
        const g = ctx.createGain()
        const lp = ctx.createBiquadFilter()
        o.type = 'sawtooth'
        o.frequency.value = f
        o.detune.value = det
        lp.type = 'lowpass'
        lp.frequency.value = 900
        g.gain.setValueAtTime(0.0001, t)
        g.gain.linearRampToValueAtTime(0.018, t + dur * 0.3)
        g.gain.linearRampToValueAtTime(0.0001, t + dur)
        o.connect(lp).connect(g).connect(out)
        o.start(t)
        o.stop(t + dur + 0.1)
      }
    }
  }

  _hit(kind, t, out) {
    const ctx = this.ctx
    if (kind === 'kick') {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.frequency.setValueAtTime(140, t)
      o.frequency.exponentialRampToValueAtTime(42, t + 0.12)
      g.gain.setValueAtTime(0.5, t)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22)
      o.connect(g).connect(out)
      o.start(t)
      o.stop(t + 0.25)
      return
    }
    const src = ctx.createBufferSource()
    src.buffer = this._noiseBuf(ctx)
    const f = ctx.createBiquadFilter()
    const g = ctx.createGain()
    const len = kind === 'snare' ? 0.16 : 0.04
    f.type = kind === 'snare' ? 'bandpass' : 'highpass'
    f.frequency.value = kind === 'snare' ? 1800 : 7000
    g.gain.setValueAtTime(kind === 'snare' ? 0.22 : 0.06, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + len)
    src.connect(f).connect(g).connect(out)
    src.start(t)
    src.stop(t + len + 0.02)
  }

  _drums(style, s, t, out) {
    if (style === 'none') return
    if (style === 'light') {
      if (s % 2 === 1) this._hit('hat', t, out)
      if (s === 0) this._hit('kick', t, out)
      return
    }
    if (style === 'march') {
      if (s === 0 || s === 4) this._hit('kick', t, out)
      if (s === 2 || s === 6) this._hit('snare', t, out)
      this._hit('hat', t, out)
      return
    }
    // battle
    if (s % 2 === 0 || s === 7) this._hit('kick', t, out)
    if (s === 2 || s === 6) this._hit('snare', t, out)
    this._hit('hat', t, out)
  }
}
