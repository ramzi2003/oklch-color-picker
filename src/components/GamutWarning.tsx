import type { GamutInfo } from '../utils/color'
import { formatOklchString, formatRgbString } from '../utils/color'

interface GamutWarningProps {
  gamut: GamutInfo
}

export function GamutWarning({ gamut }: GamutWarningProps) {
  if (gamut.inGamut) {
    return (
      <div className="gamut-banner gamut-banner-ok" role="status">
        <span className="gamut-dot gamut-dot-ok" aria-hidden="true" />
        <div>
          <strong>Within sRGB gamut</strong>
          <p>This color can be reproduced accurately on standard displays.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="gamut-banner gamut-banner-warn" role="alert">
      <span className="gamut-dot gamut-dot-warn" aria-hidden="true" />
      <div>
        <strong>Outside sRGB gamut</strong>
        <p>
          The OKLCH values you selected cannot be displayed exactly on sRGB screens.
          Browsers will show the nearest displayable color. Nearest match:{' '}
          <code>{formatOklchString(gamut.clamped)}</code> (
          <code>{formatRgbString(gamut.clamped)}</code>).
        </p>
      </div>
    </div>
  )
}
