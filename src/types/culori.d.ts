declare module 'culori' {
  export interface Oklch {
    mode: 'oklch'
    l?: number
    c?: number
    h?: number
    alpha?: number
  }

  export function oklch(color: unknown): Oklch | undefined
  export function parse(color: string): unknown
  export function formatCss(color: unknown): string | undefined
  export function converter(mode: string): (color: unknown) => Record<string, number> | undefined
  export function inGamut(mode: string): (color: unknown) => boolean
  export function clampChroma(color: unknown, mode: string): Oklch
  export function differenceEuclidean(mode: string): (a: unknown, b: unknown) => number
}
