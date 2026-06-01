import {
  clampChroma,
  converter,
  differenceEuclidean,
  formatCss,
  inGamut,
  oklch as toOklch,
  parse,
  type Oklch,
} from 'culori'

export interface OklchColor {
  l: number
  c: number
  h: number
  alpha: number
}

export const DEFAULT_COLOR: OklchColor = {
  l: 0.627,
  c: 0.257,
  h: 29.23,
  alpha: 1,
}

export const SLIDER_CHROMA_MAX = 0.5

const toRgb = converter('rgb')
const oklchDistance = differenceEuclidean('oklch')

export function toOklchObject(color: OklchColor): Oklch {
  return { mode: 'oklch', ...color }
}

export function fromOklchObject(color: Oklch): OklchColor {
  return {
    l: color.l ?? DEFAULT_COLOR.l,
    c: color.c ?? 0,
    h: color.h ?? 0,
    alpha: color.alpha ?? 1,
  }
}

export function formatOklchString(color: OklchColor): string {
  const alpha = color.alpha
  const base = `oklch(${(color.l * 100).toFixed(2)}% ${color.c.toFixed(4)} ${color.h.toFixed(2)})`
  if (alpha < 1) {
    return `${base.slice(0, -1)} / ${alpha.toFixed(3)})`
  }
  return base
}

export function formatRgbString(color: OklchColor): string {
  const rgb = toRgb(toOklchObject(color))
  if (!rgb) return 'rgb(0 0 0)'

  const r = Math.round((rgb.r ?? 0) * 255)
  const g = Math.round((rgb.g ?? 0) * 255)
  const b = Math.round((rgb.b ?? 0) * 255)
  const alpha = rgb.alpha ?? 1

  if (alpha < 1) {
    return `rgb(${r} ${g} ${b} / ${alpha.toFixed(3)})`
  }
  return `rgb(${r} ${g} ${b})`
}

export function cssBackground(color: OklchColor): string {
  return formatCss(toOklchObject(color)) ?? formatOklchString(color)
}

export interface GamutInfo {
  inGamut: boolean
  clamped: OklchColor
  delta: number
}

export function getGamutInfo(color: OklchColor): GamutInfo {
  const source = toOklchObject(color)
  const clampedColor = clampChroma(source, 'rgb')
  const clamped = fromOklchObject(clampedColor)
  const inSrgb = inGamut('rgb')(source)
  const delta = oklchDistance(source, clampedColor)

  return {
    inGamut: inSrgb,
    clamped,
    delta,
  }
}

export type ParseResult =
  | { ok: true; color: OklchColor }
  | { ok: false; error: string }

export function parseColorInput(input: string): ParseResult {
  const trimmed = input.trim()
  if (!trimmed) {
    return { ok: false, error: 'Enter an oklch(...) or rgb(...) color.' }
  }

  const parsed = parse(trimmed)
  if (!parsed) {
    return { ok: false, error: 'Could not parse color. Use oklch(...) or rgb(...).' }
  }

  const oklch = toOklch(parsed)
  if (!oklch || oklch.l === undefined) {
    return { ok: false, error: 'Parsed color could not be converted to OKLCH.' }
  }

  return {
    ok: true,
    color: {
      l: clamp(oklch.l, 0, 1),
      c: Math.max(0, oklch.c ?? 0),
      h: normalizeHue(oklch.h ?? 0),
      alpha: clamp(oklch.alpha ?? 1, 0, 1),
    },
  }
}

export function parseUrlHash(hash: string): OklchColor | null {
  const raw = hash.replace(/^#/, '').trim()
  if (!raw) return null

  const parts = raw.split(',').map((part) => Number.parseFloat(part.trim()))
  if (parts.length < 3 || parts.some((value) => Number.isNaN(value))) {
    return null
  }

  const [l, c, h, alpha = 1] = parts
  return {
    l: clamp(l, 0, 1),
    c: Math.max(0, c),
    h: normalizeHue(h),
    alpha: clamp(alpha, 0, 1),
  }
}

export function colorToUrlHash(color: OklchColor): string {
  const values = [
    round(color.l, 4),
    round(color.c, 4),
    round(color.h, 2),
    round(color.alpha, 3),
  ]
  return `#${values.join(',')}`
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function normalizeHue(hue: number): number {
  const normalized = hue % 360
  return normalized < 0 ? normalized + 360 : normalized
}

function round(value: number, digits: number): number {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

const GRADIENT_BLACK_ZONE = '8%'

export function getLightnessGradient(h: number, c: number): string {
  const stops = [0.25, 0.5, 0.75, 1]
    .map((l) => {
      const css = cssBackground({ l, c, h, alpha: 1 })
      return `${css} ${l * 100}%`
    })
    .join(', ')
  // Hard black zone: rounded track edges otherwise bleed hue from the next stop
  return `linear-gradient(to right in srgb, #000 0%, #000 ${GRADIENT_BLACK_ZONE}, ${stops})`
}

export function getChromaGradient(l: number, h: number, max = SLIDER_CHROMA_MAX): string {
  const stops = [0, 0.33, 0.66, 1]
    .map((t) => {
      const css = cssBackground({ l, c: t * max, h, alpha: 1 })
      return `${css} ${t * 100}%`
    })
    .join(', ')
  return `linear-gradient(to right, ${stops})`
}

export function getHueGradient(l: number, c: number): string {
  const stops = [0, 60, 120, 180, 240, 300, 360]
    .map((hue) => {
      const css = cssBackground({ l, c, h: hue, alpha: 1 })
      return `${css} ${(hue / 360) * 100}%`
    })
    .join(', ')
  return `linear-gradient(to right, ${stops})`
}

export function getAlphaGradient(color: OklchColor): string {
  const rgb = toRgb(toOklchObject({ ...color, alpha: 1 }))
  const r = Math.round((rgb?.r ?? 0) * 255)
  const g = Math.round((rgb?.g ?? 0) * 255)
  const b = Math.round((rgb?.b ?? 0) * 255)
  const solid = `rgb(${r} ${g} ${b})`
  // Fade black → solid (not transparent → solid) to avoid premultiplied hue on the left
  return `linear-gradient(to right in srgb, #000 0%, #000 ${GRADIENT_BLACK_ZONE}, ${solid} 100%)`
}

