import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { inspiration, inspirationCategories, px, type InspirationCategory } from '../data/content'
import { useDialog } from '../hooks/useDialog'
import { Img } from './ui/Img'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Inspiration() {
  const [filter, setFilter] = useState<'All' | InspirationCategory>('All')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const items = filter === 'All' ? inspiration : inspiration.filter((item) => item.category === filter)

  const close = useCallback(() => setOpenIndex(null), [])
  const step = useCallback(
    (direction: number) =>
      setOpenIndex((current) => (current === null ? null : (current + direction + items.length) % items.length)),
    [items.length],
  )

  const dialogRef = useDialog<HTMLDivElement>(openIndex !== null, close)

  useEffect(() => {
    if (openIndex === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openIndex, step])

  const active = openIndex !== null ? items[openIndex] : null

  return (
    <section id="inspiration" className="scroll-mt-20 bg-ivory py-24 md:py-32 lg:py-40">
      <div className="container-maison">
        <div className="mb-14 flex flex-col gap-10 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Interior inspiration"
            title={
              <>
                Find Your <span className="text-walnut">Inspiration.</span>
              </>
            }
            description="Warm minimal living rooms, quiet bedrooms and the small details that make a house feel like home."
          />
          <Reveal delay={150}>
            <div role="group" aria-label="Filter inspiration" className="flex flex-wrap gap-2">
              {inspirationCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                  className={`border px-5 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
                    filter === category
                      ? 'border-charcoal bg-charcoal text-ivory'
                      : 'border-charcoal/20 text-charcoal hover:border-charcoal'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Masonry */}
        <div key={filter} className="fade-in columns-2 gap-4 md:columns-3 md:gap-6 lg:columns-4">
          {items.map((item, index) => (
            <figure key={item.id} className="group mb-4 break-inside-avoid md:mb-6">
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`Open image: ${item.title}`}
                className="relative block w-full overflow-hidden bg-beige"
              >
                <div className={item.ratio}>
                  <Img
                    id={item.id}
                    alt={item.alt}
                    sizes="(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw"
                    position={item.position}
                    className="image-zoom h-full w-full object-cover"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-charcoal/55 to-transparent p-4 pt-14 text-left text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <span className="block text-[0.58rem] uppercase tracking-[0.2em] text-ivory/80">{item.category}</span>
                  <span className="mt-1 block font-display text-xl">{item.title}</span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fade-in fixed inset-0 z-[70] flex items-center justify-center bg-ivory/95 p-4 backdrop-blur-md md:p-10"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close()
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            tabIndex={-1}
            className="modal-in relative flex max-h-full w-full max-w-5xl flex-col items-center outline-none"
          >
            <img
              key={active.id}
              src={px(active.id, 1800)}
              alt={active.alt}
              className="fade-in max-h-[78svh] w-auto max-w-full object-contain shadow-lift"
            />
            <div className="mt-5 flex w-full items-center justify-between gap-4">
              <div>
                <p className="eyebrow">{active.category}</p>
                <p className="mt-1 font-display text-2xl text-charcoal">{active.title}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous image"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next image"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
                >
                  <ChevronRight size={18} />
                </button>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close image"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal text-ivory transition-colors hover:bg-walnut"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
