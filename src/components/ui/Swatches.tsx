import type { Swatch } from '../../data/content'

type SwatchesProps = {
  swatches: Swatch[]
  selected: number
  onSelect: (index: number) => void
  label: string
  size?: 'sm' | 'md'
}

/** Accessible colour/finish swatches (radio-like buttons). */
export function Swatches({ swatches, selected, onSelect, label, size = 'sm' }: SwatchesProps) {
  const dimension = size === 'sm' ? 'h-5 w-5' : 'h-8 w-8'
  return (
    <div role="group" aria-label={label} className="flex items-center gap-2.5">
      {swatches.map((swatch, index) => {
        const active = index === selected
        return (
          <button
            key={swatch.name}
            type="button"
            onClick={() => onSelect(index)}
            aria-pressed={active}
            aria-label={swatch.name}
            title={swatch.name}
            className={`relative rounded-full transition-all duration-300 ${dimension} ${
              active ? 'ring-1 ring-charcoal ring-offset-[3px] ring-offset-ivory' : 'ring-1 ring-charcoal/15 hover:ring-charcoal/50'
            }`}
            style={{ backgroundColor: swatch.color }}
          />
        )
      })}
    </div>
  )
}
