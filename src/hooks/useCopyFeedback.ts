import { useCallback, useEffect, useRef, useState } from 'react'

export function useCopyFeedback(duration = 1800) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const timeoutRef = useRef<number | null>(null)

  const copy = useCallback(
    async (key: string, value: string) => {
      try {
        await navigator.clipboard.writeText(value)
        setCopiedKey(key)
        if (timeoutRef.current) {
          window.clearTimeout(timeoutRef.current)
        }
        timeoutRef.current = window.setTimeout(() => setCopiedKey(null), duration)
      } catch {
        setCopiedKey('error')
      }
    },
    [duration],
  )

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current)
      }
    },
    [],
  )

  return { copiedKey, copy }
}
