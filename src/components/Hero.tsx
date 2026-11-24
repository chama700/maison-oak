import { ArrowRight } from 'lucide-react'
import { heroImage } from '../data/content'
import { Img } from './ui/Img'

const headline = [
  { text: 'Spaces That Feel', accent: false },
  { text: 'Like Home.', accent: true },
]

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden bg-cream">
      <div className="hero-zoom absolute inset-0" style={{ filter: 'brightness(1.26) saturate(1.05) contrast(0.95) sepia(0.06)' }}>
        <Img
          id={heroImage.id}
          alt={heroImage.alt}
          priority
          widths={[800, 1280, 1920, 2600]}
          sizes="100vw"
          className="h-full w-full object-cover object-[6%_50%] sm:object-[30%_50%] md:object-[40%_50%]"
        />
      </div>
      {/* Soft top veil for nav legibility + gentle base shade for headline contrast. Never a dark theme. */}
      <div className="hero-gradient absolute inset-0" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-r from-charcoal/40 via-charcoal/5 to-transparent md:from-charcoal/32 md:via-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-charcoal/45 to-transparent md:h-1/3 md:from-charcoal/20"
        aria-hidden="true"
      />

      <div className="container-maison relative z-10 flex min-h-[100svh] flex-col justify-end pb-24 pt-40 md:pb-28 lg:pb-32">
        <div className="max-w-3xl text-ivory">
          <p
            className="rise-in eyebrow mb-7 flex items-center gap-4 text-ivory/90"
            style={{ animationDelay: '0.35s' }}
          >
            <span className="inline-block h-px w-10 bg-ivory/70" />
            The Art of Living
          </p>
          <h1
            aria-label="Spaces That Feel Like Home."
            className="hero-title text-[clamp(3rem,7.2vw,6.8rem)] text-ivory"
          >
            {headline.map((line, lineIndex) => (
              <span key={line.text} aria-hidden="true" className="block">
                {line.text.split(' ').map((word, wordIndex) => (
                  <span key={word}>
                    {wordIndex > 0 && ' '}
                    <span className="hero-word-mask">
                      <span
                        className={line.accent ? 'hero-accent' : 'hero-word'}
                        style={{ animationDelay: `${0.45 + (lineIndex * 3 + wordIndex) * 0.11}s, ${line.accent ? '2s' : '0s'}` }}
                    >
                        {word}
                      </span>
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p
            className="rise-in mt-8 max-w-xl text-sm font-light leading-[1.9] text-ivory/95 md:text-[0.9375rem]"
            style={{ animationDelay: '0.7s' }}
          >
            Discover thoughtfully crafted furniture designed to bring warmth, character, and
            timeless elegance into every space.
          </p>
          <div
            className="rise-in mt-10 flex flex-wrap items-center gap-4"
            style={{ animationDelay: '0.9s' }}
          >
            <a href="#collections" className="btn-light group">
              Explore Collections
              <ArrowRight
                size={15}
                className="transition-transform duration-500 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#story"
              className="group inline-flex items-center gap-3 px-2 py-4 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ivory"
            >
              Discover Our Story
              <span className="h-px w-8 bg-ivory/70 transition-all duration-500 group-hover:w-12" />
            </a>
          </div>
        </div>

        <a
          href="#intro"
          aria-label="Scroll to introduction"
          className="absolute bottom-8 right-6 hidden items-center gap-3 text-[0.6rem] uppercase tracking-[0.25em] text-ivory/85 transition-colors hover:text-ivory md:right-10 md:flex xl:right-16"
        >
          Scroll
          <span className="relative flex h-10 w-6 items-start justify-center rounded-full border border-ivory/50 pt-2">
            <span className="scroll-dot h-1.5 w-1.5 rounded-full bg-ivory" />
          </span>
        </a>
      </div>
    </section>
  )
}
