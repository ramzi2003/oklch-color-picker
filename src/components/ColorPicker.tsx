import { useMemo } from 'react'
import { ColorInput } from './ColorInput'
import { ColorPreview } from './ColorPreview'
import { ColorSliders } from './ColorSliders'
import { GamutWarning } from './GamutWarning'
import { useCopyFeedback } from '../hooks/useCopyFeedback'
import { useColorState, useUrlColorSync } from '../hooks/useColorState'
import {
  colorToUrlHash,
  formatOklchString,
  formatRgbString,
  getGamutInfo,
  parseColorInput,
} from '../utils/color'

export function ColorPicker() {
  const { color, mergeColor, replaceColor } = useColorState()
  useUrlColorSync(color, replaceColor)
  const { copiedKey, copy } = useCopyFeedback()

  const gamut = useMemo(() => getGamutInfo(color), [color])
  const oklchString = formatOklchString(color)
  const rgbString = formatRgbString(color)
  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''

  const handleParse = (value: string) => {
    const result = parseColorInput(value)
    if (result.ok) {
      replaceColor(result.color)
      return { ok: true as const }
    }
    return { ok: false as const, error: result.error }
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Perceptually uniform color space</p>
          <h1>OKLCH Color Picker</h1>
          <p className="lede">
            Adjust lightness, chroma, hue, and alpha with sliders and live sRGB conversion.
            Share any color via the URL fragment.
          </p>
        </div>
      </header>

      <main className="app-grid">
        <ColorPreview color={color} gamut={gamut} />

        <section className="controls-panel" aria-label="Color controls">
          <ColorSliders color={color} onChange={mergeColor} />

          <GamutWarning gamut={gamut} />

          <div className="inputs-grid">
            <ColorInput
              id="oklch-input"
              label="OKLCH"
              value={oklchString}
              onSubmit={handleParse}
            />
            <ColorInput
              id="rgb-input"
              label="sRGB"
              value={rgbString}
              onSubmit={handleParse}
            />
          </div>

          <div className="share-row">
            <button
              type="button"
              className="share-button"
              onClick={() => void copy('url', shareUrl)}
            >
              {copiedKey === 'url' ? 'Copied!' : 'Copy URL'}
            </button>
            <code className="share-hash">{window.location.hash || colorToUrlHash(color)}</code>
          </div>

          <p className="culori-note">
            Color math uses{' '}
            <a href="https://culorijs.org" target="_blank" rel="noreferrer">
              Culori
            </a>{' '}
            for accurate OKLCH ↔ sRGB conversion and gamut mapping.
          </p>
        </section>
      </main>
    </div>
  )
}
