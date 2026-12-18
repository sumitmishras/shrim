/**
 * Illustrations for the demo content (`npm run samples:publish`). LOCAL REVIEW ONLY.
 * Flat architectural drawings in the SHRIM palette, written as SVG and rendered to JPG with sharp.
 * Deterministic: the same options always draw the same picture, so before/after pairs line up in the slider.
 * They are clearly illustrations, not photos, so nobody mistakes them for real project pictures.
 */
type Pt = [number, number]
export type Mode = 'day' | 'dusk'
type Rnd = () => number

export function rng(seed: number): Rnd {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const n = (v: number) => Math.round(v * 10) / 10
const at = (extra?: string) => (extra ? ` ${extra}` : '')
export const rect = (x: number, y: number, w: number, h: number, fill: string, extra?: string) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" fill="${fill}"${at(extra)}/>`
export const rrect = (x: number, y: number, w: number, h: number, r: number, fill: string, extra?: string) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${n(r)}" fill="${fill}"${at(extra)}/>`
export const circ = (cx: number, cy: number, r: number, fill: string, extra?: string) => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${fill}"${at(extra)}/>`
export const ell = (cx: number, cy: number, rx: number, ry: number, fill: string, extra?: string) =>
  `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${at(extra)}/>`
export const path = (d: string, fill: string, extra?: string) => `<path d="${d}" fill="${fill}"${at(extra)}/>`
export const poly = (pts: Pt[], fill: string, extra?: string) => `<polygon points="${pts.map(([x, y]) => `${n(x)},${n(y)}`).join(' ')}" fill="${fill}"${at(extra)}/>`
export const line = (x1: number, y1: number, x2: number, y2: number, stroke: string, w = 2, extra?: string) =>
  `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${at(extra)}/>`
export const pline = (pts: Pt[], stroke: string, w = 2, extra?: string) =>
  `<polyline points="${pts.map(([x, y]) => `${n(x)},${n(y)}`).join(' ')}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${at(extra)}/>`

/** Lighten (amt > 0) or darken (amt < 0) a #rrggbb colour. */
export function shade(hex: string, amt: number) {
  const v = parseInt(hex.slice(1), 16)
  const t = amt < 0 ? 0 : 255, p = Math.abs(amt)
  const ch = (c: number) => Math.round((t - c) * p + c)
  const [r, g, b] = [ch((v >> 16) & 255), ch((v >> 8) & 255), ch(v & 255)]
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`
}

/** One drawing: gradients/filters go to <defs>; `glow` is drawn last, above the dusk overlay (lit windows, lamps). */
export class Svg {
  private k = 0
  defs: string[] = []
  body: string[] = []
  top: string[] = []
  constructor(public w: number, public h: number) {}
  private id(p: string) { return `${p}${this.k++}` }
  private stops(stops: (string | [string, number])[]) {
    return stops.map((c, i) => {
      const [col, op] = Array.isArray(c) ? c : [c, 1]
      return `<stop offset="${(i / Math.max(1, stops.length - 1)).toFixed(3)}" stop-color="${col}" stop-opacity="${op}"/>`
    }).join('')
  }
  /** Linear gradient, vertical by default (x2, y2 = direction in the shape's bounding box). */
  lin(stops: (string | [string, number])[], x2 = 0, y2 = 1, x1 = 0, y1 = 0) {
    const id = this.id('l')
    this.defs.push(`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${this.stops(stops)}</linearGradient>`)
    return `url(#${id})`
  }
  rad(stops: (string | [string, number])[], cx = 0.5, cy = 0.5, r = 0.5) {
    const id = this.id('r')
    this.defs.push(`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${this.stops(stops)}</radialGradient>`)
    return `url(#${id})`
  }
  blur(sd: number) {
    const id = this.id('b')
    this.defs.push(`<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${sd}"/></filter>`)
    return `filter="url(#${id})"`
  }
  pattern(w: number, h: number, inner: string) {
    const id = this.id('p')
    this.defs.push(`<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${inner}</pattern>`)
    return `url(#${id})`
  }
  clip(inner: string) {
    const id = this.id('c')
    this.defs.push(`<clipPath id="${id}">${inner}</clipPath>`)
    return `clip-path="url(#${id})"`
  }
  add(...xs: string[]) { this.body.push(...xs) }
  glow(...xs: string[]) { this.top.push(...xs) }
  render(overlay = '') {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${this.w}" height="${this.h}" viewBox="0 0 ${this.w} ${this.h}"><defs>${this.defs.join('')}</defs>${this.body.join('')}${overlay}${this.top.join('')}</svg>`
  }
}

export type Pal = { wall: string; wall2: string; trim: string; frame: string; wood: string; accent: string; stone: string }
export const PAL = {
  charcoal: { wall: '#f1ebe1', wall2: '#3d3a36', trim: '#fbf8f3', frame: '#2a2724', wood: '#a8693b', accent: '#c8792b', stone: '#cfc4b2' },
  sage: { wall: '#efece3', wall2: '#7b8b72', trim: '#fbfaf6', frame: '#2e322c', wood: '#9b6b43', accent: '#c8792b', stone: '#d4cbb9' },
  terracotta: { wall: '#f5ece0', wall2: '#b3633e', trim: '#fdf9f3', frame: '#31251e', wood: '#8e5934', accent: '#d9a25f', stone: '#cbbda6' },
  grey: { wall: '#f2f0ec', wall2: '#8c8781', trim: '#ffffff', frame: '#262626', wood: '#b07a4a', accent: '#c8792b', stone: '#c8c2b8' },
  navy: { wall: '#eef0f2', wall2: '#2f4058', trim: '#ffffff', frame: '#1f2733', wood: '#a3744b', accent: '#c8792b', stone: '#c9c6bf' },
} satisfies Record<string, Pal>

const DUSK_OVERLAY = (s: Svg) => rect(0, 0, s.w, s.h, s.lin([['#141a36', 0.5], ['#1c1d3a', 0.36], ['#2a1f33', 0.3]]))

// ---------------------------------------------------------------- outdoor pieces
function cloud(s: Svg, x: number, y: number, k: number) {
  s.add(`<g opacity="0.8">${ell(x, y, 95 * k, 26 * k, '#fff')}${ell(x - 60 * k, y + 8 * k, 62 * k, 19 * k, '#fff')}${ell(x + 62 * k, y + 9 * k, 72 * k, 17 * k, '#fff')}${ell(x + 8 * k, y - 18 * k, 58 * k, 25 * k, '#fff')}</g>`)
}

function sky(s: Svg, mode: Mode, horizon: number, r: Rnd) {
  // The bottom colour continues to the foot of the canvas, so nothing below the horizon is ever left unpainted.
  s.add(rect(0, horizon, s.w, s.h - horizon, mode === 'day' ? '#efe9dc' : '#f0a062'))
  if (mode === 'day') {
    s.add(rect(0, 0, s.w, horizon + 80, s.lin(['#93bcd8', '#c4dbe6', '#efe9dc'])))
    s.add(circ(s.w * 0.83, horizon * 0.2, 300, s.rad([['#fff4d6', 0.9], ['#fff4d6', 0]])))
    for (let i = 0; i < 4; i++) cloud(s, s.w * (0.06 + r() * 0.88), horizon * (0.08 + r() * 0.32), 0.6 + r() * 0.8)
  } else {
    s.add(rect(0, 0, s.w, horizon + 80, s.lin(['#20264a', '#46406a', '#9a6476', '#f0a062'])))
    s.add(ell(s.w * 0.2, horizon + 20, s.w * 0.45, 260, s.rad([['#ffc781', 0.75], ['#ffc781', 0]])))
    for (let i = 0; i < 46; i++) s.add(circ(r() * s.w, r() * horizon * 0.42, 0.6 + r() * 1.6, '#fff', `opacity="${(0.3 + r() * 0.6).toFixed(2)}"`))
  }
}

function skyline(s: Svg, mode: Mode, horizon: number, r: Rnd) {
  const far = mode === 'day' ? '#b8c5c6' : '#3b3858'
  const near = mode === 'day' ? '#9fb2a7' : '#2c2a45'
  let x = -30
  while (x < s.w) {
    const bw = 70 + r() * 150, bh = 50 + r() * 170
    s.add(rect(x, horizon - bh, bw, bh + 20, far, 'opacity="0.85"'))
    if (r() > 0.5) s.add(rect(x + bw * 0.2, horizon - bh - 24, bw * 0.3, 26, far, 'opacity="0.85"'))
    x += bw + r() * 30
  }
  for (let i = 0; i < 26; i++) s.add(circ(r() * s.w, horizon - r() * 26, 36 + r() * 46, near))
}

function street(s: Svg, y: number) {
  s.add(rect(0, y, s.w, 48, '#d6ccbb'))
  for (let x = 0; x < s.w; x += 66) s.add(rect(x, y, 2, 48, '#c1b6a4'))
  s.add(rect(0, y + 48, s.w, 12, '#b4a995'))
  s.add(rect(0, y + 60, s.w, s.h - y - 60, s.lin(['#6b6661', '#48443f'])))
  for (let x = 30; x < s.w; x += 240) s.add(rect(x, y + 60 + (s.h - y - 60) * 0.55, 120, 8, '#ede6d6', 'opacity="0.5"'))
}

function soil(s: Svg, y: number, r: Rnd) {
  s.add(rect(0, y, s.w, s.h - y, s.lin(['#b9a07c', '#9c8360'])))
  for (let i = 0; i < 120; i++) s.add(ell(r() * s.w, y + 10 + r() * (s.h - y), 3 + r() * 9, 2 + r() * 4, r() > 0.5 ? '#8f7756' : '#c9b393', 'opacity="0.7"'))
}

function tree(s: Svg, x: number, base: number, k: number, r: Rnd) {
  const trunk = '#6a4e39'
  s.add(path(`M${n(x - 11 * k)},${base} L${n(x - 6 * k)},${n(base - 160 * k)} L${n(x + 6 * k)},${n(base - 160 * k)} L${n(x + 11 * k)},${base} Z`, trunk))
  s.add(line(x, base - 120 * k, x - 46 * k, base - 176 * k, trunk, 8 * k), line(x, base - 140 * k, x + 40 * k, base - 190 * k, trunk, 7 * k))
  const greens = ['#55714a', '#628250', '#4a663f', '#71905a']
  for (let i = 0; i < 8; i++) s.add(circ(x + (r() - 0.5) * 170 * k, base - 200 * k - r() * 120 * k, (48 + r() * 42) * k, greens[i % 4]))
  for (let i = 0; i < 5; i++) s.add(circ(x - 30 * k + (r() - 0.5) * 100 * k, base - 250 * k - r() * 70 * k, (20 + r() * 18) * k, '#8aa86e', 'opacity="0.55"'))
}

function shrubs(s: Svg, x1: number, x2: number, y: number, r: Rnd) {
  for (let x = x1; x < x2; x += 30) s.add(circ(x + r() * 10, y - r() * 8, 20 + r() * 12, ['#5d7c4c', '#6c8d57', '#537244'][Math.floor(r() * 3)]))
}

function potPlant(s: Svg, x: number, base: number, k: number, pot = '#b2643e') {
  const leaf = ['#4f6d43', '#5f8150', '#6f915c']
  for (let i = 0; i < 7; i++) {
    const a = -80 + i * 27
    s.add(`<ellipse cx="${n(x)}" cy="${n(base - 70 * k)}" rx="${n(16 * k)}" ry="${n(60 * k)}" fill="${leaf[i % 3]}" transform="rotate(${a} ${n(x)} ${n(base - 30 * k)})"/>`)
  }
  s.add(path(`M${n(x - 36 * k)},${n(base - 52 * k)} L${n(x + 36 * k)},${n(base - 52 * k)} L${n(x + 26 * k)},${base} L${n(x - 26 * k)},${base} Z`, pot))
  s.add(rect(x - 40 * k, base - 58 * k, 80 * k, 10 * k, shade(pot, -0.15)))
}

function lamp(s: Svg, x: number, y: number, mode: Mode) {
  s.add(rrect(x - 7, y - 12, 14, 26, 3, '#2a2724'))
  if (mode === 'dusk') s.glow(circ(x, y + 4, 46, '#ffc978', `opacity="0.55" ${s.blur(16)}`), circ(x, y + 2, 6, '#fff4d2'))
}

function streetLight(s: Svg, x: number, base: number, mode: Mode) {
  s.add(rect(x - 5, base - 330, 10, 330, '#3a3835'), path(`M${x},${base - 326} Q${x + 10},${base - 360} ${x + 70},${base - 352}`, 'none', 'stroke="#3a3835" stroke-width="8"'))
  s.add(rrect(x + 52, base - 358, 48, 12, 5, '#2b2926'))
  if (mode === 'dusk') s.glow(ell(x + 76, base - 330, 90, 60, '#ffd08a', `opacity="0.5" ${s.blur(20)}`), ellG(s, x + 76, base - 60, 160, 40))
}
const ellG = (s: Svg, cx: number, cy: number, rx: number, ry: number) => ell(cx, cy, rx, ry, s.rad([['#ffd08a', 0.35], ['#ffd08a', 0]]))

/** A window with frame. In dusk mode the glass glows (drawn above the overlay). */
function win(s: Svg, x: number, y: number, w: number, h: number, p: Pal, mode: Mode, panes = 2, warm = true) {
  s.add(rect(x - 7, y - 7, w + 14, h + 14, p.frame))
  if (mode === 'day' || !warm) {
    s.add(rect(x, y, w, h, s.lin(['#86a2b2', '#c4d4da', '#ecf1f0'], 1, 1)))
    s.add(poly([[x + w * 0.2, y], [x + w * 0.42, y], [x + w * 0.22, y + h], [x, y + h]], '#fff', 'opacity="0.22"'))
    for (let i = 1; i < panes; i++) s.add(rect(x + (w * i) / panes - 3, y, 6, h, p.frame))
  } else {
    s.glow(rect(x - 34, y - 34, w + 68, h + 68, '#ffb35a', `opacity="0.26" ${s.blur(24)}`))
    s.glow(rect(x, y, w, h, s.lin(['#ffe9b6', '#f7b45d', '#e48b3d'])))
    s.glow(rect(x + w * 0.05, y, w * 0.1, h, '#fbe1ac', 'opacity="0.75"'), rect(x + w * 0.85, y, w * 0.1, h, '#fbe1ac', 'opacity="0.75"'))
    for (let i = 1; i < panes; i++) s.glow(rect(x + (w * i) / panes - 3, y, 6, h, p.frame))
  }
}

function carFront(s: Svg, cx: number, base: number, w: number, color: string) {
  const h = w * 0.62
  s.add(ell(cx, base, w * 0.55, 10, '#000', 'opacity="0.3"'))
  s.add(path(`M${n(cx - w * 0.36)},${n(base - h * 0.5)} L${n(cx - w * 0.28)},${n(base - h)} L${n(cx + w * 0.28)},${n(base - h)} L${n(cx + w * 0.36)},${n(base - h * 0.5)} Z`, color))
  s.add(path(`M${n(cx - w * 0.31)},${n(base - h * 0.54)} L${n(cx - w * 0.25)},${n(base - h * 0.93)} L${n(cx + w * 0.25)},${n(base - h * 0.93)} L${n(cx + w * 0.31)},${n(base - h * 0.54)} Z`, '#29323a'))
  s.add(rrect(cx - w / 2, base - h * 0.56, w, h * 0.46, 16, color))
  s.add(rrect(cx - w * 0.17, base - h * 0.4, w * 0.34, h * 0.12, 6, '#262626'))
  s.add(rrect(cx - w * 0.45, base - h * 0.45, w * 0.17, h * 0.09, 6, '#f3efe3'), rrect(cx + w * 0.28, base - h * 0.45, w * 0.17, h * 0.09, 6, '#f3efe3'))
  s.add(rrect(cx - w * 0.47, base - h * 0.14, w * 0.15, h * 0.16, 6, '#1b1b1b'), rrect(cx + w * 0.32, base - h * 0.14, w * 0.15, h * 0.16, 6, '#1b1b1b'))
  s.add(rect(cx - w * 0.3, base - h * 0.2, w * 0.6, h * 0.06, shade(color, -0.25)))
}

type HouseO = { cx: number; base: number; W: number; floors: number; fh: number; pal: Pal; mode: Mode; r: Rnd }

/** Modern Indian house front: two volumes, balcony, wood fin, parapet, stair room and water tank. */
function houseDone(s: Svg, o: HouseO) {
  const { cx, base, W, floors, fh, pal: p, mode } = o
  const x0 = cx - W / 2, x1 = cx + W / 2, sp = x0 + W * 0.56, top = base - floors * fh
  s.add(ell(cx, base + 4, W * 0.62, 24, '#000', 'opacity="0.14"'))
  // stair room + water tank (behind the parapet)
  const mx = x0 + W * 0.07, mw = W * 0.26
  s.add(rect(mx, top - 150, mw, 150, shade(p.wall, -0.04)), rect(mx - 10, top - 162, mw + 20, 16, p.trim))
  s.add(rect(mx + mw * 0.56, top - 124, mw * 0.28, 120, p.wood))
  const tx = mx + mw * 0.1
  s.add(rect(tx, top - 236, 74, 74, '#2b2a28'), ell(tx + 37, top - 236, 37, 9, '#45423e'), rect(tx + 8, top - 228, 7, 62, '#fff', 'opacity="0.12"'))
  // volumes
  s.add(rect(x0, top, sp - x0, base - top, p.wall))
  s.add(rect(sp, top, x1 - sp, base - top, p.wall2))
  s.add(rect(sp - 18, top, 18, base - top, s.lin([['#000', 0], ['#000', 0.16]], 1, 0)))
  // floors
  for (let i = 0; i < floors; i++) {
    const y = base - (i + 1) * fh
    if (i === 0) {
      const px = sp + 26, pw = x1 - sp - 52, ph = fh * 0.8
      s.add(rect(px, base - ph, pw, ph, s.lin(['#24211e', '#48423b'])))
      carFront(s, px + pw / 2, base - 6, Math.min(pw * 0.62, 240), ['#b9bdc1', '#7c2f2f', '#2f4a6c', '#e7e2d8'][Math.floor(o.r() * 4)])
      if (mode === 'dusk') s.glow(ell(px + pw / 2, base - ph + 14, pw * 0.36, 26, '#ffd79a', `opacity="0.35" ${s.blur(12)}`))
      const dx = x0 + W * 0.1, dw = W * 0.11, dh = fh * 0.76
      s.add(rect(dx - 9, base - dh - 9, dw + 18, dh + 9, p.frame))
      s.add(rect(dx, base - dh, dw, dh, s.lin([shade(p.wood, 0.08), shade(p.wood, -0.22)], 1, 1)))
      for (let k = 1; k < 5; k++) s.add(rect(dx + (dw * k) / 5 - 1, base - dh + 12, 2, dh - 24, '#000', 'opacity="0.2"'))
      s.add(rect(dx + dw - 16, base - dh * 0.55, 5, 44, '#d8bf86'))
      win(s, x0 + W * 0.27, base - fh * 0.7, W * 0.23, fh * 0.42, p, mode, 3)
      lamp(s, dx - 24, base - dh + 18, mode)
    } else {
      const wx = x0 + W * 0.1, ww = W * 0.34, wy = y + fh * 0.24, wh = fh * 0.5
      s.add(rect(wx - 22, wy - 28, ww + 44, 13, p.trim), rect(wx - 22, wy - 15, ww + 44, 6, '#000', 'opacity="0.1"'))
      win(s, wx, wy, ww, wh, p, mode, 3)
      const bx = sp + 30, bw = x1 - sp - 60, by = y + fh * 0.1, bh = fh * 0.9
      s.add(rect(bx, by, bw, bh, s.lin(['#221f1c', '#3b3631'])))
      win(s, bx + 16, by + 14, bw - 32, bh - 16, p, mode, 4)
      const ry = base - i * fh
      const railTop = ry - fh * 0.42
      const railFn = mode === 'dusk' ? (x: string) => s.glow(x) : (x: string) => s.add(x)
      railFn(rect(bx - 14, railTop, bw + 28, fh * 0.42, '#dce8ec', `opacity="${mode === 'dusk' ? 0.16 : 0.34}"`))
      railFn(rect(bx - 14, railTop - 7, bw + 28, 9, '#8e959a'))
      for (const t of [0, 0.5, 1]) railFn(rect(bx - 14 + t * (bw + 22), railTop, 6, fh * 0.42, '#8e959a'))
      s.add(rect(bx - 22, ry - 6, bw + 44, 14, p.trim))
    }
    if (i < floors - 1) s.add(rect(x0 - 18, y - 9, W + 36, 18, p.trim), rect(x0 - 18, y + 9, W + 36, 7, '#000', 'opacity="0.1"'))
  }
  // wood fin across the upper floors
  const fx = sp - W * 0.085, fw = W * 0.06
  s.add(rect(fx, top - 70, fw, base - fh - top + 70, p.wood))
  for (let y = top - 60; y < base - fh; y += 16) s.add(rect(fx, y, fw, 2, '#000', 'opacity="0.18"'))
  s.add(rect(fx, top - 70, 6, base - fh - top + 70, '#fff', 'opacity="0.12"'))
  // parapet
  s.add(rect(x0 - 18, top - 46, W + 36, 46, p.trim), rect(x0 - 18, top, W + 36, 8, '#000', 'opacity="0.08"'))
  if (mode === 'dusk') s.glow(rect(x0 - 18, top - 10, W + 36, 6, '#ffd79a', `opacity="0.5" ${s.blur(4)}`))
}

/** Same footprint as houseDone, under construction: RCC frame, brick infill, scaffolding, materials. */
function houseFrame(s: Svg, o: HouseO) {
  const { cx, base, W, floors, fh, r } = o
  const x0 = cx - W / 2, x1 = cx + W / 2, top = base - floors * fh
  const conc = '#aaa59d', concD = '#8d887f'
  const brick = s.pattern(64, 26, rect(0, 0, 64, 26, '#b4644a') + rect(0, 12, 64, 2, '#dacbb7') + rect(0, 25, 64, 1, '#dacbb7') + rect(30, 0, 2, 12, '#dacbb7') + rect(62, 13, 2, 12, '#dacbb7') + rect(0, 3, 64, 2, '#000', 'opacity="0.06"'))
  s.add(ell(cx, base + 4, W * 0.62, 22, '#000', 'opacity="0.12"'))
  s.add(rect(x0 + 16, base - fh + 14, W * 0.46, fh - 14, brick))
  s.add(rect(x0 + W * 0.58, base - fh + 14, W * 0.18, fh * 0.55, brick))
  if (floors > 1) s.add(rect(x0 + 16, base - 2 * fh + 14, W * 0.22, fh * 0.6, brick))
  const cols = [0, 0.33, 0.56, 0.8, 1].map((t) => x0 + t * W)
  for (let i = 0; i < floors; i++) {
    const y = base - (i + 1) * fh
    for (let x = x0 + 50; x < x1 - 30; x += 46) s.add(line(x, y + 14, x + (r() - 0.5) * 6, y + fh, '#7b6a54', 3, 'opacity="0.55"'))
  }
  for (const c of cols) s.add(rect(c - 15, top, 30, base - top, conc), rect(c - 15, top, 9, base - top, concD, 'opacity="0.55"'))
  for (let i = 1; i <= floors; i++) {
    const y = base - i * fh
    s.add(rect(x0 - 20, y - 10, W + 40, 24, conc), rect(x0 - 20, y + 14, W + 40, 7, '#000', 'opacity="0.13"'))
  }
  for (const c of cols) for (const k of [-7, 0, 7]) s.add(line(c + k, top - 10, c + k * 1.4, top - 78, '#5d4b3d', 3))
  // bamboo scaffolding on the right
  const bam = '#b68d56'
  for (let i = 0; i < 4; i++) s.add(line(x1 + 30 + i * 46, base, x1 + 26 + i * 46, top - 60, bam, 7))
  for (let y = base - 70; y > top - 50; y -= 110) s.add(line(x1 + 14, y, x1 + 30 + 3 * 46 + 18, y - 6, bam, 6))
  for (let y = base - 10; y > top; y -= 220) s.add(line(x1 + 30, y, x1 + 30 + 3 * 46, y - 210, bam, 5, 'opacity="0.85"'))
  // site materials
  s.add(path(`M${x0 - 140},${base + 70} Q${x0 - 40},${base - 70} ${x0 + 70},${base + 70} Z`, '#d9c08f'), path(`M${x0 - 120},${base + 70} Q${x0 - 50},${base - 30} ${x0 + 10},${base + 70} Z`, '#cdb17d', 'opacity="0.7"'))
  for (let row = 0; row < 4; row++) for (let k = 0; k < 6 - row; k++) s.add(rect(cx - 60 + k * 30 + row * 15, base + 64 - row * 14, 28, 13, k % 2 ? '#b4644a' : '#a85a42'))
  for (let k = 0; k < 4; k++) s.add(rrect(cx + 170 + k * 44, base + 40 - (k % 2) * 14, 42, 30, 8, '#e4dfd3'), rect(cx + 178 + k * 44, base + 50 - (k % 2) * 14, 26, 4, '#8a8478'))
}

function boundary(s: Svg, o: { x1: number; x2: number; top: number; base: number; gx: number; gw: number; pal: Pal; mode: Mode; kind: 'new' | 'old' | 'none'; r: Rnd }) {
  const { x1, x2, top, base, gx, gw, pal: p, r } = o
  if (o.kind === 'none') return
  const wallH = base - top
  const seg = (a: number, b: number) => {
    if (b <= a) return
    if (o.kind === 'new') {
      s.add(rect(a, top, b - a, wallH, p.stone))
      for (let y = top + 16; y < base; y += 24) s.add(rect(a, y, b - a, 2, '#000', 'opacity="0.09"'))
      for (let y = top + 2; y < base - 4; y += 24) for (let x = a + ((y / 24) % 2) * 34 + r() * 20; x < b - 4; x += 66 + r() * 34) s.add(rect(x, y, 2, 20, '#000', 'opacity="0.08"'))
      s.add(rect(a - 4, top - 12, b - a + 8, 14, p.trim))
    } else {
      s.add(rect(a, top, b - a, wallH, '#cdbb98'))
      for (let i = 0; i < (b - a) / 40; i++) s.add(ell(a + r() * (b - a), top + 10 + r() * (wallH - 20), 12 + r() * 30, 6 + r() * 14, r() > 0.5 ? '#a99572' : '#ddd0b4', 'opacity="0.6"'))
      for (let x = a + 30; x < b; x += 110 + r() * 80) s.add(rect(x, top, 18 + r() * 20, wallH * (0.4 + r() * 0.5), s.lin([['#6f5f45', 0.45], ['#6f5f45', 0]])))
      s.add(rect(a - 3, top - 8, b - a + 6, 10, '#b9a684'))
    }
  }
  const pw = 46, ph = wallH + 64
  seg(x1, gx - pw); seg(gx + gw + pw, x2)
  for (const px of [gx - pw, gx + gw]) {
    s.add(rect(px, base - ph, pw, ph, o.kind === 'new' ? p.wall2 : '#c4b08d'), rect(px - 7, base - ph - 13, pw + 14, 15, o.kind === 'new' ? p.trim : '#b19d7a'))
    if (o.kind === 'new') lamp(s, px + pw / 2, base - ph - 30, o.mode)
  }
  const gh = wallH + 44, gy = base - gh
  if (o.kind === 'new') {
    s.add(rect(gx, gy, gw, gh, '#1e1c1a'))
    for (let y = gy + 10; y < base - 8; y += 17) s.add(rect(gx + 10, y, gw - 20, 9, '#36322e'))
    s.add(rect(gx + gw * 0.07, gy + gh * 0.32, gw * 0.86, gh * 0.2, p.wood), rect(gx + gw * 0.07, gy + gh * 0.32, gw * 0.86, 4, '#fff', 'opacity="0.15"'))
    s.add(rect(gx + gw / 2 - 2, gy, 4, gh, '#000', 'opacity="0.5"'))
  } else {
    s.add(rect(gx, gy, gw, 10, '#6d4b33'), rect(gx, base - 12, gw, 10, '#6d4b33'), rect(gx, gy + gh * 0.45, gw, 8, '#6d4b33'))
    for (let x = gx + 6; x < gx + gw; x += 24) {
      if (r() < 0.12) continue
      const lean = r() < 0.15 ? (r() - 0.5) * 16 : 0
      s.add(line(x, gy + 4, x + lean, base - 6, r() > 0.5 ? '#7a5338' : '#8d5a35', 6))
    }
    for (let i = 0; i < 14; i++) s.add(ell(gx + r() * gw, gy + r() * gh, 6 + r() * 14, 4 + r() * 8, '#a8582a', 'opacity="0.55"'))
    for (let i = 0; i < 9; i++) s.add(path(`M${n(gx + r() * gw)},${base} q4,-26 10,-34 q2,20 6,34 Z`, '#6f8a50'))
  }
}

// ---------------------------------------------------------------- outdoor scenes
type Ext = { w?: number; h?: number; mode?: Mode; seed?: number }

export function houseScene(o: Ext & { floors: number; pal: Pal; state: 'done' | 'frame'; W?: number }) {
  const w = o.w ?? 1600, h = o.h ?? 1200, mode = o.mode ?? 'day', seed = o.seed ?? 1
  // Separate random streams, so the "frame" and "done" versions share the same sky and tree (they line up in the slider).
  const r = rng(seed + 200), rSky = rng(seed), rTree = rng(seed + 100)
  const s = new Svg(w, h)
  const fh = o.floors >= 3 ? 210 : 235, base = h * 0.78, W = o.W ?? 840
  sky(s, mode, base - 30, rSky); skyline(s, mode, base - 20, rSky)
  if (o.state === 'frame') soil(s, base - 6, r)
  const ho: HouseO = { cx: w * 0.53, base, W, floors: o.floors, fh, pal: o.pal, mode, r }
  tree(s, w * 0.53 - W / 2 - 150, base + 20, 1.25, rTree)
  if (o.state === 'done') {
    houseDone(s, ho)
    boundary(s, { x1: 0, x2: w, top: base - 40, base: base + 70, gx: w * 0.53 + W * 0.08, gw: W * 0.38, pal: o.pal, mode, kind: 'new', r })
    shrubs(s, 20, w * 0.53 + W * 0.08 - 60, base - 40, r)
    potPlant(s, w * 0.53 + W / 2 + 120, base + 70, 1.1)
    street(s, base + 70)
    streetLight(s, w * 0.06, base + 70, mode)
  } else {
    houseFrame(s, ho)
    s.add(rect(0, base + 70, w, 12, '#8c7656', 'opacity="0.5"'))
    street(s, base + 82)
  }
  return s.render(mode === 'dusk' ? DUSK_OVERLAY(s) : '')
}

/** Older two-storey house, before (faded, seepage, cracks, wires) or after renovation. Same geometry. */
export function oldHouseScene(o: Ext & { state: 'old' | 'new'; pal?: Pal }) {
  const w = o.w ?? 1600, h = o.h ?? 1200, mode = o.mode ?? 'day'
  const r = rng(o.seed ?? 7)
  const s = new Svg(w, h)
  const base = h * 0.78, W = 860, fh = 250, x0 = w / 2 - W / 2, x1 = w / 2 + W / 2, top = base - 2 * fh
  const old = o.state === 'old'
  const p = o.pal ?? PAL.terracotta
  sky(s, mode, base - 30, r); skyline(s, mode, base - 20, r)
  tree(s, x1 + 190, base + 20, 1.2, r)
  const paint = old ? '#d7c49e' : '#f4ecdf'
  const band = old ? '#c2ad86' : p.wall2
  s.add(ell(w / 2, base + 4, W * 0.62, 22, '#000', 'opacity="0.13"'))
  s.add(rect(x0, top, W, base - top, paint))
  // parapet: old jaali / new solid band
  s.add(rect(x0 - 14, top - 56, W + 28, 56, old ? '#cbb68f' : p.trim))
  if (old) for (let x = x0 + 10; x < x1 - 20; x += 40) s.add(rect(x, top - 44, 22, 30, '#8f7e5f'))
  else s.add(rect(x0 - 14, top - 14, W + 28, 14, band))
  s.add(rect(x0 - 18, base - fh - 10, W + 36, 20, old ? '#c6b18b' : band))
  const winFn = (x: number, y: number, ww: number, wh: number) => {
    s.add(rect(x - 30, y - 34, ww + 60, 14, old ? '#bea983' : band), rect(x - 30, y - 20, ww + 60, 6, '#000', 'opacity="0.1"'))
    if (old) {
      s.add(rect(x - 8, y - 8, ww + 16, wh + 16, '#5b3d27'), rect(x, y, ww, wh, '#3d4a4f'))
      s.add(rect(x + ww / 2 - 3, y, 6, wh, '#5b3d27'))
      for (let gx = x + 14; gx < x + ww; gx += 22) s.add(rect(gx, y, 3, wh, '#2d2a27'))
      for (const gy of [y + wh * 0.33, y + wh * 0.66]) s.add(rect(x, gy, ww, 3, '#2d2a27'))
    } else {
      win(s, x, y, ww, wh, { ...p, frame: '#f7f6f2' }, mode, 2)
      s.add(rect(x - 14, y + wh + 6, ww + 28, 10, band))
    }
  }
  winFn(x0 + 70, top + 70, 190, 130); winFn(x1 - 260, top + 70, 190, 130)
  // balcony (first floor middle)
  const bx = w / 2 - 110, bw = 220
  s.add(rect(bx, top + 40, bw, fh - 50, old ? '#5d4430' : s.lin(['#2b2723', '#46403a'])))
  if (!old) win(s, bx + 14, top + 52, bw - 28, fh - 70, { ...p, frame: '#f7f6f2' }, mode, 2)
  s.add(rect(bx - 30, base - fh - 30, bw + 60, 20, old ? '#bea983' : p.trim))
  if (old) { for (let x = bx - 24; x < bx + bw + 24; x += 18) s.add(rect(x, base - fh - 120, 7, 92, '#cbb68f')); s.add(rect(bx - 30, base - fh - 128, bw + 60, 12, '#cbb68f')) }
  else { s.add(rect(bx - 30, base - fh - 112, bw + 60, 82, '#dfe9ec', 'opacity="0.35"'), rect(bx - 30, base - fh - 118, bw + 60, 8, '#55524e')) }
  // ground floor: door + two windows
  winFn(x0 + 70, base - fh + 80, 190, 130); winFn(x1 - 260, base - fh + 80, 190, 130)
  const dx = w / 2 - 70, dw = 140, dh = 190
  s.add(rect(dx - 10, base - dh - 10, dw + 20, dh + 10, old ? '#4c3626' : p.frame))
  if (old) { s.add(rect(dx, base - dh, dw, dh, '#5f7f7a'), rect(dx + dw / 2 - 2, base - dh, 4, dh, '#3b4f4b')); for (let i = 0; i < 8; i++) s.add(ell(dx + r() * dw, base - dh + r() * dh, 6 + r() * 12, 4 + r() * 8, '#c9c2ad', 'opacity="0.8"')) }
  else { s.add(rect(dx, base - dh, dw, dh, s.lin([shade(p.wood, 0.1), shade(p.wood, -0.2)], 1, 1))); for (let k = 1; k < 6; k++) s.add(rect(dx + (dw * k) / 6 - 1, base - dh + 12, 2, dh - 24, '#000', 'opacity="0.18"')); lamp(s, dx - 30, base - dh + 20, mode); lamp(s, dx + dw + 30, base - dh + 20, mode) }
  if (old) {
    // seepage, cracks, peeling, wires
    for (let i = 0; i < 9; i++) { const sx = x0 + r() * W, sw = 30 + r() * 80; s.add(rect(sx, top, sw, 60 + r() * 220, s.lin([['#5e4f39', 0.5], ['#5e4f39', 0]]))) }
    for (let i = 0; i < 5; i++) { let cx2 = x0 + 40 + r() * (W - 80), cy2 = top + 40 + r() * (base - top - 120); const pts: Pt[] = [[cx2, cy2]]; for (let k = 0; k < 6; k++) { cx2 += (r() - 0.3) * 26; cy2 += 14 + r() * 22; pts.push([cx2, cy2]) } s.add(pline(pts, '#5a4a36', 2.5)) }
    for (let i = 0; i < 14; i++) s.add(ell(x0 + r() * W, top + r() * (base - top), 10 + r() * 26, 6 + r() * 14, '#ece0c6', 'opacity="0.75"'))
    s.add(rect(x0 - 160, base - 420, 12, 420, '#6a5f53'))
    for (let k = 0; k < 3; k++) s.add(path(`M${x0 - 154},${base - 410 + k * 12} Q${w / 2},${top - 30 + k * 30} ${x1 + 40},${top + 20 + k * 14}`, 'none', 'stroke="#2c2824" stroke-width="2.5"'))
  } else {
    potPlant(s, dx - 90, base, 0.9); potPlant(s, dx + dw + 90, base, 0.9)
  }
  boundary(s, { x1: 0, x2: w, top: base - 30, base: base + 70, gx: w / 2 - 170, gw: 340, pal: p, mode, kind: old ? 'old' : 'new', r })
  street(s, base + 70)
  return s.render(mode === 'dusk' ? DUSK_OVERLAY(s) : '')
}

/** Close view of a main gate between pillars, old (rusted) or new (MS + wood panel). */
export function gateScene(o: Ext & { state: 'old' | 'new'; pal?: Pal }) {
  const w = o.w ?? 1600, h = o.h ?? 1200, mode = o.mode ?? 'day', r = rng(o.seed ?? 11)
  const s = new Svg(w, h)
  const p = o.pal ?? PAL.charcoal
  const base = h * 0.84
  sky(s, mode, h * 0.5, r)
  // house behind
  const hx = w * 0.18, hw = w * 0.64, ht = h * 0.2
  s.add(rect(hx, ht, hw, base - ht, o.state === 'old' ? '#d2c19d' : p.wall), rect(hx - 16, ht - 40, hw + 32, 40, o.state === 'old' ? '#c6b18b' : p.trim))
  win(s, hx + 70, ht + 70, 220, 150, o.state === 'old' ? { ...p, frame: '#5b3d27' } : p, mode, 3)
  win(s, hx + hw - 290, ht + 70, 220, 150, o.state === 'old' ? { ...p, frame: '#5b3d27' } : p, mode, 3)
  s.add(rect(hx - 20, ht + 270, hw + 40, 18, o.state === 'old' ? '#c6b18b' : p.trim))
  tree(s, w * 0.08, base, 1.5, r)
  const wallTop = base - 300, gx = w * 0.27, gw = w * 0.46
  boundary(s, { x1: 0, x2: w, top: wallTop, base, gx, gw, pal: p, mode, kind: o.state === 'old' ? 'old' : 'new', r })
  if (o.state === 'new') {
    // laser-cut motif panel on the gate
    const gy = base - (base - wallTop + 44)
    const mx = gx + gw * 0.12, my = gy + 40, mw = gw * 0.76, mh = 120
    s.add(rect(mx, my, mw, mh, '#1e1c1a'))
    for (let k = 0; k < 9; k++) { const cx = mx + 40 + k * ((mw - 80) / 8); s.add(`<g fill="none" stroke="${p.accent}" stroke-width="5">${circ(cx, my + mh / 2, 30, 'none')}${line(cx - 30, my + mh / 2, cx + 30, my + mh / 2, p.accent, 5)}${line(cx, my + mh / 2 - 30, cx, my + mh / 2 + 30, p.accent, 5)}</g>`) }
    potPlant(s, gx - 140, base, 1.2); potPlant(s, gx + gw + 140, base, 1.2)
  }
  street(s, base)
  return s.render(mode === 'dusk' ? DUSK_OVERLAY(s) : '')
}

/** Steel portal-frame warehouse: empty marked plot (before) or finished shed (after). */
export function shedScene(o: Ext & { state: 'plot' | 'done' }) {
  const w = o.w ?? 1600, h = o.h ?? 1200, r = rng(o.seed ?? 21)
  const s = new Svg(w, h)
  const base = h * 0.74
  sky(s, 'day', base - 20, r); skyline(s, 'day', base - 10, r)
  soil(s, base - 4, r)
  const fx = 260, fw = 620, wallH = 280, ridge = 150
  if (o.state === 'plot') {
    const pts: Pt[] = [[fx, base + 40], [fx + fw, base + 40], [fx + fw + 360, base - 60], [fx + 360, base - 60]]
    for (const [x, y] of pts) s.add(rect(x - 4, y - 46, 8, 50, '#8a6b45'), rect(x - 6, y - 52, 12, 10, '#e05a2b'))
    for (let i = 0; i < 4; i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % 4]; s.add(line(ax, ay - 40, bx, by - 40, '#f1e6c8', 2)) }
    for (let k = 0; k < 6; k++) s.add(rect(1050 + k * 8, base + 70 - k * 12, 300, 12, k % 2 ? '#7b8288' : '#6a7177'))
    s.add(rect(1180, base - 120, 10, 160, '#5a4a3b'), rect(1120, base - 210, 130, 96, '#f4efe2'), rect(1132, base - 196, 106, 10, '#c8792b'), rect(1132, base - 176, 80, 8, '#9a948a'), rect(1132, base - 160, 94, 8, '#9a948a'))
    for (let i = 0; i < 30; i++) s.add(ell(r() * w, base + 20 + r() * (h - base - 20), 4 + r() * 8, 3 + r() * 5, '#7f6a4c'))
  } else {
    s.add(rect(fx - 40, base + 10, fw + 480, h - base, '#cfcac0'))
    const dx = 380, dy = -120
    s.add(poly([[fx + fw, base - wallH], [fx + fw + dx, base - wallH + dy], [fx + fw + dx, base + dy], [fx + fw, base]], '#9aa4ab'))
    for (let k = 1; k < 16; k++) { const t = k / 16; s.add(line(fx + fw + dx * t, base - wallH + dy * t, fx + fw + dx * t, base + dy * t, '#7f8a92', 3)) }
    s.add(poly([[fx + fw / 2, base - wallH - ridge], [fx + fw / 2 + dx, base - wallH - ridge + dy], [fx + fw + dx + 20, base - wallH + dy + 6], [fx + fw + 20, base - wallH + 6]], '#c8792b'))
    for (let k = 1; k < 22; k++) { const t = k / 22; s.add(line(fx + fw / 2 + dx * t, base - wallH - ridge + dy * t, fx + fw + 20 + dx * t, base - wallH + 6 + dy * t, '#a9621f', 3)) }
    s.add(poly([[fx - 20, base - wallH + 6], [fx + fw / 2, base - wallH - ridge], [fx + fw + 20, base - wallH + 6]], '#e7e2d8'))
    s.add(rect(fx, base - wallH, fw, wallH, '#d8d4cc'))
    for (let x = fx + 10; x < fx + fw; x += 14) s.add(rect(x, base - wallH, 3, wallH, '#c3bfb6'))
    const sx = fx + 120, sw = fw - 240, sh = wallH - 30
    s.add(rect(sx, base - sh, sw, sh, '#2e2b28'))
    s.add(rect(sx, base - sh, sw, sh * 0.55, '#a8adb1'))
    for (let y = base - sh + 8; y < base - sh * 0.45; y += 12) s.add(rect(sx, y, sw, 3, '#8b9195'))
    s.add(rect(fx - 26, base - wallH - 10, 26, wallH + 10, '#3a4a5c'), rect(fx + fw, base - wallH - 10, 26, wallH + 10, '#3a4a5c'))
    s.add(pline([[fx - 20, base - wallH + 6], [fx + fw / 2, base - wallH - ridge], [fx + fw + 20, base - wallH + 6]], '#3a4a5c', 16))
    for (let k = 1; k < 6; k++) { const t = k / 6; const x = fx + fw * t; const y = base - wallH - ridge * (1 - Math.abs(t - 0.5) * 2); s.add(line(x, base - wallH, x, y, '#3a4a5c', 5)) }
    s.add(rrect(fx + fw + 220, base - 40, 260, 110, 10, '#e9e5dc'), rect(fx + fw + 420, base - 20, 90, 80, '#c8792b'), circ(fx + fw + 280, base + 72, 22, '#1d1d1d'), circ(fx + fw + 450, base + 72, 22, '#1d1d1d'))
  }
  return s.render()
}

/** Inside the finished shed: trusses running back to a vanishing point. */
export function shedInside(o: Ext = {}) {
  const w = o.w ?? 1600, h = o.h ?? 1200
  const s = new Svg(w, h)
  const vx = w / 2, vy = h * 0.52
  s.add(rect(0, 0, w, h, s.lin(['#d9d6cf', '#bdb8ae'])))
  s.add(poly([[0, h], [w, h], [vx + 120, vy + 90], [vx - 120, vy + 90]], s.lin(['#9e988d', '#c9c3b8'])))
  for (let k = 0; k < 7; k++) {
    const t = Math.pow(0.68, k), half = 760 * t, floor = vy + 90 + (h - vy - 90) * t
    const ridgeY = floor - 860 * t
    s.add(rect(vx - half - 20 * t, ridgeY + 260 * t, 26 * t, floor - ridgeY - 260 * t, '#3a4a5c'), rect(vx + half - 6 * t, ridgeY + 260 * t, 26 * t, floor - ridgeY - 260 * t, '#3a4a5c'))
    s.add(pline([[vx - half, ridgeY + 260 * t], [vx, ridgeY], [vx + half, ridgeY + 260 * t]], '#3a4a5c', Math.max(3, 18 * t)))
    s.add(line(vx - half, ridgeY + 300 * t, vx + half, ridgeY + 300 * t, '#3a4a5c', Math.max(2, 9 * t)))
    for (let q = 1; q < 6; q++) { const x = vx - half + (2 * half * q) / 6; const yTop = ridgeY + 260 * t * Math.abs(x - vx) / half; s.add(line(x, yTop, x, ridgeY + 300 * t, '#3a4a5c', Math.max(1.5, 5 * t))) }
  }
  for (let k = 0; k < 3; k++) s.add(poly([[vx - 300 + k * 260, 0], [vx - 220 + k * 260, 0], [vx - 60 + k * 140, h], [vx - 200 + k * 140, h]], '#fff9e8', 'opacity="0.12"'))
  for (let k = 0; k < 5; k++) s.add(rect(140 + k * 60, h - 260 + k * 8, 200, 150 - k * 8, k % 2 ? '#c8a16a' : '#b88f5c'), rect(140 + k * 60, h - 260 + k * 8, 200, 8, '#fff', 'opacity="0.2"'))
  return s.render()
}

/** Shop front: bare shell with half-open shutter (before) or finished showroom (after). */
export function shopScene(o: Ext & { state: 'bare' | 'done' }) {
  const w = o.w ?? 1600, h = o.h ?? 1200, mode = o.mode ?? 'day', r = rng(o.seed ?? 31)
  const s = new Svg(w, h)
  const base = h * 0.8, x0 = 230, x1 = w - 230
  sky(s, mode, base - 30, r)
  s.add(rect(0, 120, x0 - 20, base - 120, '#c9b9a0'), rect(x1 + 20, 200, w - x1, base - 200, '#b9b2a6'))
  s.add(rect(x0, 180, x1 - x0, base - 180, o.state === 'done' ? '#efe8dc' : '#cfc6b6'), rect(x0 - 16, 150, x1 - x0 + 32, 36, o.state === 'done' ? '#fbf8f2' : '#bfb4a2'))
  win(s, x0 + 120, 250, 280, 170, PAL.grey, mode, 3); win(s, x1 - 400, 250, 280, 170, PAL.grey, mode, 3)
  const sy = base - 430
  if (o.state === 'done') {
    s.add(rect(x0 - 10, sy - 110, x1 - x0 + 20, 110, '#1f1d1a'), rect(x0 - 10, sy - 18, x1 - x0 + 20, 6, '#c8792b'))
    for (let k = 0; k < 3; k++) s.add(rect(x0 + 80 + k * 34, sy - 84, 22, 56 - k * 12, '#c8792b'))
    for (let k = 0; k < 5; k++) s.add(rrect(x0 + 230 + k * 70, sy - 70, 50, 28, 6, '#f3ede2', 'opacity="0.9"'))
    s.add(rect(x0, sy, x1 - x0, base - sy, '#2a2724'))
    const gl = s.lin(mode === 'dusk' ? ['#ffe7b3', '#f0b566'] : ['#e8eef0', '#c6d3d8'])
    const add = mode === 'dusk' ? (x: string) => s.glow(x) : (x: string) => s.add(x)
    add(rect(x0 + 20, sy + 20, x1 - x0 - 40, base - sy - 20, gl))
    add(rrect(x0 + 120, base - 150, 300, 110, 20, '#8a5a3c'))
    add(rrect(x0 + 110, base - 190, 320, 70, 20, '#9c6a48'))
    add(rrect(x0 + 520, base - 130, 170, 90, 14, '#5d7a6c'))
    add(rect(x1 - 360, base - 260, 8, 220, '#2b2724'))
    add(path(`M${x1 - 396},${base - 260} L${x1 - 320},${base - 260} L${x1 - 336},${base - 300} L${x1 - 380},${base - 300} Z`, '#c8792b'))
    for (let k = 0; k < 6; k++) add(line(x0 + 20 + ((x1 - x0 - 40) * k) / 5, sy + 20, x0 + 20 + ((x1 - x0 - 40) * k) / 5, base, '#2a2724', 8))
    add(poly([[x0 + 40, sy + 20], [x0 + 200, sy + 20], [x0 + 60, base], [x0 + 20, base]], '#fff', 'opacity="0.18"'))
    for (const k of [0.2, 0.5, 0.8]) lamp(s, x0 + (x1 - x0) * k, sy - 130, mode)
    potPlant(s, x0 - 50, base, 1.1); potPlant(s, x1 + 50, base, 1.1)
  } else {
    s.add(rect(x0, sy, x1 - x0, base - sy, '#191715'))
    s.add(rect(x0, sy, x1 - x0, (base - sy) * 0.5, '#9ea2a5'))
    for (let y = sy + 6; y < sy + (base - sy) * 0.5; y += 13) s.add(rect(x0, y, x1 - x0, 4, '#80858a'))
    s.add(rect(x0, sy + (base - sy) * 0.5 - 8, x1 - x0, 14, '#6d7276'))
    for (let i = 0; i < 12; i++) s.add(ell(x0 + r() * (x1 - x0), 200 + r() * (sy - 220), 14 + r() * 34, 8 + r() * 18, '#b9ae9a', 'opacity="0.8"'))
    s.add(line(x1 - 300, base, x1 - 230, sy + 60, '#a7824f', 9), line(x1 - 220, base, x1 - 160, sy + 60, '#a7824f', 9))
    for (let k = 0; k < 7; k++) s.add(line(x1 - 290 + k * 9, base - 40 - k * 48, x1 - 214 + k * 8.5, base - 40 - k * 48, '#a7824f', 6))
    for (let k = 0; k < 3; k++) s.add(rrect(x0 + 140 + k * 70, base - 52 - (k % 2) * 20, 66, 46, 10, '#e2ddd0'))
  }
  s.add(rect(0, base, w, h - base, s.lin(['#cfc6b5', '#a59c8c'])))
  for (let x = 0; x < w; x += 70) s.add(rect(x, base, 2, h - base, '#b6ac9a'))
  return s.render(mode === 'dusk' ? DUSK_OVERLAY(s) : '')
}

// ---------------------------------------------------------------- interiors (one-point perspective box)
const VX = 800, VY = 560, SC = 0.6
const BX0 = VX - VX * SC, BY0 = VY - VY * SC, BX1 = VX + VX * SC, BY1 = VY + (1200 - VY) * SC
const wallH = BY1 - BY0

function room(s: Svg, o: { wall: string; side?: string; floor: string; floorKind: 'tiles' | 'wood' | 'cement'; ceiling?: string; cove?: boolean; spots?: number; r: Rnd }) {
  const side = o.side ?? shade(o.wall, -0.07), ceil = o.ceiling ?? shade(o.wall, 0.4)
  s.add(poly([[0, 0], [1600, 0], [BX1, BY0], [BX0, BY0]], s.lin([shade(ceil, -0.08), ceil])))
  s.add(poly([[0, 0], [BX0, BY0], [BX0, BY1], [0, 1200]], s.lin([shade(side, -0.06), side], 1, 0)))
  s.add(poly([[1600, 0], [BX1, BY0], [BX1, BY1], [1600, 1200]], s.lin([side, shade(side, -0.08)], 1, 0)))
  s.add(rect(BX0, BY0, BX1 - BX0, wallH, o.wall))
  s.add(poly([[BX0, BY1], [BX1, BY1], [1600, 1200], [0, 1200]], s.lin([shade(o.floor, -0.08), o.floor])))
  const fl = s.clip(poly([[BX0, BY1], [BX1, BY1], [1600, 1200], [0, 1200]], '#000'))
  const lines: string[] = []
  if (o.floorKind !== 'cement') {
    const cols = o.floorKind === 'wood' ? 16 : 8
    for (let k = 0; k <= cols; k++) { const xb = BX0 + ((BX1 - BX0) * k) / cols; lines.push(line(xb, BY1, VX + (xb - VX) * (640 / (BY1 - VY)), 1200, '#000', o.floorKind === 'wood' ? 1.5 : 2, 'opacity="0.13"')) }
    const rows = o.floorKind === 'wood' ? 14 : 6
    for (let k = 1; k < rows; k++) {
      const y = VY + (BY1 - VY) / (1 - (0.4 * k) / rows)
      if (o.floorKind === 'tiles') lines.push(line(0, y, 1600, y, '#000', 2, 'opacity="0.12"'))
      else for (let j = 0; j < cols; j++) if ((j + k) % 3 === 0) { const xa = VX + (BX0 + ((BX1 - BX0) * j) / cols - VX) * ((y - VY) / (BY1 - VY)); const xb2 = VX + (BX0 + ((BX1 - BX0) * (j + 1)) / cols - VX) * ((y - VY) / (BY1 - VY)); lines.push(line(xa, y, xb2, y, '#000', 1.5, 'opacity="0.14"')) }
    }
    lines.push(poly([[BX0, BY1], [BX1, BY1], [1600, 1200], [0, 1200]], s.lin([['#fff', 0.1], ['#fff', 0]], 0.6, 1, 0.4, 0)))
  } else {
    for (let i = 0; i < 40; i++) lines.push(ell(o.r() * 1600, BY1 + o.r() * (1200 - BY1), 20 + o.r() * 60, 6 + o.r() * 14, '#000', 'opacity="0.05"'))
  }
  s.add(`<g ${fl}>${lines.join('')}</g>`)
  s.add(rect(BX0, BY1 - 12, BX1 - BX0, 12, shade(o.wall, -0.16)))
  s.add(poly([[BX0, BY0], [BX0 + 30, BY0], [BX0 + 30, BY1], [BX0, BY1]], s.lin([['#000', 0.08], ['#000', 0]], 1, 0)))
  s.add(poly([[BX1 - 30, BY0], [BX1, BY0], [BX1, BY1], [BX1 - 30, BY1]], s.lin([['#000', 0], ['#000', 0.08]], 1, 0)))
  if (o.cove) {
    const t = 0.38
    const pts: Pt[] = [[0 + (BX0 - 0) * t, 0 + BY0 * t], [1600 - (1600 - BX1) * t, BY0 * t], [BX1 - 40, BY0 - 4], [BX0 + 40, BY0 - 4]]
    s.add(poly(pts, shade(ceil, 0.1)))
    s.glow(pline([...pts, pts[0]], '#ffd9a0', 7, `opacity="0.8" ${s.blur(6)}`))
  }
  for (let k = 0; k < (o.spots ?? 0); k++) {
    const x = BX0 + 120 + ((BX1 - BX0 - 240) * k) / Math.max(1, (o.spots ?? 1) - 1)
    s.add(circ(x, BY0 - 30, 9, '#fffaf0'), circ(x, BY0 - 30, 5, '#ffe9bf'))
    s.add(ell(x, BY0 + 110, 70, 120, s.rad([['#fff1cf', 0.45], ['#fff1cf', 0]])))
  }
}

/** Points on the left wall: screen x between 0 and BX0, f = height fraction of the wall (0 floor, 1 ceiling). */
const leftWall = (x: number, f: number): Pt => { const d = VX - x; return [x, VY + d * ((BY1 - VY) / (VX - BX0)) - f * d * (wallH / (VX - BX0))] }
const rightWall = (x: number, f: number): Pt => { const d = x - VX; return [x, VY + d * ((BY1 - VY) / (BX1 - VX)) - f * d * (wallH / (BX1 - VX))] }
const yAt = (f: number) => BY1 - f * wallH

function sideWindow(s: Svg, side: 'left' | 'right', xa: number, xb: number, f0: number, f1: number, mode: Mode, curtain = '#e9dcc6') {
  const W = side === 'left' ? leftWall : rightWall
  const q = [W(xa, f0), W(xb, f0), W(xb, f1), W(xa, f1)]
  s.add(poly(q, '#3a3530'))
  const inset = (pt: Pt, c: Pt, k: number): Pt => [pt[0] + (c[0] - pt[0]) * k, pt[1] + (c[1] - pt[1]) * k]
  const cx = (q[0][0] + q[2][0]) / 2, cy = (q[0][1] + q[2][1]) / 2
  const g = q.map((pt) => inset(pt, [cx, cy], 0.06))
  s.add(poly(g, mode === 'day' ? s.lin(['#dfeef3', '#a9c7d2']) : s.lin(['#1f2846', '#3c3a5c'])))
  s.add(line((g[0][0] + g[1][0]) / 2, (g[0][1] + g[1][1]) / 2, (g[2][0] + g[3][0]) / 2, (g[2][1] + g[3][1]) / 2, '#3a3530', 6))
  // curtains
  const c1 = [W(xa - (side === 'left' ? -0 : 0), Math.min(1, f1 + 0.04)), W(xa, 0.02)]
  s.add(poly([c1[0], W(xa + (xb - xa) * 0.18, Math.min(1, f1 + 0.04)), W(xa + (xb - xa) * 0.14, 0.02), c1[1]], curtain))
  s.add(poly([W(xb - (xb - xa) * 0.18, Math.min(1, f1 + 0.04)), W(xb, Math.min(1, f1 + 0.04)), W(xb, 0.02), W(xb - (xb - xa) * 0.14, 0.02)], curtain))
  if (mode === 'day') s.add(poly([[g[0][0], g[0][1]], [g[1][0], g[1][1]], [g[1][0] + 260 * (side === 'left' ? 1 : -1), 1200], [g[0][0] + 360 * (side === 'left' ? 1 : -1), 1200]], '#fff6e0', 'opacity="0.13"'))
}

function pendant(s: Svg, x: number, y: number, color: string, mode: Mode) {
  s.add(line(x, BY0 - 60, x, y, '#2a2724', 2))
  s.add(path(`M${x - 34},${y + 40} L${x - 14},${y} L${x + 14},${y} L${x + 34},${y + 40} Z`, color))
  s.add(ell(x, y + 40, 34, 7, '#fff1cf'))
  s.glow(ell(x, y + 70, 90, 60, '#ffd9a0', `opacity="${mode === 'dusk' ? 0.45 : 0.25}" ${s.blur(18)}`))
}

const plant = (s: Svg, x: number, base: number, k = 1) => potPlant(s, x, base, k, '#d9d2c4')

export function kitchenScene(o: { state: 'old' | 'new'; pal?: Pal; cab?: string; seed?: number; island?: boolean; mode?: Mode }) {
  const r = rng(o.seed ?? 41), mode = o.mode ?? 'day'
  const s = new Svg(1600, 1200)
  const cab = o.cab ?? '#e9e3d6'
  if (o.state === 'old') {
    room(s, { wall: '#d9cdb5', floor: '#a49c8e', floorKind: 'cement', r })
    for (let i = 0; i < 16; i++) s.add(ell(BX0 + r() * (BX1 - BX0), BY0 + r() * wallH, 20 + r() * 50, 10 + r() * 30, r() > 0.5 ? '#b9ab90' : '#e9dfc9', 'opacity="0.7"'))
    for (let i = 0; i < 5; i++) { const x = BX0 + r() * (BX1 - BX0); s.add(rect(x, BY0, 30 + r() * 50, 120 + r() * 200, s.lin([['#6e5c43', 0.4], ['#6e5c43', 0]]))) }
    const ty = yAt(0.36)
    for (let x = BX0 + 60; x < BX1 - 60; x += 46) for (let y = ty - 140; y < ty; y += 46) s.add(rect(x, y, 44, 44, r() > 0.15 ? '#f1ede4' : '#d8d1c2'))
    for (let i = 0; i < 4; i++) { const x = BX0 + 80 + r() * (BX1 - BX0 - 200), y = ty - 130 + r() * 100; s.add(pline([[x, y], [x + 12, y + 14], [x + 4, y + 30], [x + 18, y + 44]], '#7c705d', 2)) }
    s.add(rect(BX0 + 40, ty, BX1 - BX0 - 80, 26, '#7e8478'), rect(BX0 + 40, ty + 26, BX1 - BX0 - 80, 8, '#000', 'opacity="0.2"'))
    for (const px of [BX0 + 60, BX0 + 400, BX0 + 740, BX1 - 110]) s.add(rect(px, ty + 26, 50, BY1 - ty - 26, '#a46b52'), rect(px, ty + 26, 50, BY1 - ty - 26, s.pattern(50, 22, rect(0, 10, 50, 2, '#cdbba6') + rect(24, 0, 2, 10, '#cdbba6'))))
    s.add(rrect(BX0 + 150, BY1 - 190, 120, 180, 50, '#c8352c'), rect(BX0 + 185, BY1 - 210, 50, 26, '#8d2a24'))
    for (let k = 0; k < 4; k++) s.add(rrect(BX0 + 480 + k * 60, BY1 - 70, 50, 60, 8, '#b8bcbf'))
    s.add(rrect(BX0 + 260, ty - 30, 200, 30, 6, '#2b2b2b'), circ(BX0 + 310, ty - 30, 16, '#555'), circ(BX0 + 410, ty - 30, 16, '#555'))
    s.add(rect(BX1 - 330, ty - 6, 220, 20, '#b8bcbf'), rect(BX1 - 230, ty - 90, 10, 86, '#9aa0a4'), rect(BX1 - 252, ty - 96, 50, 10, '#9aa0a4'))
    s.add(rect(BX0 + 80, yAt(0.75), 420, 16, '#8a6a4b'))
    for (let k = 0; k < 6; k++) s.add(rrect(BX0 + 100 + k * 62, yAt(0.75) - 70, 46, 70, 8, k % 2 ? '#c9ccce' : '#aeb3b6'))
    s.add(circ(BX1 - 220, yAt(0.82), 70, '#cfc4b0'), circ(BX1 - 220, yAt(0.82), 56, '#3a3632'))
    for (let k = 0; k < 4; k++) s.add(`<ellipse cx="${BX1 - 220}" cy="${yAt(0.82) - 26}" rx="12" ry="28" fill="#8b8f92" transform="rotate(${k * 90 + 20} ${BX1 - 220} ${yAt(0.82)})"/>`)
    s.add(line(VX, 0, VX, BY0 + 120, '#2a2724', 2), circ(VX, BY0 + 132, 16, '#fff2c8'))
    s.glow(circ(VX, BY0 + 132, 70, '#ffe6a8', `opacity="0.35" ${s.blur(18)}`))
    s.add(path(`M${BX0 + 520},${BY0 + 40} q60,40 120,10 t140,30 t120,0`, 'none', 'stroke="#2a2724" stroke-width="2.5"'))
    return s.render()
  }
  room(s, { wall: '#f3eee6', floor: '#cdbfaa', floorKind: 'tiles', cove: true, spots: 4, r })
  sideWindow(s, 'left', 70, 250, 0.38, 0.82, mode)
  const ty = yAt(0.36)
  // backsplash
  s.add(rect(BX0 + 30, yAt(0.62), BX1 - BX0 - 60, yAt(0.36) - yAt(0.62), s.pattern(60, 30, rect(0, 0, 60, 30, '#efe9df') + rect(0, 28, 60, 2, '#d8cfc1') + rect(28, 0, 2, 14, '#d8cfc1') + rect(58, 14, 2, 14, '#d8cfc1') + rect(0, 13, 60, 2, '#d8cfc1'))))
  // lower run
  const lx0 = BX0 + 30, lx1 = BX1 - 210
  s.add(rect(lx0, ty + 22, lx1 - lx0, BY1 - ty - 40, cab), rect(lx0, BY1 - 18, lx1 - lx0, 18, '#2a2724'))
  const doors = 6, dw = (lx1 - lx0) / doors
  for (let k = 0; k < doors; k++) {
    const x = lx0 + k * dw
    s.add(rect(x + 4, ty + 26, dw - 8, BY1 - ty - 48, cab), rect(x + 4, ty + 26, 3, BY1 - ty - 48, '#fff', 'opacity="0.35"'), rect(x + dw - 6, ty + 26, 2, BY1 - ty - 48, '#000', 'opacity="0.12"'))
    if (k % 2 === 0) s.add(rect(x + 4, ty + 26 + (BY1 - ty - 48) * 0.33, dw - 8, 3, '#000', 'opacity="0.12"'))
    s.add(rrect(x + dw / 2 - 26, ty + 44, 52, 6, 3, '#b89a63'))
  }
  s.add(rect(lx0 - 10, ty, lx1 - lx0 + 20, 24, '#2f2d2b'), rect(lx0 - 10, ty, lx1 - lx0 + 20, 4, '#fff', 'opacity="0.18"'))
  for (let i = 0; i < 40; i++) s.add(circ(lx0 + r() * (lx1 - lx0), ty + 6 + r() * 14, 1.5, '#fff', 'opacity="0.25"'))
  // hob + chimney
  const hx = lx0 + dw * 2.5
  s.add(rect(hx - 130, ty - 10, 260, 12, '#151413'))
  for (const k of [-1, 1]) s.add(ell(hx + k * 60, ty - 10, 34, 6, '#3c3a38'))
  s.add(path(`M${hx - 150},${yAt(0.72)} L${hx + 150},${yAt(0.72)} L${hx + 70},${yAt(0.8)} L${hx - 70},${yAt(0.8)} Z`, '#c9ccce'), rect(hx - 60, BY0 + 30, 120, yAt(0.8) - BY0 - 30, '#b3b7ba'))
  // sink
  const kx = lx0 + dw * 4.6
  s.add(rect(kx - 110, ty - 4, 220, 8, '#8b8f92'), path(`M${kx + 50},${ty - 4} q0,-90 -60,-90 l-12,0`, 'none', 'stroke="#9aa0a4" stroke-width="10"'))
  // upper cabinets
  const ux0 = BX0 + 30, ux1 = hx - 170
  for (const [a, b] of [[ux0, ux1], [hx + 170, lx1]] as const) {
    s.add(rect(a, BY0 + 30, b - a, yAt(0.66) - BY0 - 30, cab))
    const m = Math.max(1, Math.round((b - a) / 160))
    for (let k = 0; k < m; k++) { const x = a + ((b - a) * k) / m; s.add(rect(x + 4, BY0 + 34, (b - a) / m - 8, yAt(0.66) - BY0 - 38, cab), rect(x + (b - a) / m - 6, BY0 + 34, 2, yAt(0.66) - BY0 - 38, '#000', 'opacity="0.12"'), rrect(x + (b - a) / m / 2 - 24, yAt(0.66) - 22, 48, 6, 3, '#b89a63')) }
    s.add(rect(a, yAt(0.66), b - a, 6, '#000', 'opacity="0.15"'))
    s.glow(rect(a + 10, yAt(0.66) + 6, b - a - 20, 10, '#ffe2a6', `opacity="0.7" ${s.blur(5)}`))
  }
  // tall unit
  s.add(rect(lx1 + 10, BY0 + 30, BX1 - 30 - lx1 - 10, BY1 - 18 - BY0 - 30, shade(cab, -0.06)), rect(lx1 + 10, BY1 - 18, BX1 - 30 - lx1 - 10, 18, '#2a2724'))
  s.add(rect((lx1 + BX1 - 20) / 2 - 1, BY0 + 34, 2, BY1 - BY0 - 56, '#000', 'opacity="0.15"'), rrect(lx1 + 40, yAt(0.5), 6, 90, 3, '#b89a63'))
  // counter props
  plant(s, lx0 + 60, ty - 2, 0.55)
  for (let k = 0; k < 3; k++) s.add(rrect(lx0 + 140 + k * 46, ty - 60 + k * 6, 38, 60 - k * 6, 8, ['#c8792b', '#e9e3d6', '#7b8b72'][k]))
  pendant(s, VX - 160, BY0 + 150, '#2a2724', mode); pendant(s, VX + 160, BY0 + 150, '#2a2724', mode)
  if (o.island) {
    s.add(rect(420, 930, 760, 34, '#2f2d2b'), rect(440, 964, 720, 236, shade(cab, -0.1)))
    for (let k = 0; k < 4; k++) s.add(rect(440 + k * 180 + 4, 970, 172, 230, shade(cab, -0.06)), rrect(440 + k * 180 + 66, 990, 48, 6, 3, '#b89a63'))
    for (const x of [500, 760, 1020]) s.add(rrect(x, 860, 90, 20, 8, '#7a4e33'), line(x + 15, 880, x + 5, 1000, '#2a2724', 5), line(x + 75, 880, x + 85, 1000, '#2a2724', 5))
  }
  return s.render()
}

export function livingScene(o: { state: 'bare' | 'done'; pal?: Pal; sofa?: string; seed?: number; mode?: Mode }) {
  const r = rng(o.seed ?? 51), mode = o.mode ?? 'day'
  const s = new Svg(1600, 1200)
  const p = o.pal ?? PAL.charcoal
  if (o.state === 'bare') {
    room(s, { wall: '#e7e1d6', floor: '#a9a296', floorKind: 'cement', r })
    for (let i = 0; i < 18; i++) s.add(ell(BX0 + r() * (BX1 - BX0), BY0 + r() * wallH, 24 + r() * 60, 12 + r() * 30, r() > 0.5 ? '#f3efe7' : '#cfc7b8', 'opacity="0.8"'))
    sideWindow(s, 'left', 70, 260, 0.3, 0.82, 'day', 'none')
    for (const x of [VX - 200, VX + 60, VX + 240]) s.add(path(`M${x},0 q-10,${BY0 * 0.5} 6,${BY0 * 0.8}`, 'none', 'stroke="#2a2724" stroke-width="3"'))
    s.add(line(BX0 + 300, BY1, BX0 + 380, yAt(0.62), '#a7824f', 10), line(BX0 + 400, BY1, BX0 + 460, yAt(0.62), '#a7824f', 10))
    for (let k = 0; k < 6; k++) s.add(line(BX0 + 312 + k * 13, BY1 - 40 - k * 46, BX0 + 405 + k * 10, BY1 - 40 - k * 46, '#a7824f', 7))
    for (let k = 0; k < 3; k++) s.add(rrect(1010 + k * 90, 1010 + (k % 2) * 30, 80, 96, 12, ['#e8e2d6', '#d9d2c4', '#f1ece2'][k]), rect(1010 + k * 90, 1010 + (k % 2) * 30, 80, 14, '#8f8a80'))
    s.add(ell(600, 1080, 160, 40, '#cfc7b8', 'opacity="0.8"'))
    return s.render()
  }
  room(s, { wall: '#efe8dc', floor: '#b88a5c', floorKind: 'wood', cove: true, spots: 3, r })
  sideWindow(s, 'left', 60, 250, 0.22, 0.84, mode)
  // fluted panel behind sofa
  const px0 = VX - 330, px1 = VX + 330
  s.add(rect(px0, BY0 + 40, px1 - px0, BY1 - BY0 - 52, p.wood))
  for (let x = px0 + 12; x < px1; x += 22) s.add(rect(x, BY0 + 40, 4, BY1 - BY0 - 52, '#000', 'opacity="0.16"'), rect(x + 5, BY0 + 40, 3, BY1 - BY0 - 52, '#fff', 'opacity="0.1"'))
  s.glow(rect(px0, BY0 + 34, px1 - px0, 10, '#ffd9a0', `opacity="0.8" ${s.blur(6)}`))
  // art frames
  s.add(rect(BX0 + 60, yAt(0.62), 150, 190, '#2a2724'), rect(BX0 + 70, yAt(0.62) + 10, 130, 170, s.lin(['#d8a46a', '#7b8b72'])))
  s.add(rect(BX1 - 200, yAt(0.66), 130, 130, '#2a2724'), rect(BX1 - 190, yAt(0.66) + 10, 110, 110, s.lin(['#efe5d0', '#c8792b'], 1, 1)))
  // sofa
  const sofa = o.sofa ?? '#cbb9a0', sx0 = VX - 360, sx1 = VX + 360, sy = BY1 + 40
  s.add(ell(VX, sy + 6, 400, 20, '#000', 'opacity="0.2"'))
  s.add(rrect(sx0, sy - 250, sx1 - sx0, 180, 30, shade(sofa, -0.1)))
  s.add(rrect(sx0 + 20, sy - 120, sx1 - sx0 - 40, 100, 22, sofa))
  for (let k = 0; k < 3; k++) s.add(rrect(sx0 + 70 + k * ((sx1 - sx0 - 140) / 3), sy - 170, (sx1 - sx0 - 140) / 3 - 10, 70, 18, shade(sofa, 0.06)))
  s.add(rrect(sx0 - 30, sy - 170, 90, 160, 26, shade(sofa, -0.04)), rrect(sx1 - 60, sy - 170, 90, 160, 26, shade(sofa, -0.04)))
  s.add(rrect(sx0 + 90, sy - 230, 110, 90, 20, p.accent, 'transform="rotate(-8 ' + (sx0 + 145) + ' ' + (sy - 185) + ')"'), rrect(sx1 - 200, sy - 230, 110, 90, 20, '#7b8b72', 'transform="rotate(8 ' + (sx1 - 145) + ' ' + (sy - 185) + ')"'))
  s.add(rect(sx0 + 30, sy - 20, 10, 24, '#2a2724'), rect(sx1 - 40, sy - 20, 10, 24, '#2a2724'))
  // rug + coffee table
  s.add(poly([[VX - 420, BY1 + 70], [VX + 420, BY1 + 70], [VX + 620, 1170], [VX - 620, 1170]], '#e9dfcd'), pline([[VX - 400, BY1 + 82], [VX + 400, BY1 + 82], [VX + 590, 1156], [VX - 590, 1156], [VX - 400, BY1 + 82]], '#c8792b', 4))
  s.add(ell(VX, 1040, 230, 50, '#2a2724'), ell(VX, 1030, 230, 50, shade(p.wood, 0.05)), rect(VX - 150, 1040, 14, 70, '#2a2724'), rect(VX + 136, 1040, 14, 70, '#2a2724'))
  s.add(rrect(VX - 90, 1000, 90, 14, 4, '#efe5d0'), circ(VX + 70, 1010, 22, '#7b8b72'))
  // floor lamp + plants
  s.add(line(BX1 - 120, BY1 + 30, BX1 - 120, yAt(0.66), '#2a2724', 5), path(`M${BX1 - 170},${yAt(0.66)} L${BX1 - 70},${yAt(0.66)} L${BX1 - 92},${yAt(0.78)} L${BX1 - 148},${yAt(0.78)} Z`, '#efe1c4'))
  s.glow(ell(BX1 - 120, yAt(0.66) + 20, 120, 80, '#ffd9a0', `opacity="0.4" ${s.blur(20)}`))
  plant(s, BX0 + 120, BY1 + 60, 1.3); plant(s, 1460, 1180, 1.8)
  // TV wall on the right side wall
  const tv = [rightWall(1350, 0.62), rightWall(1520, 0.62), rightWall(1520, 0.3), rightWall(1350, 0.3)]
  s.add(poly([rightWall(1330, 0.95), rightWall(1560, 0.95), rightWall(1560, 0.05), rightWall(1330, 0.05)], shade(p.wall2, 0.1)))
  s.add(poly(tv, '#151515'), poly([tv[0], [tv[0][0] + 40, tv[0][1] + 6], [tv[3][0] + 30, tv[3][1] - 4], tv[3]], '#fff', 'opacity="0.08"'))
  s.add(poly([rightWall(1330, 0.2), rightWall(1560, 0.2), rightWall(1560, 0.1), rightWall(1330, 0.1)], p.wood))
  return s.render()
}

/** Inside a furniture showroom: track lights, display wall, sofas on platforms, billing counter. */
export function showroomInside() {
  const r = rng(91)
  const s = new Svg(1600, 1200)
  room(s, { wall: '#ebe4d8', floor: '#d6cdbf', floorKind: 'tiles', ceiling: '#f6f2ea', r })
  // track lights
  for (const y of [BY0 - 70, BY0 - 20]) s.add(line(BX0 - 40, y, BX1 + 40, y, '#2a2724', 6))
  for (let k = 0; k < 6; k++) {
    const x = BX0 + 60 + k * ((BX1 - BX0 - 120) / 5)
    s.add(rrect(x - 12, BY0 - 30, 24, 40, 6, '#2a2724'))
    s.add(poly([[x - 10, BY0 + 10], [x + 10, BY0 + 10], [x + 90, BY1 - 40], [x - 90, BY1 - 40]], '#fff4d8', 'opacity="0.09"'))
  }
  // display wall: panels with shelves and decor
  s.add(rect(BX0 + 40, BY0 + 60, BX1 - BX0 - 80, yAt(0.3) - BY0 - 60, '#8e5934'))
  for (let x = BX0 + 56; x < BX1 - 50; x += 26) s.add(rect(x, BY0 + 60, 3, yAt(0.3) - BY0 - 60, '#000', 'opacity="0.15"'))
  for (const f of [0.55, 0.78]) {
    s.add(rect(BX0 + 120, yAt(f), BX1 - BX0 - 240, 12, '#efe5d0'))
    for (let k = 0; k < 7; k++) { const x = BX0 + 150 + k * 100 + r() * 20, h = 30 + r() * 50; s.add(rrect(x, yAt(f) - h, 34 + r() * 20, h, 8, ['#c8792b', '#efe5d0', '#7b8b72', '#2f4058'][k % 4])) }
  }
  // sofas on platforms
  for (const [cx, col] of [[560, '#b9a48a'], [1040, '#7b8b72']] as const) {
    s.add(rect(cx - 230, BY1 + 30, 460, 26, '#f6f2ea'), rect(cx - 230, BY1 + 56, 460, 10, '#000', 'opacity="0.15"'))
    s.add(rrect(cx - 200, BY1 - 150, 400, 130, 26, shade(col, -0.1)), rrect(cx - 185, BY1 - 60, 370, 80, 20, col))
    s.add(rrect(cx - 225, BY1 - 100, 60, 120, 20, shade(col, -0.05)), rrect(cx + 165, BY1 - 100, 60, 120, 20, shade(col, -0.05)))
    s.add(rrect(cx - 40, BY1 - 130, 80, 60, 16, '#efe5d0'))
  }
  // side display on the left wall
  const sh = [leftWall(80, 0.75), leftWall(260, 0.75), leftWall(260, 0.12), leftWall(80, 0.12)]
  s.add(poly(sh, '#d9cdb9'))
  for (const f of [0.3, 0.5]) s.add(poly([leftWall(80, f), leftWall(260, f), leftWall(260, f - 0.02), leftWall(80, f - 0.02)], '#8e5934'))
  // billing counter (front right)
  s.add(rect(1180, 960, 380, 40, '#2a2724'), rect(1200, 1000, 340, 200, '#c8792b'), rect(1200, 1000, 340, 6, '#fff', 'opacity="0.2"'))
  s.add(rrect(1260, 900, 110, 64, 6, '#1d1d1d'), rect(1300, 964, 30, 10, '#1d1d1d'))
  potPlant(s, 120, 1190, 1.7, '#d9d2c4')
  return s.render()
}

export function bedroomScene(o: { pal?: Pal; seed?: number; bed?: string; wardrobe?: string; mode?: Mode }) {
  const r = rng(o.seed ?? 61), mode = o.mode ?? 'day'
  const s = new Svg(1600, 1200)
  const p = o.pal ?? PAL.sage
  room(s, { wall: '#ece6db', floor: '#c19a70', floorKind: 'wood', cove: true, spots: 2, r })
  // wardrobe (right part of the back wall)
  const wx0 = BX1 - 360, wx1 = BX1 - 20, wy0 = BY0 + 26
  const wcol = o.wardrobe ?? '#d9cdb9'
  s.add(rect(wx0, wy0, wx1 - wx0, BY1 - wy0, wcol))
  for (let k = 0; k < 3; k++) {
    const x = wx0 + ((wx1 - wx0) * k) / 3
    if (k === 1) s.add(rect(x + 6, wy0 + 6, (wx1 - wx0) / 3 - 12, BY1 - wy0 - 24, s.lin(['#dfe6e8', '#b9c3c6', '#e8eeef'], 1, 1)), poly([[x + 30, wy0 + 6], [x + 70, wy0 + 6], [x + 20, BY1 - 18], [x + 6, BY1 - 18]], '#fff', 'opacity="0.25"'))
    else s.add(rect(x + 6, wy0 + 6, (wx1 - wx0) / 3 - 12, BY1 - wy0 - 24, shade(wcol, 0.04)), rect(x + 6, wy0 + 6 + (BY1 - wy0) * 0.62, (wx1 - wx0) / 3 - 12, 3, '#000', 'opacity="0.12"'))
    s.add(rect(x + (wx1 - wx0) / 3 - 4, wy0, 4, BY1 - wy0, '#000', 'opacity="0.18"'))
  }
  s.add(rect(wx0, wy0, wx1 - wx0, 8, p.wood))
  // headboard + bed
  const bx0 = BX0 + 90, bx1 = wx0 - 90, hb = yAt(0.5)
  s.add(rrect(bx0, hb, bx1 - bx0, BY1 - hb, 16, o.bed ?? p.wall2))
  for (let x = bx0 + 40; x < bx1 - 20; x += 60) for (let y = hb + 34; y < BY1 - 60; y += 54) s.add(circ(x, y, 3, '#000', 'opacity="0.2"'))
  s.add(rect(bx0 - 120, hb - 40, 100, 6, '#000', 'opacity="0"'))
  const mx0 = bx0 + 20, mx1 = bx1 - 20
  s.add(poly([[mx0, BY1 - 70], [mx1, BY1 - 70], [mx1 + 190, 1060], [mx0 - 190, 1060]], '#f6f1e8'))
  s.add(poly([[mx0 - 60, BY1 + 40], [mx1 + 60, BY1 + 40], [mx1 + 200, 1070], [mx0 - 200, 1070]], o.bed ? shade(o.bed, 0.25) : shade(p.wall2, 0.35)))
  s.add(rect(mx0 - 200, 1070, mx1 - mx0 + 400, 70, o.bed ? shade(o.bed, 0.15) : shade(p.wall2, 0.25)), rect(mx0 - 200, 1140, mx1 - mx0 + 400, 30, '#2a2724'))
  s.add(pline([[mx0 - 60, BY1 + 40], [mx1 + 60, BY1 + 40]], '#fff', 3, 'opacity="0.5"'))
  for (const [x, c] of [[mx0 + 40, '#fffaf2'], [mx1 - 200, '#fffaf2'], [mx0 + 150, p.accent]] as const) s.add(rrect(x, BY1 - 110, 160, 70, 22, c))
  // side tables + lamps
  for (const x of [bx0 - 110, bx1 + 10]) {
    s.add(rect(x, BY1 - 130, 100, 130, p.wood), rect(x, BY1 - 70, 100, 3, '#000', 'opacity="0.2"'))
    s.add(rect(x + 44, BY1 - 190, 12, 60, '#2a2724'), path(`M${x + 14},${BY1 - 190} L${x + 86},${BY1 - 190} L${x + 72},${BY1 - 250} L${x + 28},${BY1 - 250} Z`, '#f1e3c6'))
    s.glow(ell(x + 50, BY1 - 220, 80, 70, '#ffd9a0', `opacity="0.45" ${s.blur(16)}`))
  }
  s.add(rect(bx0 + 120, yAt(0.84), bx1 - bx0 - 240, 120, '#2a2724'), rect(bx0 + 130, yAt(0.84) + 10, bx1 - bx0 - 260, 100, s.lin(['#e3c99d', '#9db1a3'], 1, 0)))
  sideWindow(s, 'left', 60, 230, 0.25, 0.84, mode, '#d8c8ad')
  plant(s, 1480, 1190, 1.6)
  return s.render()
}

export function bathroomScene(o: { state: 'old' | 'new'; pal?: Pal; tile?: string; seed?: number }) {
  const r = rng(o.seed ?? 71)
  const s = new Svg(1600, 1200)
  if (o.state === 'old') {
    room(s, { wall: '#e4dccb', floor: '#9e9a90', floorKind: 'tiles', r })
    const ty = yAt(0.66)
    for (let x = BX0; x < BX1; x += 40) for (let y = ty; y < BY1 - 12; y += 40) s.add(rect(x + 1, y + 1, 38, 38, (y - ty) / 40 === 5 ? '#7fa3b8' : '#f1ece1'), r() < 0.08 ? pline([[x + 4, y + 6], [x + 20, y + 20], [x + 14, y + 34]], '#6d6457', 2) : '')
    for (let i = 0; i < 10; i++) s.add(ell(BX0 + r() * (BX1 - BX0), ty - r() * 200, 20 + r() * 40, 30 + r() * 60, '#8a7a5c', 'opacity="0.22"'))
    for (let i = 0; i < 4; i++) { const x = BX0 + 100 + r() * (BX1 - BX0 - 200); s.add(rect(x, ty, 26, 180, s.lin([['#8f5a30', 0.45], ['#8f5a30', 0]]))) }
    s.add(rrect(BX0 + 170, BY0 + 40, 120, 170, 40, '#f4f2ec'), rect(BX0 + 222, BY0 + 210, 10, 120, '#a3a7aa'), rect(BX0 + 190, BY0 + 330, 200, 10, '#a3a7aa'))
    s.add(rect(VX - 70, yAt(0.62), 140, 100, '#c7cfd2'), rect(VX - 76, yAt(0.62) - 6, 152, 6, '#8a7a5c'))
    s.add(path(`M${VX - 110},${yAt(0.42)} q110,60 220,0 l-20,30 q-90,40 -180,0 Z`, '#f2efe7'), rect(VX - 24, yAt(0.36), 48, BY1 - yAt(0.36), '#eeeae1'))
    s.add(rect(BX1 - 200, yAt(0.48), 14, 200, '#a3a7aa'), rect(BX1 - 220, yAt(0.48), 54, 14, '#a3a7aa'))
    s.add(path(`M1130,1040 L1330,1040 L1300,1180 L1160,1180 Z`, '#3a78b5'), ell(1230, 1040, 100, 20, '#2f659b'), rrect(1060, 1110, 70, 60, 12, '#e0a429'))
    for (let i = 0; i < 6; i++) s.add(ell(200 + r() * 1200, 960 + r() * 200, 30 + r() * 60, 8 + r() * 12, '#6a6457', 'opacity="0.18"'))
    return s.render()
  }
  const tile = o.tile ?? '#e9e4dc'
  room(s, { wall: tile, floor: shade(tile, -0.35), floorKind: 'tiles', spots: 3, r })
  for (let x = BX0; x <= BX1; x += (BX1 - BX0) / 4) s.add(rect(x - 1, BY0, 2, wallH, '#000', 'opacity="0.08"'))
  for (let y = BY0; y <= BY1; y += wallH / 3) s.add(rect(BX0, y - 1, BX1 - BX0, 2, '#000', 'opacity="0.08"'))
  for (let i = 0; i < 9; i++) { const x = BX0 + r() * (BX1 - BX0), y = BY0 + r() * wallH; s.add(path(`M${n(x)},${n(y)} q${n(40 + r() * 60)},${n(20 + r() * 40)} ${n(90 + r() * 80)},${n(-10 + r() * 60)}`, 'none', 'stroke="#b9b1a4" stroke-width="2" opacity="0.5"')) }
  // vanity + mirror
  const vx0 = BX0 + 80, vx1 = VX + 60
  s.add(rrect(vx0 + 60, yAt(0.86), vx1 - vx0 - 120, yAt(0.5) - yAt(0.86), 30, s.lin(['#dfe7ea', '#bccacf'])))
  s.glow(rrect(vx0 + 60, yAt(0.86), vx1 - vx0 - 120, yAt(0.5) - yAt(0.86), 30, 'none', `stroke="#ffe7b8" stroke-width="10" opacity="0.7" ${s.blur(6)}`))
  s.add(rect(vx0, yAt(0.4), vx1 - vx0, 20, '#2f2d2b'), rect(vx0 + 10, yAt(0.4) + 20, vx1 - vx0 - 20, 150, '#9b6b43'))
  for (let k = 1; k < 3; k++) s.add(rect(vx0 + 10 + ((vx1 - vx0 - 20) * k) / 3, yAt(0.4) + 24, 2, 140, '#000', 'opacity="0.2"'))
  s.add(ell((vx0 + vx1) / 2, yAt(0.4) - 8, 120, 26, '#fbfaf7'), rect((vx0 + vx1) / 2 - 6, yAt(0.4) - 80, 12, 72, '#c9a463'), rect((vx0 + vx1) / 2 - 6, yAt(0.4) - 80, 60, 10, '#c9a463'))
  // shower + glass
  const gx0 = VX + 180, gx1 = BX1 - 40
  s.add(rect(gx0 + 100, BY0 + 60, 10, 160, '#c9a463'), rect(gx0 + 40, BY0 + 220, 130, 14, '#c9a463'))
  for (let k = 0; k < 8; k++) s.add(line(gx0 + 50 + k * 15, BY0 + 240, gx0 + 40 + k * 17, BY0 + 360, '#cfe0e6', 3, 'opacity="0.6"'))
  s.add(rect(gx0 - 40, BY0 + 30, 12, BY1 - BY0 - 30, '#c9a463'), rect(gx0 - 28, BY0 + 30, gx1 - gx0 + 28, BY1 - BY0 - 30, '#dceef3', 'opacity="0.22"'), poly([[gx0 + 20, BY0 + 30], [gx0 + 90, BY0 + 30], [gx0 + 10, BY1], [gx0 - 28, BY1]], '#fff', 'opacity="0.18"'))
  s.add(rect(BX0 + 30, yAt(0.62), 10, 60, '#c9a463'), rect(BX0 + 30, yAt(0.62), 70, 8, '#c9a463'), rect(BX0 + 40, yAt(0.62) + 8, 50, 110, '#f1e8d8'))
  plant(s, 240, 1180, 1.5)
  s.add(rrect(560, 1060, 300, 90, 30, '#d9cdb9', 'opacity="0.9"'))
  return s.render()
}

export function stairsScene(o: { pal?: Pal; seed?: number; mode?: Mode }) {
  const p = o.pal ?? PAL.charcoal
  const s = new Svg(1600, 1200)
  s.add(rect(0, 0, 1600, 1200, s.lin(['#efe9df', '#e2dace'])))
  s.add(rect(0, 1000, 1600, 200, '#cfc3b0'))
  for (let x = 0; x < 1600; x += 140) s.add(rect(x, 1000, 2, 200, '#000', 'opacity="0.06"'))
  const steps = 12, sx = 260, sy = 1000, tw = 88, rh = 64
  const pts: Pt[] = [[sx - 40, sy]]
  for (let k = 0; k < steps; k++) { pts.push([sx + k * tw, sy - k * rh - rh]); pts.push([sx + (k + 1) * tw, sy - k * rh - rh]) }
  pts.push([sx + steps * tw, sy - steps * rh + 40]); pts.push([sx + steps * tw + 200, sy - steps * rh + 40]); pts.push([sx + steps * tw + 200, sy - steps * rh + 80]); pts.push([sx + 40, sy + 0])
  s.add(poly(pts, '#d7cbb8'))
  for (let k = 0; k < steps; k++) s.add(rect(sx + k * tw - 4, sy - (k + 1) * rh - 10, tw + 8, 14, p.wood), rect(sx + k * tw - 4, sy - (k + 1) * rh + 4, tw + 8, 5, '#000', 'opacity="0.12"'))
  s.add(poly([[sx - 40, sy + 40], [sx + steps * tw, sy - steps * rh + 80], [sx + steps * tw, sy - steps * rh + 120], [sx - 40, sy + 80]], '#bfb19b'))
  // glass panels + handrail
  const hr = 260
  for (let k = 0; k < 4; k++) {
    const a = k * 3, b = a + 3
    const q: Pt[] = [[sx + a * tw + 10, sy - a * rh - rh - 10], [sx + b * tw, sy - b * rh - rh + 0], [sx + b * tw, sy - b * rh - rh - hr], [sx + a * tw + 10, sy - a * rh - rh - hr - 10]]
    s.add(poly(q, '#d3e6ec', 'opacity="0.42"'), poly([q[0], [q[0][0] + 40, q[0][1] - 4], [q[3][0] + 70, q[3][1] - 4], q[3]], '#fff', 'opacity="0.3"'))
    s.add(rect(q[0][0] - 3, q[3][1] + 20, 8, 40, '#9aa0a4'), rect(q[0][0] - 3, q[0][1] - 60, 8, 40, '#9aa0a4'))
  }
  s.add(line(sx + 10, sy - rh - hr - 30, sx + steps * tw, sy - steps * rh - rh - hr - 20, '#5a5f63', 12), line(sx + steps * tw, sy - steps * rh - rh - hr - 20, sx + steps * tw + 200, sy - steps * rh - rh - hr - 20, '#5a5f63', 12))
  s.add(rect(1180, 120, 300, 380, '#2a2724'), rect(1192, 132, 276, 356, s.lin(['#cfe0e6', '#f3efe6'])), rect(1328, 132, 6, 356, '#2a2724'))
  for (let k = 0; k < 3; k++) { const x = 380 + k * 260, y = 420 - k * 150; s.add(rect(x, y, 40, 14, '#2a2724')); s.glow(ell(x + 20, y + 60, 80, 70, '#ffd9a0', `opacity="0.45" ${s.blur(18)}`)) }
  potPlant(s, 140, 1050, 1.6, '#d9d2c4')
  return s.render()
}

export function grillScene(o: { pal?: Pal; seed?: number }) {
  const p = o.pal ?? PAL.terracotta, r = rng(o.seed ?? 81)
  const s = new Svg(1600, 1200)
  s.add(rect(0, 0, 1600, 1200, p.wall))
  for (let i = 0; i < 60; i++) s.add(ell(r() * 1600, r() * 1200, 10 + r() * 40, 4 + r() * 10, '#000', 'opacity="0.025"'))
  const x0 = 380, y0 = 230, w = 840, h = 660
  s.add(rect(x0 - 70, y0 - 90, w + 140, 34, p.trim), rect(x0 - 70, y0 - 56, w + 140, 12, '#000', 'opacity="0.1"'))
  s.add(rect(x0 - 16, y0 - 16, w + 32, h + 32, p.wall2))
  win(s, x0, y0, w, h, p, 'day', 2)
  const g = '#1f1d1b'
  s.add(rect(x0, y0, w, 12, g), rect(x0, y0 + h - 12, w, 12, g), rect(x0, y0, 12, h, g), rect(x0 + w - 12, y0, 12, h, g))
  for (let x = x0 + 70; x < x0 + w - 20; x += 70) s.add(rect(x - 4, y0, 8, h, g))
  for (const y of [y0 + h * 0.33, y0 + h * 0.66]) s.add(rect(x0, y - 4, w, 8, g))
  for (let x = x0 + 35; x < x0 + w; x += 70) for (const y of [y0 + h * 0.165, y0 + h * 0.5, y0 + h * 0.835]) s.add(circ(x, y, 22, 'none', `stroke="${g}" stroke-width="7"`), circ(x, y, 6, p.accent))
  s.add(rect(x0 - 60, y0 + h + 16, w + 120, 30, p.trim))
  potPlant(s, x0 + 150, y0 + h + 16, 0.8); potPlant(s, x0 + w - 150, y0 + h + 16, 0.8)
  return s.render()
}

// ---------------------------------------------------------------- people (illustrated, faceless)
export type Person = { skin: string; hair: 'short' | 'side' | 'long' | 'bun' | 'cap'; hairColor?: string; shirt: string; jacket?: string; vest?: boolean; hat?: boolean; glasses?: boolean; beard?: boolean; bg: [string, string] }

export function portrait(o: Person) {
  const s = new Svg(1200, 1500)
  const hc = o.hairColor ?? '#1e1a17'
  s.add(rect(0, 0, 1200, 1500, s.lin(o.bg, 1, 1)))
  s.add(circ(600, 700, 480, '#fff', 'opacity="0.16"'), circ(1010, 230, 150, '#fff', 'opacity="0.08"'))
  if (o.hair === 'long') s.add(path('M418,570 C400,380 480,292 600,292 C730,292 806,380 786,570 C800,760 812,900 772,990 L428,990 C388,900 400,760 418,570 Z', hc))
  s.add(path('M526,720 L674,720 L690,960 L510,960 Z', shade(o.skin, -0.14)))
  s.add(path('M70,1500 C80,1150 285,985 482,952 L718,952 C915,985 1120,1150 1130,1500 Z', o.shirt))
  s.add(path('M510,952 L600,1066 L690,952 L722,968 L642,1118 L600,1076 L558,1118 L478,968 Z', shade(o.shirt, 0.22)))
  if (o.jacket) {
    s.add(path('M70,1500 C80,1150 285,985 470,956 L568,1160 L548,1500 Z', o.jacket), path('M1130,1500 C1120,1150 915,985 730,956 L632,1160 L652,1500 Z', o.jacket))
    s.add(path('M470,956 L522,1004 L568,1160 L512,1086 Z', shade(o.jacket, 0.14)), path('M730,956 L678,1004 L632,1160 L688,1086 Z', shade(o.jacket, 0.14)))
  }
  if (o.vest) {
    s.add(path('M200,1500 C215,1240 330,1060 480,1000 L566,1170 L560,1500 Z', '#f08a24'), path('M1000,1500 C985,1240 870,1060 720,1000 L634,1170 L640,1500 Z', '#f08a24'))
    for (const y of [1300, 1390]) s.add(rect(196, y, 364, 26, '#e8eaec', 'opacity="0.9"'), rect(640, y, 364, 26, '#e8eaec', 'opacity="0.9"'))
  }
  s.add(ell(437, 600, 26, 46, shade(o.skin, -0.06)), ell(763, 600, 26, 46, shade(o.skin, -0.06)))
  s.add(ell(600, 575, 166, 205, o.skin))
  s.add(path('M526,742 Q600,790 674,742 L676,778 Q600,826 524,778 Z', '#000', 'opacity="0.12"'))
  if (o.beard) s.add(path('M437,595 C446,752 520,792 600,794 C680,792 754,752 763,595 C742,694 690,734 600,734 C510,734 458,694 437,595 Z', hc, 'opacity="0.85"'))
  const hairTop: Record<string, string> = {
    short: 'M432,568 C418,408 490,350 600,350 C716,350 790,408 772,570 C760,498 722,454 600,452 C496,452 446,498 432,568 Z',
    side: 'M432,578 C410,398 500,346 610,348 C730,350 800,418 770,578 C760,478 700,436 560,458 C500,470 452,518 432,578 Z',
    long: 'M428,598 C410,398 500,346 600,346 C710,346 795,408 774,598 C760,478 700,428 610,436 C540,478 470,518 428,598 Z',
    bun: 'M432,578 C418,408 490,354 600,354 C716,354 790,408 772,578 C760,498 722,458 600,456 C496,456 446,498 432,578 Z',
    cap: '',
  }
  if (hairTop[o.hair]) s.add(path(hairTop[o.hair], hc))
  if (o.hair === 'bun') s.add(circ(600, 330, 70, hc))
  if (o.glasses) s.add(`<g fill="none" stroke="#2a2724" stroke-width="9">${rrect(478, 545, 100, 70, 22, 'none')}${rrect(622, 545, 100, 70, 22, 'none')}${line(578, 571, 622, 571, '#2a2724', 9)}</g>`, rrect(478, 545, 100, 70, 22, '#fff', 'opacity="0.12"'), rrect(622, 545, 100, 70, 22, '#fff', 'opacity="0.12"'))
  if (o.hat) {
    s.add(path('M410,518 C410,338 500,278 600,278 C700,278 790,338 790,518 Z', '#f2c230'), rrect(380, 498, 440, 40, 18, '#e3b020'), path('M560,288 L640,288 L630,498 L570,498 Z', '#f6d35a', 'opacity="0.7"'))
  }
  return s.render()
}

// ---------------------------------------------------------------- guide covers + composites
export function guideCover(kind: 'cost' | 'lda' | 'mistakes' | 'reno-vs-new') {
  const s = new Svg(1600, 900)
  const grid = (c: string, op: number) => { for (let x = 0; x < 1600; x += 40) s.add(rect(x, 0, 1, 900, c, `opacity="${op}"`)); for (let y = 0; y < 900; y += 40) s.add(rect(0, y, 1600, 1, c, `opacity="${op}"`)) }
  if (kind === 'cost') {
    s.add(rect(0, 0, 1600, 900, s.lin(['#d48a3e', '#9c5817'], 1, 1))); grid('#fff', 0.08)
    s.add(`<g fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round" opacity="0.92">${pline([[170, 470], [470, 230], [770, 470]], '#fff', 14)}${pline([[230, 420], [230, 720], [710, 720], [710, 420]], '#fff', 14)}${pline([[410, 720], [410, 560], [530, 560], [530, 720]], '#fff', 10)}</g>`)
    s.add(rrect(930, 170, 430, 600, 40, '#1c1a17'), rrect(975, 215, 340, 130, 18, '#cfd8c4'))
    s.add(rrect(1015, 265, 200, 18, 9, '#1c1a17', 'opacity="0.55"'), rrect(1015, 300, 120, 14, 7, '#1c1a17', 'opacity="0.35"'))
    for (let row = 0; row < 4; row++) for (let col = 0; col < 3; col++) s.add(rrect(975 + col * 118, 380 + row * 92, 100, 72, 16, row === 3 && col === 2 ? '#c8792b' : '#3a3632'))
    for (let k = 0; k < 5; k++) s.add(ell(820, 760 - k * 26, 90, 26, k % 2 ? '#e3b04a' : '#f0c65e'), ell(820, 752 - k * 26, 90, 22, '#f6d47a'))
  } else if (kind === 'lda') {
    s.add(rect(0, 0, 1600, 900, s.lin(['#24405f', '#152539'], 1, 1))); grid('#9ec3e6', 0.12)
    s.add(`<g transform="rotate(-6 760 460)">${rect(380, 140, 760, 620, '#f4efe2')}${rect(380, 140, 760, 620, 'none', 'stroke="#d6cdb8" stroke-width="4"')}</g>`)
    s.add(`<g transform="rotate(-6 760 460)" fill="none" stroke="#24405f" stroke-width="10">${rect(450, 210, 620, 470, 'none')}${line(450, 450, 760, 450, '#24405f', 8)}${line(760, 210, 760, 680, '#24405f', 8)}${line(760, 360, 1070, 360, '#24405f', 8)}${path('M560,450 a80,80 0 0 1 80,-80', 'none', 'stroke="#24405f" stroke-width="5"')}${path('M760,560 a70,70 0 0 0 70,70', 'none', 'stroke="#24405f" stroke-width="5"')}</g>`)
    s.add(circ(1150, 650, 150, 'none', 'stroke="#c8792b" stroke-width="16"'), circ(1150, 650, 118, 'none', 'stroke="#c8792b" stroke-width="5" stroke-dasharray="14 10"'), pline([[1080, 650], [1135, 705], [1230, 590]], '#c8792b', 22))
    s.add(`<g transform="rotate(38 300 700)">${rrect(160, 690, 330, 34, 14, '#c8792b')}${path('M490,690 L540,707 L490,724 Z', '#efe5d0')}</g>`)
  } else if (kind === 'mistakes') {
    s.add(rect(0, 0, 1600, 900, s.lin(['#f5efe4', '#e8dcc6'])))
    s.add(rrect(260, 110, 560, 700, 30, '#8e5934'), rrect(300, 170, 480, 610, 12, '#fffdf8'), rrect(440, 120, 200, 80, 18, '#3a3632'))
    for (let k = 0; k < 5; k++) {
      const y = 260 + k * 100
      s.add(rrect(340, y - 30, 60, 60, 10, 'none', 'stroke="#3a3632" stroke-width="6"'), rrect(430, y - 10, 300 - (k % 2) * 80, 20, 10, '#d9cfbd'))
      if (k % 2 === 0) s.add(pline([[352, y - 18], [388, y + 18]], '#c0392b', 10), pline([[388, y - 18], [352, y + 18]], '#c0392b', 10))
      else s.add(pline([[350, y], [366, y + 18], [392, y - 20]], '#3f8f5f', 10))
    }
    s.add(path('M1180,170 L1430,640 L930,640 Z', '#f0b429', 'stroke="#1c1a17" stroke-width="18" stroke-linejoin="round"'), rrect(1165, 320, 30, 190, 15, '#1c1a17'), circ(1180, 570, 22, '#1c1a17'))
    s.add(`<g fill="none" stroke="#c8792b" stroke-width="12" stroke-linejoin="round">${pline([[960, 790], [1120, 690], [1280, 790]], '#c8792b', 12)}${pline([[1000, 770], [1000, 860], [1240, 860], [1240, 770]], '#c8792b', 12)}</g>`)
  } else {
    s.add(rect(0, 0, 1600, 900, '#efe6d6'))
    s.add(poly([[0, 0], [900, 0], [700, 900], [0, 900]], '#cdbd9e'))
    const house = (x: number, c: string, wall: string, old: boolean) => {
      s.add(rect(x, 330, 420, 380, wall), rect(x - 20, 300, 460, 40, c))
      for (const wx of [x + 50, x + 250]) s.add(rect(wx, 400, 120, 120, old ? '#4a4a44' : '#9fc0cc'), rect(wx + 58, 400, 4, 120, old ? '#6b4a32' : '#2a2724'))
      s.add(rect(x + 160, 560, 100, 150, old ? '#5f7f7a' : '#8e5934'))
      if (old) for (let k = 0; k < 4; k++) s.add(rect(x + 40 + k * 100, 340, 30, 160, s.lin([['#5e4f39', 0.5], ['#5e4f39', 0]])))
    }
    house(150, '#b9a684', '#d6c39e', true); house(1030, '#2a2724', '#fbf6ee', false)
    s.add(rect(0, 710, 1600, 190, '#b5a98f'))
    s.add(circ(800, 450, 120, '#fffdf8'), circ(800, 450, 120, 'none', 'stroke="#c8792b" stroke-width="10"'))
    s.add(pline([[740, 420], [860, 420]], '#1c1a17', 12), pline([[830, 390], [860, 420], [830, 450]], '#1c1a17', 12), pline([[860, 490], [740, 490]], '#1c1a17', 12), pline([[770, 460], [740, 490], [770, 520]], '#1c1a17', 12))
  }
  return s.render()
}

/** Wide dusk street: finished homes on the right, a site with a crane behind. Used as the home page hero. */
export function heroScene() {
  const w = 1920, h = 1080, r = rng(5)
  const s = new Svg(w, h)
  const base = 860
  sky(s, 'dusk', base - 30, r); skyline(s, 'dusk', base - 20, r)
  crane(s, 520, base - 40, 0.95)
  tree(s, 260, base + 30, 1.3, r)
  houseDone(s, { cx: 1000, base, W: 560, floors: 2, fh: 175, pal: PAL.charcoal, mode: 'dusk', r })
  houseDone(s, { cx: 1560, base, W: 660, floors: 3, fh: 165, pal: PAL.terracotta, mode: 'dusk', r })
  boundary(s, { x1: 640, x2: w, top: base - 30, base: base + 54, gx: 1080, gw: 200, pal: PAL.charcoal, mode: 'dusk', kind: 'new', r })
  s.add(rect(1290, base - 40, 30, 110, PAL.terracotta.wall2))
  tree(s, 1280, base + 40, 1.1, r)
  street(s, base + 54)
  streetLight(s, 760, base + 54, 'dusk'); streetLight(s, 1340, base + 54, 'dusk')
  return s.render(DUSK_OVERLAY(s))
}

function crane(s: Svg, x: number, base: number, k: number) {
  const c = '#d39a3c', top = base - 620 * k
  s.add(rect(x - 14 * k, top, 28 * k, base - top, 'none', `stroke="${c}" stroke-width="${4 * k}"`))
  for (let y = top; y < base; y += 40 * k) s.add(line(x - 14 * k, y, x + 14 * k, y + 40 * k, c, 3 * k))
  s.add(rect(x - 240 * k, top - 30 * k, 720 * k, 26 * k, 'none', `stroke="${c}" stroke-width="${4 * k}"`))
  for (let xx = x - 240 * k; xx < x + 480 * k; xx += 36 * k) s.add(line(xx, top - 30 * k, xx + 36 * k, top - 4 * k, c, 3 * k))
  s.add(path(`M${x - 14 * k},${top - 30 * k} L${x},${top - 110 * k} L${x + 14 * k},${top - 30 * k} Z`, c))
  s.add(line(x, top - 110 * k, x - 220 * k, top - 30 * k, c, 3 * k), line(x, top - 110 * k, x + 440 * k, top - 30 * k, c, 3 * k))
  s.add(rect(x - 230 * k, top - 4 * k, 70 * k, 60 * k, '#5b5752'))
  s.add(line(x + 380 * k, top - 4 * k, x + 380 * k, top + 260 * k, '#3a3835', 2 * k), rect(x + 368 * k, top + 260 * k, 24 * k, 30 * k, c))
}

/** House construction service image: a G+2 frame with a crane behind it. */
export function constructionScene(o: Ext = {}) {
  const w = o.w ?? 1600, h = o.h ?? 1200, r = rng(o.seed ?? 3)
  const s = new Svg(w, h)
  const base = h * 0.78
  sky(s, 'day', base - 30, r); skyline(s, 'day', base - 20, r)
  crane(s, w * 0.2, base - 20, 1.1)
  soil(s, base - 6, r)
  houseFrame(s, { cx: w * 0.58, base, W: 820, floors: 3, fh: 200, pal: PAL.grey, mode: 'day', r })
  street(s, base + 82)
  return s.render()
}

/** Renovation service image: the same house, left half before and right half after. */
export function renovationSplit() {
  const before = oldHouseScene({ state: 'old', seed: 7 }), after = oldHouseScene({ state: 'new', seed: 7 })
  const inner = (svg: string) => svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')
  // Prefix ids so the two drawings' gradients and filters do not clash.
  const a = inner(before).replace(/(id="|url\(#)([lrbpc]\d+)/g, '$1a$2'), b = inner(after).replace(/(id="|url\(#)([lrbpc]\d+)/g, '$1b$2')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1200" viewBox="0 0 1600 1200"><defs><clipPath id="L"><rect x="0" y="0" width="800" height="1200"/></clipPath><clipPath id="R"><rect x="800" y="0" width="800" height="1200"/></clipPath></defs><g clip-path="url(#L)">${a}</g><g clip-path="url(#R)">${b}</g><rect x="797" y="0" width="6" height="1200" fill="#fff"/><circle cx="800" cy="600" r="44" fill="#fff"/><path d="M786,584 L770,600 L786,616 M814,584 L830,600 L814,616" fill="none" stroke="#1c1a17" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
}
