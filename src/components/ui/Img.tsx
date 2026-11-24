import { useState } from 'react'
import { px } from '../../data/content'

type ImgProps = {
  /** Pexels photo ID */
  id: number
  alt: string
  className?: string
  /** CSS object-position, e.g. "50% 60%" */
  position?: string
  sizes?: string
  widths?: number[]
  /** Eager + high priority for above-the-fold imagery */
  priority?: boolean
  style?: React.CSSProperties
}

const DEFAULT_WIDTHS = [480, 800, 1200, 1800]

/**
 * Responsive, lazy-loaded photograph.
 * - srcset for performance, async decoding
 * - fades in on load
 * - if a source fails, retries once with the plain URL, then falls back to a
 *   warm neutral surface (never a broken-image icon)
 */
export function Img({
  id,
  alt,
  className = '',
  position,
  sizes = '100vw',
  widths = DEFAULT_WIDTHS,
  priority = false,
  style,
}: ImgProps) {
  // State is keyed by photo id so a changed `id` resets it without an effect.
  const [state, setState] = useState({ id, loaded: false, attempt: 0 })
  const { loaded, attempt } = state.id === id ? state : { loaded: false, attempt: 0 }
  const markLoaded = () => setState({ id, loaded: true, attempt })
  const retry = () => setState({ id, loaded: false, attempt: attempt + 1 })

  if (attempt >= 2) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-beige ${className}`}
        style={style}
      />
    )
  }

  const srcSet = widths.map((w) => `${px(id, w)} ${w}w`).join(', ')
  const fallbackSrc = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`

  return (
    <img
      ref={(node) => {
        // cached images can finish before React attaches onLoad
        if (node && node.complete && node.naturalWidth > 0 && !loaded) markLoaded()
      }}
      key={`${id}-${attempt}`}
      src={attempt === 0 ? px(id, widths[Math.min(2, widths.length - 1)]) : fallbackSrc}
      srcSet={attempt === 0 ? srcSet : undefined}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onLoad={markLoaded}
      onError={retry}
      className={`bg-beige transition-opacity duration-700 ease-out ${
        loaded ? 'opacity-100' : 'opacity-0'
      } ${className}`}
      style={position ? { objectPosition: position, ...style } : style}
    />
  )
}
