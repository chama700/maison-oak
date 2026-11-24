import type { FabricOption, MaterialOption } from '../data/content'

export type FurnitureKey = 'sofa' | 'armchair' | 'dining' | 'coffee'

export type SizeOption = {
  label: string
  w: number
  d: number
  h: number
  /** number of seats / chairs / cushions drawn */
  count: number
}

type PreviewProps = {
  type: FurnitureKey
  size: SizeOption
  material: MaterialOption
  fabric: FabricOption
}

/** Mix a hex colour toward black (negative) or white (positive). */
function shade(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16)
  const target = amount < 0 ? 0 : 255
  const p = Math.abs(amount)
  const r = Math.round(((n >> 16) & 255) * (1 - p) + target * p)
  const g = Math.round(((n >> 8) & 255) * (1 - p) + target * p)
  const b = Math.round((n & 255) * (1 - p) + target * p)
  return `rgb(${r}, ${g}, ${b})`
}

type Ctx = { fabric: FabricOption; material: MaterialOption; isStone: boolean; textureId: string }

type BoxProps = { c: Ctx; x: number; y: number; w: number; h: number; rx?: number; tone?: number }

/** Fabric shape with a texture overlay. */
function Fab({ c, x, y, w, h, rx = 12, tone = 0 }: BoxProps) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={shade(c.fabric.color, tone)} />
      {c.fabric.texture !== 'plain' && (
        <rect x={x} y={y} width={w} height={h} rx={rx} fill={`url(#${c.textureId})`} opacity="0.9" />
      )}
      <rect x={x} y={y} width={w} height={h} rx={rx} fill="url(#volume)" />
      <rect x={x + 0.5} y={y + 0.5} width={w - 1} height={h - 1} rx={rx} fill="none" stroke="rgba(56,52,47,0.14)" />
    </g>
  )
}

/** Timber or stone surface. */
function Surface({ c, x, y, w, h, rx = 3, tone = 0 }: BoxProps) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={shade(c.material.color, tone)} />
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={c.isStone ? 'url(#tex-stone)' : 'url(#tex-grain)'} />
      <rect x={x} y={y} width={w} height={h} rx={rx} fill="url(#volume)" opacity="0.7" />
    </g>
  )
}

function Leg({ c, x, top, height, taper = 4 }: { c: Ctx; x: number; top: number; height: number; taper?: number }) {
  return (
    <polygon
      points={`${x},${top} ${x + 12},${top} ${x + 12 - taper},${top + height} ${x + taper},${top + height}`}
      fill={shade(c.material.color, -0.12)}
    />
  )
}

const GROUND = 352

/**
 * Elegant front-elevation illustration that responds live to the configuration.
 * Proportions are illustrative; dimensions are annotated from the chosen size.
 */
export function FurniturePreview({ type, size, material, fabric }: PreviewProps) {
  const isStone = material.key === 'travertine'
  const textureId = `tex-${fabric.texture}`
  const cx = 360

  const ctx: Ctx = { fabric, material, isStone, textureId }

  const dimLine = (x1: number, x2: number, y: number, label: string) => (
    <g stroke="#817568" strokeWidth="1" fill="none" aria-hidden="true">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1} y1={y - 5} x2={x1} y2={y + 5} />
      <line x1={x2} y1={y - 5} x2={x2} y2={y + 5} />
      <text
        x={(x1 + x2) / 2}
        y={y + 20}
        textAnchor="middle"
        fontSize="12"
        letterSpacing="1.6"
        fill="#817568"
        stroke="none"
        style={{ fontFamily: 'Manrope, sans-serif' }}
      >
        {label}
      </text>
    </g>
  )

  let figure: React.ReactNode
  let width = 0
  let heightPx = 0

  if (type === 'sofa' || type === 'armchair') {
    const isSofa = type === 'sofa'
    const wpx = Math.round(size.w * (isSofa ? 1.95 : 3.15))
    const x0 = cx - wpx / 2
    const arm = isSofa ? 42 : 40
    const n = size.count
    const innerW = wpx - arm * 2
    const cushionGap = 4
    const cw = (innerW - cushionGap * (n - 1)) / n
    width = wpx
    heightPx = 190
    figure = (
      <g>
        {/* base / legs */}
        {isStone ? (
          <Surface c={ctx} x={x0 + 22} y={GROUND - 26} w={wpx - 44} h={26} rx={2} tone={-0.04} />
        ) : (
          <>
            <Leg c={ctx} x={x0 + 24} top={GROUND - 30} height={30} />
            <Leg c={ctx} x={x0 + wpx - 36} top={GROUND - 30} height={30} />
          </>
        )}
        {/* back */}
        <Fab c={ctx} x={x0 + arm - 8} y={GROUND - 190} w={wpx - arm * 2 + 16} h={116} rx={28} tone={-0.04} />
        {Array.from({ length: n }).map((_, i) => (
          <Fab c={ctx}
            key={`b${i}`}
            x={x0 + arm + i * (cw + cushionGap)}
            y={GROUND - 178}
            w={cw}
            h={84}
            rx={20}
            tone={0.03}
          />
        ))}
        {/* arms */}
        <Fab c={ctx} x={x0} y={GROUND - 150} w={arm} h={122} rx={20} />
        <Fab c={ctx} x={x0 + wpx - arm} y={GROUND - 150} w={arm} h={122} rx={20} />
        {/* seat base + cushions */}
        <Fab c={ctx} x={x0 + 8} y={GROUND - 84} w={wpx - 16} h={58} rx={16} tone={-0.03} />
        {Array.from({ length: n }).map((_, i) => (
          <Fab c={ctx}
            key={`s${i}`}
            x={x0 + arm + i * (cw + cushionGap)}
            y={GROUND - 112}
            w={cw}
            h={44}
            rx={14}
            tone={0.04}
          />
        ))}
      </g>
    )
  } else if (type === 'dining') {
    const wpx = Math.round(size.w * 2.0)
    const x0 = cx - wpx / 2
    const n = size.count
    const chairW = 54
    const span = wpx - 70
    width = wpx
    heightPx = 150
    figure = (
      <g>
        {/* chairs sit behind the table */}
        {Array.from({ length: n }).map((_, i) => {
          const x = n === 1 ? cx - chairW / 2 : x0 + 35 + (span - chairW) * (i / (n - 1))
          return (
            <g key={i}>
              <Fab c={ctx} x={x} y={GROUND - 188} w={chairW} h={92} rx={18} tone={-0.02} />
              <rect x={x + 6} y={GROUND - 100} width={5} height={96} fill={shade(material.color, -0.18)} />
              <rect x={x + chairW - 11} y={GROUND - 100} width={5} height={96} fill={shade(material.color, -0.18)} />
            </g>
          )
        })}
        {/* table */}
        {isStone ? (
          <>
            <Surface c={ctx} x={x0 + wpx * 0.16} y={GROUND - 118} w={46} h={118} rx={2} tone={-0.06} />
            <Surface c={ctx} x={x0 + wpx * 0.84 - 46} y={GROUND - 118} w={46} h={118} rx={2} tone={-0.06} />
            <Surface c={ctx} x={x0} y={GROUND - 150} w={wpx} h={32} rx={3} />
          </>
        ) : (
          <>
            <Leg c={ctx} x={x0 + 26} top={GROUND - 128} height={128} taper={4} />
            <Leg c={ctx} x={x0 + wpx - 38} top={GROUND - 128} height={128} taper={4} />
            <Surface c={ctx} x={x0 + 14} y={GROUND - 134} w={wpx - 28} h={16} rx={2} tone={-0.1} />
            <Surface c={ctx} x={x0} y={GROUND - 150} w={wpx} h={18} rx={3} />
          </>
        )}
      </g>
    )
  } else {
    const wpx = Math.round(size.w * 3.1)
    const x0 = cx - wpx / 2
    width = wpx
    heightPx = 112
    figure = (
      <g>
        {isStone ? (
          <>
            <Surface c={ctx} x={cx - wpx * 0.22} y={GROUND - 74} w={wpx * 0.44} h={74} rx={2} tone={-0.06} />
            <Surface c={ctx} x={x0} y={GROUND - 104} w={wpx} h={30} rx={4} />
          </>
        ) : (
          <>
            <Leg c={ctx} x={x0 + 22} top={GROUND - 86} height={86} taper={3} />
            <Leg c={ctx} x={x0 + wpx - 34} top={GROUND - 86} height={86} taper={3} />
            <Surface c={ctx} x={x0} y={GROUND - 100} w={wpx} h={16} rx={4} />
          </>
        )}
        {/* styling on top */}
        <g>
          <rect x={cx - 52} y={GROUND - 118} width={64} height={7} rx={1} fill="#EDE5D9" stroke="rgba(56,52,47,0.18)" />
          <rect x={cx - 46} y={GROUND - 125} width={52} height={7} rx={1} fill="#C9B79C" stroke="rgba(56,52,47,0.18)" />
          <ellipse cx={cx + 38} cy={GROUND - 124} rx={13} ry={20} fill="#E7DCCB" stroke="rgba(56,52,47,0.18)" />
          <ellipse cx={cx + 38} cy={GROUND - 143} rx={6} ry={3} fill="#D2C3AC" />
        </g>
      </g>
    )
  }

  const x0 = cx - width / 2
  const heightLabel = `${size.h} cm`
  const widthLabel = type === 'coffee' && size.label.startsWith('Round') ? `Ø ${size.w} cm` : `${size.w} cm`

  return (
    <svg
      viewBox="0 0 720 440"
      role="img"
      aria-label={`Illustration of a ${type} with dimensions ${size.w} by ${size.d} by ${size.h} centimetres`}
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4EEE3" />
          <stop offset="1" stopColor="#EAE1D3" />
        </linearGradient>
        <linearGradient id="sun" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="volume" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="0.55" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="1" stopColor="#38342F" stopOpacity="0.1" />
        </linearGradient>
        <filter id="soft" x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <pattern id="tex-boucle" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.7" fill="#38342F" fillOpacity="0.07" />
          <circle cx="7" cy="6.4" r="1.5" fill="#FFFFFF" fillOpacity="0.4" />
          <circle cx="6.8" cy="1.8" r="1" fill="#38342F" fillOpacity="0.08" />
          <circle cx="1.8" cy="7.4" r="1" fill="#FFFFFF" fillOpacity="0.4" />
        </pattern>
        <pattern id="tex-linen" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 1.5H6M0 4.5H6" stroke="#38342F" strokeOpacity="0.08" strokeWidth="0.8" />
          <path d="M1.5 0V6M4.5 0V6" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="0.7" />
        </pattern>
        <pattern id="tex-grain" width="90" height="14" patternUnits="userSpaceOnUse">
          <path
            d="M0 3C20 1 40 6 90 3M0 8C30 10 55 5 90 9M0 12C25 13 60 11 90 12.5"
            stroke={material.vein}
            strokeOpacity="0.38"
            strokeWidth="0.9"
            fill="none"
          />
        </pattern>
        <pattern id="tex-stone" width="120" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M0 8C30 4 60 12 120 7M0 20C25 24 70 15 120 21M0 33C40 30 80 38 120 32"
            stroke={material.vein}
            strokeOpacity="0.5"
            strokeWidth="1.2"
            fill="none"
          />
          <ellipse cx="34" cy="14" rx="6" ry="1.4" fill={material.vein} fillOpacity="0.28" />
          <ellipse cx="88" cy="27" rx="9" ry="1.6" fill={material.vein} fillOpacity="0.25" />
        </pattern>
      </defs>

      {/* room */}
      <rect width="720" height="440" fill="url(#wall)" />
      <polygon points="470,0 720,0 720,260 560,260" fill="url(#sun)" opacity="0.7" />
      <rect y={GROUND} width="720" height="88" fill="#E3D8C7" />
      <rect y={GROUND} width="720" height="1.5" fill="#CFC1AB" />

      {/* contact shadow */}
      <ellipse cx={cx} cy={GROUND + 4} rx={width / 2 + 14} ry="9" fill="#38342F" opacity="0.22" filter="url(#soft)" />

      {figure}

      {/* annotations */}
      {dimLine(x0, x0 + width, GROUND + 38, widthLabel)}
      <g aria-hidden="true">
        <line x1={x0 + width + 34} y1={GROUND - heightPx} x2={x0 + width + 34} y2={GROUND} stroke="#817568" />
        <line x1={x0 + width + 29} y1={GROUND - heightPx} x2={x0 + width + 39} y2={GROUND - heightPx} stroke="#817568" />
        <line x1={x0 + width + 29} y1={GROUND} x2={x0 + width + 39} y2={GROUND} stroke="#817568" />
        <text
          x={x0 + width + 50}
          y={GROUND - heightPx / 2 + 4}
          fontSize="12"
          letterSpacing="1.6"
          fill="#817568"
          style={{ fontFamily: 'Manrope, sans-serif' }}
        >
          {heightLabel}
        </text>
      </g>
    </svg>
  )
}
