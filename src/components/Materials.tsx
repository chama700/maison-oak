import { craftImages } from '../data/content'
import { Img } from './ui/Img'
import { Reveal } from './ui/Reveal'

function Caption({ index, title, text }: { index: string; title: string; text: string }) {
  return (
    <div className="mt-5">
      <p className="flex items-baseline gap-3">
        <span className="font-display text-sm text-walnut">{index}</span>
        <span className="font-display text-2xl font-light text-charcoal">{title}</span>
      </p>
      <p className="body-copy mt-2 max-w-xs text-[0.8125rem]">{text}</p>
    </div>
  )
}

export function Materials() {
  return (
    <section id="materials" className="scroll-mt-20 bg-ivory py-24 md:py-32 lg:py-40">
      <div className="container-maison">
        {/* Lead: oak + story */}
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <figure className="group relative overflow-hidden bg-beige">
              <div className="aspect-[4/3] md:aspect-[16/11]">
                <Img
                  id={craftImages.oak.id}
                  alt={craftImages.oak.alt}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  position="50% 45%"
                  className="image-zoom h-full w-full object-cover"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/60 via-charcoal/20 to-transparent p-6 pt-24 text-ivory md:p-10 md:pt-32">
                <p className="eyebrow mb-3 text-ivory/80">01 · Solid timber</p>
                <p className="font-display text-3xl font-light md:text-5xl">Natural European Oak</p>
                <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-ivory/90">
                  Chosen board by board for colour and grain, then hand-oiled so the wood stays warm to the touch.
                </p>
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-5 lg:pb-6">
            <Reveal>
              <p className="eyebrow mb-5 flex items-center gap-4">
                <span className="inline-block h-px w-10 bg-oak" />
                Materials &amp; craftsmanship
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display-title text-[clamp(2.4rem,4.6vw,4.4rem)] text-charcoal">
                Beauty in <span className="text-walnut">Every Detail.</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="body-copy mt-7 max-w-md">
                We begin with a short list of honest materials: solid oak and walnut, mill-woven bouclé and linen, honed
                stone. Each is selected for how it looks on day one and how gracefully it ages over the next twenty years.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <ul className="mt-8 space-y-3 text-sm text-charcoal">
                {[
                  'Responsibly sourced, kiln-dried hardwood',
                  'Traditional joinery — no shortcuts, no flat-pack',
                  'Natural oils and waxes, never heavy lacquers',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-4">
                    <span className="h-px w-6 bg-oak" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Detail grid */}
        <div className="mt-20 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          <Reveal>
            <div className="warm-grade group overflow-hidden bg-beige">
              <Img
                id={craftImages.walnut.id}
                alt={craftImages.walnut.alt}
                sizes="(min-width: 1024px) 24vw, 50vw"
                position="75% 30%"
                className="image-zoom aspect-[3/4] w-full object-cover"
              />
            </div>
            <Caption index="02" title="American Walnut" text="Deep, chocolate heartwood with flowing, fine figure." />
          </Reveal>

          <Reveal delay={100} className="lg:mt-20">
            <div className="warm-grade group overflow-hidden bg-beige">
              <Img
                id={craftImages.boucle.id}
                alt={craftImages.boucle.alt}
                sizes="(min-width: 1024px) 24vw, 50vw"
                position="50% 50%"
                className="image-zoom aspect-[4/5] w-full object-cover"
              />
            </div>
            <Caption index="03" title="Bouclé" text="Looped, tactile and cloud-soft, woven in small batches." />
          </Reveal>

          <Reveal delay={200}>
            <div className="warm-grade group overflow-hidden bg-beige">
              <Img
                id={craftImages.linen.id}
                alt={craftImages.linen.alt}
                sizes="(min-width: 1024px) 24vw, 50vw"
                position="50% 50%"
                className="image-zoom aspect-[3/4] w-full object-cover"
              />
            </div>
            <Caption index="04" title="Belgian Linen" text="Breathable, relaxed and lovelier with every wash." />
          </Reveal>

          <Reveal delay={300} className="lg:mt-20">
            <div className="warm-grade group overflow-hidden bg-beige">
              <Img
                id={craftImages.stone.id}
                alt={craftImages.stone.alt}
                sizes="(min-width: 1024px) 24vw, 50vw"
                position="50% 50%"
                className="image-zoom aspect-[4/5] w-full object-cover"
              />
            </div>
            <Caption index="05" title="Natural Stone" text="Honed travertine, beautifully imperfect — no two alike." />
          </Reveal>
        </div>

        {/* Craft band */}
        <div className="mt-24 grid items-center gap-10 bg-cream lg:mt-32 lg:grid-cols-12 lg:gap-0">
          <Reveal className="lg:col-span-6">
            <div className="group overflow-hidden">
              <Img
                id={craftImages.hands.id}
                alt={craftImages.hands.alt}
                sizes="(min-width: 1024px) 50vw, 100vw"
                position="50% 55%"
                className="image-zoom aspect-[4/3] w-full object-cover lg:aspect-[5/4]"
              />
            </div>
          </Reveal>
          <div className="px-6 pb-12 md:px-12 lg:col-span-5 lg:col-start-8 lg:px-0 lg:py-16">
            <Reveal>
              <p className="eyebrow mb-5">06 · Handcrafted details</p>
              <h3 className="font-display text-[clamp(2rem,3.4vw,3.2rem)] font-light leading-tight text-charcoal">
                Made by hand, <span className="text-walnut">finished by feel.</span>
              </h3>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-copy mt-6 max-w-md">
                Every edge is softened by hand and every joint is checked against the light. It is the small, quiet
                decisions — the ones you may never consciously notice — that make a piece feel right in your home.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <div className="mt-8 flex items-center gap-5">
                <div className="h-20 w-20 shrink-0 overflow-hidden bg-beige">
                  <Img
                    id={craftImages.hands2.id}
                    alt={craftImages.hands2.alt}
                    widths={[240, 480]}
                    sizes="80px"
                    position="50% 50%"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="max-w-[16rem] text-xs leading-relaxed text-taupe">
                  Measured twice, planed once — each piece carries its maker’s mark on the underside.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
