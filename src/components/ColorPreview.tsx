import type { GamutInfo, OklchColor } from '../utils/color'
import { cssBackground, formatRgbString } from '../utils/color'

interface ColorPreviewProps {
  color: OklchColor
  gamut: GamutInfo
}

export function ColorPreview({ color, gamut }: ColorPreviewProps) {
  const requested = cssBackground(color)
  const displayable = cssBackground(gamut.clamped)

  return (
    <section className="preview-panel" aria-label="Color preview">
      <div className="preview-main">
        <div className="checkerboard" aria-hidden="true" />
        <div
          className="preview-swatch"
          style={{ backgroundColor: requested }}
          aria-label={`Selected color ${formatRgbString(color)}`}
        />
        {!gamut.inGamut && (
          <div className="preview-badge" role="status">
            Out of sRGB gamut
          </div>
        )}
      </div>

      {!gamut.inGamut && (
        <div className="preview-comparison">
          <div className="comparison-card">
            <span className="comparison-label">Requested OKLCH</span>
            <div className="comparison-swatch-wrap">
              <div className="checkerboard checkerboard-small" aria-hidden="true" />
              <div className="comparison-swatch" style={{ backgroundColor: requested }} />
            </div>
          </div>
          <div className="comparison-arrow" aria-hidden="true">
            →
          </div>
          <div className="comparison-card">
            <span className="comparison-label">Nearest sRGB</span>
            <div className="comparison-swatch-wrap">
              <div className="checkerboard checkerboard-small" aria-hidden="true" />
              <div className="comparison-swatch" style={{ backgroundColor: displayable }} />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
