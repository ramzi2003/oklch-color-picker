import type { CSSProperties } from 'react'

interface ColorSliderProps {
  id: string
  label: string
  shortLabel: string
  value: number
  min: number
  max: number
  step: number
  displayValue: string
  gradient: string
  trackClassName?: string
  blackLeftCap?: boolean
  onChange: (value: number) => void
}

export function ColorSlider({
  id,
  label,
  shortLabel,
  value,
  min,
  max,
  step,
  displayValue,
  gradient,
  trackClassName,
  blackLeftCap = false,
  onChange,
}: ColorSliderProps) {
  const trackClasses = ['slider-track', blackLeftCap && 'slider-track-black-cap', trackClassName]
    .filter(Boolean)
    .join(' ')
  const percent = ((value - min) / (max - min)) * 100

  return (
    <div className="slider-block">
      <div className="slider-header">
        <label htmlFor={id} className="slider-label">
          <span className="slider-short">{shortLabel}</span>
          <span className="slider-name">{label}</span>
        </label>
        <output htmlFor={id} className="slider-value">
          {displayValue}
        </output>
      </div>
      <div className="slider-track-wrap">
        <div className={trackClasses} style={{ backgroundImage: gradient }} aria-hidden="true" />
        <input
          id={id}
          className="slider-input"
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          style={{ '--fill': `${percent}%` } as CSSProperties}
          aria-valuetext={displayValue}
        />
      </div>
    </div>
  )
}
