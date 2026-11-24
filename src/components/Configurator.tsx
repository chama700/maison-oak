import { ArrowRight, Check, Clock, Ruler } from 'lucide-react'
import { useMemo, useState } from 'react'
import { fabricOptions, formatPrice, materialOptions } from '../data/content'
import { FurniturePreview, type FurnitureKey, type SizeOption } from './FurniturePreview'
import { Img } from './ui/Img'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

type FurnitureType = {
  key: FurnitureKey
  label: string
  category: string
  base: number
  upholstered: boolean
  sizes: SizeOption[]
}

const furniture: FurnitureType[] = [
  {
    key: 'sofa',
    label: 'Sofa',
    category: 'Living Room',
    base: 2400,
    upholstered: true,
    sizes: [
      { label: '2-Seater', w: 180, d: 92, h: 78, count: 2 },
      { label: '3-Seater', w: 220, d: 94, h: 78, count: 3 },
      { label: '4-Seater', w: 260, d: 96, h: 78, count: 4 },
    ],
  },
  {
    key: 'armchair',
    label: 'Armchair',
    category: 'Living Room',
    base: 780,
    upholstered: true,
    sizes: [
      { label: 'Compact', w: 74, d: 80, h: 76, count: 1 },
      { label: 'Classic', w: 82, d: 86, h: 78, count: 1 },
      { label: 'Grand', w: 92, d: 92, h: 80, count: 1 },
    ],
  },
  {
    key: 'dining',
    label: 'Dining Table',
    category: 'Dining Room',
    base: 1350,
    upholstered: true,
    sizes: [
      { label: 'Seats 6', w: 180, d: 90, h: 75, count: 3 },
      { label: 'Seats 8', w: 220, d: 100, h: 75, count: 4 },
      { label: 'Seats 10', w: 260, d: 100, h: 75, count: 5 },
    ],
  },
  {
    key: 'coffee',
    label: 'Coffee Table',
    category: 'Living Room',
    base: 540,
    upholstered: false,
    sizes: [
      { label: 'Small', w: 80, d: 80, h: 38, count: 1 },
      { label: 'Medium', w: 100, d: 60, h: 36, count: 1 },
      { label: 'Large', w: 120, d: 70, h: 34, count: 1 },
    ],
  },
]

const materialPremium: Record<string, number> = { oak: 0, walnut: 0.18, ash: -0.04, travertine: 0.24 }
const fabricPremium: Record<string, number> = { boucle: 0.08, linen: 0.02, taupe: 0, cream: 0 }
const sizePremium = [-0.08, 0, 0.14]

export type ConfigRequest = {
  category: string
  summary: string
}

type ConfiguratorProps = {
  onRequest: (request: ConfigRequest) => void
}

export function Configurator({ onRequest }: ConfiguratorProps) {
  const [typeKey, setTypeKey] = useState<FurnitureKey>('sofa')
  const [sizeIndex, setSizeIndex] = useState(1)
  const [materialKey, setMaterialKey] = useState('oak')
  const [fabricKey, setFabricKey] = useState('boucle')

  const type = furniture.find((item) => item.key === typeKey)!
  const size = type.sizes[sizeIndex]
  const material = materialOptions.find((item) => item.key === materialKey)!
  const fabric = fabricOptions.find((item) => item.key === fabricKey)!

  const price = useMemo(() => {
    const factor =
      1 + sizePremium[sizeIndex] + materialPremium[material.key] + (type.upholstered ? fabricPremium[fabric.key] : 0)
    return Math.round((type.base * factor) / 10) * 10
  }, [type, sizeIndex, material.key, fabric.key])

  const dimensionText = `${size.w} × ${size.d} × ${size.h} cm`
  const fabricText = type.upholstered
    ? type.key === 'dining'
      ? `${fabric.name} (chairs)`
      : fabric.name
    : 'Not applicable'

  const selectType = (key: FurnitureKey) => {
    setTypeKey(key)
    setSizeIndex(1)
  }

  const summaryRows = [
    ['Piece', `${type.label} · ${size.label}`],
    ['Material', material.name],
    ['Upholstery', fabricText],
    ['Dimensions', dimensionText],
  ]

  const requestText = `Custom design request — ${type.label} (${size.label}), ${material.name}${
    type.upholstered ? `, ${fabric.name}` : ''
  }, ${dimensionText}. Indicative budget from ${formatPrice(price)}.`

  return (
    <section id="configurator" className="scroll-mt-20 bg-beige py-24 md:py-32 lg:py-40">
      <div className="container-maison">
        <div className="mb-14 grid gap-8 md:mb-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Bespoke atelier"
              title={
                <>
                  Made to Match <span className="text-walnut">Your Vision.</span>
                </>
              }
              description="Create a piece that reflects your space, your taste, and your way of living."
            />
          </div>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Preview + summary */}
          <Reveal className="lg:sticky lg:top-28 lg:col-span-7">
            <div className="overflow-hidden bg-ivory shadow-soft">
              <div className="relative aspect-[720/440] w-full bg-cream">
                <FurniturePreview type={type.key} size={size} material={material} fabric={fabric} />
                <span className="absolute left-4 top-4 bg-ivory/90 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-taupe backdrop-blur-sm">
                  Live preview
                </span>
              </div>

              <div className="grid gap-0 border-t border-charcoal/10 md:grid-cols-5">
                <div className="p-6 md:col-span-3 md:p-8">
                  <p className="eyebrow mb-5">Your configuration</p>
                  <dl className="space-y-3.5 text-sm" aria-live="polite">
                    {summaryRows.map(([label, value]) => (
                      <div key={label} className="flex items-baseline justify-between gap-6 border-b border-charcoal/10 pb-3.5">
                        <dt className="text-xs text-taupe">{label}</dt>
                        <dd className="text-right text-charcoal">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="flex flex-col justify-between gap-6 bg-cream/70 p-6 md:col-span-2 md:p-8">
                  <div>
                    <p className="eyebrow mb-2">Indicative price</p>
                    <p className="font-display text-4xl font-light text-charcoal md:text-5xl" aria-live="polite">
                      <span className="mr-1.5 align-middle font-sans text-[0.65rem] uppercase tracking-[0.16em] text-taupe">
                        From
                      </span>
                      {formatPrice(price)}
                    </p>
                    <p className="mt-3 flex items-center gap-2 text-xs text-taupe">
                      <Clock size={13} strokeWidth={1.6} />
                      Made to order · 8–12 weeks
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-solid w-full"
                    onClick={() => onRequest({ category: type.category, summary: requestText })}
                  >
                    Request Custom Design
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
            <p className="mt-4 text-[0.68rem] leading-relaxed text-taupe">
              Illustration shows proportions only. Prices are indicative demonstration values.
            </p>
          </Reveal>

          {/* Controls */}
          <div className="space-y-12 lg:col-span-5">
            <Step number="01" title="Furniture type">
              <div role="radiogroup" aria-label="Furniture type" className="grid grid-cols-2 gap-3">
                {furniture.map((item) => (
                  <Option
                    key={item.key}
                    active={item.key === typeKey}
                    onClick={() => selectType(item.key)}
                    label={item.label}
                  />
                ))}
              </div>
            </Step>

            <Step number="02" title="Material">
              <div role="radiogroup" aria-label="Material" className="grid grid-cols-2 gap-3">
                {materialOptions.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    role="radio"
                    aria-checked={item.key === materialKey}
                    onClick={() => setMaterialKey(item.key)}
                    className={`group flex items-center gap-3 border p-2.5 pr-4 text-left transition-all duration-300 ${
                      item.key === materialKey
                        ? 'border-charcoal bg-ivory shadow-soft'
                        : 'border-charcoal/15 hover:border-charcoal/50'
                    }`}
                  >
                    <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-cream">
                      <Img
                        id={item.image}
                        alt=""
                        widths={[120, 240]}
                        sizes="48px"
                        position={item.position}
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <span className="text-[0.8rem] leading-tight text-charcoal">{item.name}</span>
                    {item.key === materialKey && <Check size={14} className="ml-auto shrink-0 text-walnut" />}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-taupe">{material.note}</p>
            </Step>

            <Step
              number="03"
              title={type.key === 'dining' ? 'Chair upholstery' : 'Fabric'}
              disabled={!type.upholstered}
              note={!type.upholstered ? 'Upholstery applies to sofas, armchairs and dining chairs.' : undefined}
            >
              <div
                role="radiogroup"
                aria-label="Fabric"
                aria-disabled={!type.upholstered}
                className={`grid grid-cols-2 gap-3 transition-opacity duration-300 ${
                  type.upholstered ? '' : 'pointer-events-none opacity-40'
                }`}
              >
                {fabricOptions.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    role="radio"
                    aria-checked={item.key === fabricKey}
                    disabled={!type.upholstered}
                    onClick={() => setFabricKey(item.key)}
                    className={`flex items-center gap-3 border p-2.5 pr-4 text-left transition-all duration-300 ${
                      item.key === fabricKey
                        ? 'border-charcoal bg-ivory shadow-soft'
                        : 'border-charcoal/15 hover:border-charcoal/50'
                    }`}
                  >
                    <span
                      className="h-11 w-11 shrink-0 rounded-full ring-1 ring-charcoal/15"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-[0.8rem] leading-tight text-charcoal">{item.name}</span>
                  </button>
                ))}
              </div>
            </Step>

            <Step number="04" title="Dimensions">
              <div role="radiogroup" aria-label="Dimensions" className="grid grid-cols-3 gap-3">
                {type.sizes.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    role="radio"
                    aria-checked={index === sizeIndex}
                    onClick={() => setSizeIndex(index)}
                    className={`flex flex-col items-start gap-3 border p-4 text-left transition-all duration-300 ${
                      index === sizeIndex
                        ? 'border-charcoal bg-ivory shadow-soft'
                        : 'border-charcoal/15 hover:border-charcoal/50'
                    }`}
                  >
                    <span className="flex h-6 w-full items-end" aria-hidden="true">
                      <span
                        className="block h-2 bg-oak transition-all duration-500"
                        style={{ width: `${40 + index * 30}%` }}
                      />
                    </span>
                    <span className="text-[0.8rem] text-charcoal">{item.label}</span>
                    <span className="flex items-center gap-1.5 text-[0.65rem] text-taupe">
                      <Ruler size={11} strokeWidth={1.6} />
                      {item.w} cm
                    </span>
                  </button>
                ))}
              </div>
            </Step>
          </div>
        </div>
      </div>
    </section>
  )
}

function Step({
  number,
  title,
  children,
  disabled,
  note,
}: {
  number: string
  title: string
  children: React.ReactNode
  disabled?: boolean
  note?: string
}) {
  return (
    <Reveal>
      <div>
        <div className="mb-5 flex items-baseline gap-4 border-b border-charcoal/15 pb-3">
          <span className={`font-display text-lg ${disabled ? 'text-taupe/60' : 'text-walnut'}`}>{number}</span>
          <h3 className={`font-display text-2xl font-light ${disabled ? 'text-taupe/70' : 'text-charcoal'}`}>{title}</h3>
        </div>
        {note && <p className="mb-4 text-xs text-taupe">{note}</p>}
        {children}
      </div>
    </Reveal>
  )
}

function Option({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onClick}
      className={`flex items-center justify-between border px-5 py-4 text-left text-sm transition-all duration-300 ${
        active ? 'border-charcoal bg-charcoal text-ivory shadow-soft' : 'border-charcoal/15 text-charcoal hover:border-charcoal/50'
      }`}
    >
      {label}
      {active && <Check size={14} />}
    </button>
  )
}
