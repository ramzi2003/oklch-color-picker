import { useEffect, useState } from 'react'
import { useCopyFeedback } from '../hooks/useCopyFeedback'

interface ColorInputProps {
  id: string
  label: string
  value: string
  onSubmit: (value: string) => { ok: true } | { ok: false; error: string }
}

export function ColorInput({ id, label, value, onSubmit }: ColorInputProps) {
  const [draft, setDraft] = useState(value)
  const [error, setError] = useState<string | null>(null)
  const { copiedKey, copy } = useCopyFeedback()

  useEffect(() => {
    setDraft(value)
    setError(null)
  }, [value])

  const commit = () => {
    const result = onSubmit(draft)
    if (result.ok) {
      setError(null)
    } else {
      setError(result.error)
    }
  }

  return (
    <div className="color-input-block">
      <div className="color-input-header">
        <label htmlFor={id} className="color-input-label">
          {label}
        </label>
        <button
          type="button"
          className="copy-button"
          onClick={() => copy(id, value)}
          aria-label={`Copy ${label}`}
        >
          {copiedKey === id ? 'Copied' : 'Copy'}
        </button>
      </div>
      <input
        id={id}
        className={`color-input ${error ? 'color-input-error' : ''}`}
        value={draft}
        spellCheck={false}
        onChange={(event) => {
          setDraft(event.target.value)
          setError(null)
        }}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.currentTarget.blur()
          }
        }}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p id={`${id}-error`} className="input-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
