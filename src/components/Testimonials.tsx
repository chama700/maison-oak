import { testimonials } from '../data/content'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 bg-cream py-24 md:py-32">
      <div className="container-maison">
        <SectionHeading
          align="center"
          eyebrow="Kind words"
          title={
            <>
              Loved in <span className="text-walnut">real homes.</span>
            </>
          }
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3 lg:gap-8">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 120}>
              <figure className="relative flex h-full flex-col bg-ivory p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-soft md:p-10">
                <span className="font-display text-7xl leading-none text-oak/70" aria-hidden="true">
                  “
                </span>
                <blockquote className="-mt-3 flex-1 font-display text-[1.35rem] font-light leading-[1.5] text-charcoal">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-4 border-t border-charcoal/10 pt-6">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-beige font-display text-lg text-walnut"
                  >
                    {item.name[0]}
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-charcoal">{item.name}</span>
                    <span className="block text-xs text-taupe">{item.role}</span>
                  </span>
                </figcaption>
                <span className="mt-5 text-[0.6rem] uppercase tracking-[0.2em] text-taupe/80">{item.place}</span>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-center text-[0.68rem] text-taupe">
          Sample testimonials written for portfolio demonstration — not verified customer reviews.
        </p>
      </div>
    </section>
  )
}
