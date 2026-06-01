import { useCallback, useEffect, useState } from 'react'
import {
  colorToUrlHash,
  DEFAULT_COLOR,
  parseUrlHash,
  type OklchColor,
} from '../utils/color'

export function useUrlColorSync(color: OklchColor, onColorChange: (color: OklchColor) => void) {
  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
    const fromHash = parseUrlHash(window.location.hash)
    if (fromHash) {
      onColorChange(fromHash)
    }
    setInitialized(true)

    const handleHashChange = () => {
      const next = parseUrlHash(window.location.hash)
      if (next) {
        onColorChange(next)
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [onColorChange])

  useEffect(() => {
    if (!initialized) return

    const nextHash = colorToUrlHash(color)
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash)
    }
  }, [color, initialized])
}

export function useColorState(initial: OklchColor = DEFAULT_COLOR) {
  const [color, setColor] = useState<OklchColor>(initial)

  const setChannel = useCallback((channel: keyof OklchColor, value: number) => {
    setColor((current) => ({ ...current, [channel]: value }))
  }, [])

  const replaceColor = useCallback((next: OklchColor) => {
    setColor(next)
  }, [])

  const mergeColor = useCallback((patch: Partial<OklchColor>) => {
    setColor((current) => ({ ...current, ...patch }))
  }, [])

  return { color, setChannel, replaceColor, mergeColor }
}
