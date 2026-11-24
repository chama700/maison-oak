import { ArrowUpRight } from 'lucide-react'
import { collections, type Collection } from '../data/content'
import { Img } from './ui/Img'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

/**
 * Asymmetric editorial grid — different widths, aspect ratios and vertical offsets.
 * Each entry: [grid placement, aspect ratio, vertical offset]
 */
const layout: Record<string, { cell: string; ratio: string; offset: string; sizes: string }> = {
  living: {
    cell: 'lg:col-span-7',
    ratio: 'aspect-[4/5] lg:aspect-[6/7]',
    offset: '',
    sizes: '(min-width: 1024px) 55vw, 100vw',
  },
  bedroom: {
    cell: 'lg:col-span-5',
    ratio: 'aspect-[4/5]',
    offset: 'lg:mt-28',
    sizes: '(min-width: 1024px) 38vw, 100vw',
  },
  dining: {
    cell: 'lg:col-span-5',
    ratio: 'aspect-[4/5]',
    offset: 'lg:-mt-16',
    sizes: '(min-width: 1024px) 38vw, 100vw',
  },
  office: {
    cell: 'lg:col-span-7',
    ratio: 'aspect-[4/3] lg:aspect-[5/4]',
    offset: 'lg:mt-14',
    sizes: '(min-width: 1024px) 55vw, 100vw',
  },
}

function CollectionCard({ collection, index }: { collection: Collection; index: number }) {
  const place = layout[collection.slug]
  return (
    <Reveal delay={(index % 2) * 120} className={`${place.cell} ${place.offset}`}>
      <article id={`collection-${collection.slug}`} className="group scroll-mt-28">
        <a
          href="#products"
          className="block"
          aria-label={`Explore the ${collection.title} collection`}
        >
          <div className={`relative overflow-hidden bg-beige ${place.ratio}`}>
            <Img
              id={collection.image}
              alt={collection.alt}
              position={collection.position}
              sizes={place.sizes}
              className="image-zoom h-full w-full object-cover"
            />
            <span className="absolute left-5 top-5 bg-ivory/90 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.22em] text-charcoal backdrop-blur-sm">
              {collection.number}
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-5 right-5 flex h-12 w-12 translate-y-3 items-center justify-center rounded-full bg-ivory text-charcoal opacity-0 shadow-soft transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
            >
              <ArrowUpRight size={18} strokeWidth={1.5} />
            </span>
          </div>
          <div className="mt-6 flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
            <div>
              <h3 className="font-display text-[clamp(1.9rem,2.8vw,2.7rem)] font-light leading-tight text-charcoal">
                {collection.title}
              </h3>
              <p className="body-copy mt-2 max-w-sm text-sm">{collection.description}</p>
            </div>
            <span className="link-underline mt-2 shrink-0 whitespace-nowrap">
              Explore Collection
              <ArrowUpRight size={13} />
            </span>
          </div>
        </a>
      </article>
    </Reveal>
  )
}

export function Collections() {
  return (
    <section id="collections" className="scroll-mt-20 bg-cream py-24 md:py-32 lg:py-40">
      <div className="container-maison">
        <div className="mb-16 flex flex-col gap-8 md:mb-24 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Shop by collection"
            title={
              <>
                A home, <span className="text-walnut">room by room.</span>
              </>
            }
            description="Four considered collections — each designed to work beautifully alone, and even better together."
          />
          <Reveal delay={200}>
            <a href="#products" className="link-underline">
              View all pieces
              <ArrowUpRight size={13} />
            </a>
          </Reveal>
        </div>

        <div className="grid gap-x-10 gap-y-16 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-24">
          {collections.map((collection, index) => (
            <CollectionCard key={collection.slug} collection={collection} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
