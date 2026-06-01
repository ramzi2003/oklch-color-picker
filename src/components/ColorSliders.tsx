import {
  getAlphaGradient,
  getChromaGradient,
  getHueGradient,
  getLightnessGradient,
  SLIDER_CHROMA_MAX,
  type OklchColor,
} from '../utils/color'
import { ColorSlider } from './ColorSlider'

interface ColorSlidersProps {
  color: OklchColor
  onChange: (patch: Partial<OklchColor>) => void
}

export function ColorSliders({ color, onChange }: ColorSlidersProps) {
  const chromaMax = Math.max(SLIDER_CHROMA_MAX, color.c)

  return (
    <div className="sliders">
      <ColorSlider
        id="lightness"
        label="Lightness"
        shortLabel="L"
        value={color.l}
        min={0}
        max={1}
        step={0.001}
        displayValue={`${(color.l * 100).toFixed(1)}%`}
        gradient={getLightnessGradient(color.h, color.c)}
        blackLeftCap
        onChange={(l) => onChange({ l })}
      />
      <ColorSlider
        id="chroma"
        label="Chroma"
        shortLabel="C"
        value={color.c}
        min={0}
        max={chromaMax}
        step={0.001}
        displayValue={color.c.toFixed(4)}
        gradient={getChromaGradient(color.l, color.h, chromaMax)}
        onChange={(c) => onChange({ c })}
      />
      <ColorSlider
        id="hue"
        label="Hue"
        shortLabel="H"
        value={color.h}
        min={0}
        max={360}
        step={0.1}
        displayValue={`${color.h.toFixed(1)}°`}
        gradient={getHueGradient(color.l, color.c)}
        onChange={(h) => onChange({ h })}
      />
      <ColorSlider
        id="alpha"
        label="Alpha"
        shortLabel="A"
        value={color.alpha}
        min={0}
        max={1}
        step={0.001}
        displayValue={color.alpha.toFixed(3)}
        gradient={getAlphaGradient(color)}
        blackLeftCap
        onChange={(alpha) => onChange({ alpha })}
      />
    </div>
  )
}
