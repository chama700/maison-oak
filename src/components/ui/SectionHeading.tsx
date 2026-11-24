import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  eyebrow?: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
  light?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}: SectionHeadingProps) {
  return (
    <div
      className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <p className={`eyebrow mb-5 ${light ? 'text-cream/70' : ''}`}>{eyebrow}</p>
        </Reveal>
      )}
      <Reveal delay={80}>
        <h2
          className={`display-title text-[clamp(2.4rem,4.6vw,4.5rem)] ${light ? 'text-ivory' : 'text-charcoal'}`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={160}>
          <p
            className={`body-copy mt-6 max-w-xl text-[0.9375rem] ${align === 'center' ? 'mx-auto' : ''} ${light ? 'text-cream/75' : ''}`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
