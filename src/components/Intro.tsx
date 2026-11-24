import { ArrowRight } from 'lucide-react'
import { introImage } from '../data/content'
import { Img } from './ui/Img'
import { Reveal } from './ui/Reveal'

const pillars = [
  { value: '100%', label: 'Solid, responsibly sourced timber' },
  { value: '10 yrs', label: 'Guarantee on every frame' },
  { value: '1 : 1', label: 'Made to order, in small batches' },
]

export function Intro() {
  return (
    <section id="intro" className="relative overflow-hidden bg-ivory py-24 md:py-32 lg:py-40">
      <div className="container-maison grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6 lg:pr-10 xl:col-span-5 xl:col-start-1">
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-4">
              <span className="inline-block h-px w-10 bg-oak" />
              Our philosophy
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display-title text-[clamp(2.5rem,5vw,4.6rem)] text-charcoal">
              Where Design Meets{' '}
              <span className="text-walnut">Everyday Living.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="body-copy mt-8 max-w-lg text-base">
              At Maison Oak, we believe furniture should be more than beautiful. It should tell a
              story, create comfort, and become part of the moments that matter.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-charcoal/10 pt-8">
              {pillars.map((pillar) => (
                <div key={pillar.value}>
                  <dt className="font-display text-[clamp(1.7rem,2.6vw,2.5rem)] font-light leading-none text-charcoal">
                    {pillar.value}
                  </dt>
                  <dd className="mt-3 text-[0.7rem] leading-relaxed text-taupe">{pillar.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={320}>
            <a href="#story" className="link-underline mt-12">
              Our approach to making
              <ArrowRight size={14} />
            </a>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6 lg:col-start-7 xl:col-span-6 xl:col-start-7">
          <Reveal delay={120}>
            <div className="relative mx-auto max-w-[34rem] lg:ml-auto lg:mr-0">
              {/* offset oak frame */}
              <div
                className="absolute -bottom-5 -left-5 hidden h-full w-full border border-oak/60 md:block"
                aria-hidden="true"
              />
              <div className="group relative aspect-[4/5] overflow-hidden bg-beige shadow-soft">
                <Img
                  id={introImage.id}
                  alt={introImage.alt}
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  position="50% 55%"
                  className="image-zoom h-full w-full object-cover"
                />
              </div>
              <p className="mt-8 flex items-center justify-end gap-4 text-right font-display text-lg text-walnut md:text-xl">
                <span className="hidden h-px w-14 bg-oak sm:inline-block" />
                Thoughtfully Made. Naturally Inspired.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
