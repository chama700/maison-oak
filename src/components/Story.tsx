import { ArrowRight, Leaf, Hammer, Hourglass } from 'lucide-react'
import { useState } from 'react'
import { storyImage } from '../data/content'
import { Img } from './ui/Img'
import { Reveal } from './ui/Reveal'

const principles = [
  {
    icon: Hourglass,
    title: 'Design to last',
    text: 'We favour proportion over trend. A Maison Oak piece should look as right in twenty years as it does on delivery day.',
  },
  {
    icon: Leaf,
    title: 'Natural, honest materials',
    text: 'Solid timber, real stone and natural fibres — chosen for how they feel, and how beautifully they age.',
  },
  {
    icon: Hammer,
    title: 'Made with care',
    text: 'Small-batch production, traditional joinery and hand finishing, with every detail checked before it leaves the atelier.',
  },
]

export function Story() {
  const [open, setOpen] = useState(false)

  return (
    <section id="story" className="relative scroll-mt-20 bg-ivory">
      <div className="relative">
        <div className="relative h-[62svh] min-h-[26rem] w-full overflow-hidden bg-beige md:h-[78svh]">
          <Img
            id={storyImage.id}
            alt={storyImage.alt}
            widths={[800, 1280, 1920, 2600]}
            sizes="100vw"
            position="20% 62%"
            className="h-full w-full object-cover"
            style={{ scale: 1.24, transformOrigin: '18% 62%' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ivory/30 via-transparent to-transparent" aria-hidden="true" />
        </div>

        <div className="container-maison relative z-10 -mt-24 pb-24 md:-mt-40 lg:pb-32">
          <Reveal>
            <div className="grid gap-0 bg-ivory shadow-lift lg:grid-cols-12">
              <div className="p-8 md:p-14 lg:col-span-7 lg:p-20">
                <p className="eyebrow mb-6 flex items-center gap-4">
                  <span className="inline-block h-px w-10 bg-oak" />
                  Our story
                </p>
                <h2 className="display-title text-[clamp(2.3rem,4.4vw,4.2rem)] text-charcoal">
                  Creating Furniture That Feels <span className="text-walnut">Timeless.</span>
                </h2>
                <div className="body-copy mt-8 max-w-xl space-y-5 text-base">
                  <p>
                    Maison Oak began with a simple conviction: the rooms we live in shape the way we feel. Founded as a
                    small atelier devoted to natural materials and honest craft, we design furniture that is calm,
                    comfortable and made to be lived with.
                  </p>
                  <p>
                    Each collection is drawn by our design team and built by skilled makers who share our patience for
                    detail. We work with solid oak and walnut, hand-finish every edge, and build to last — so a piece
                    can move with you through the chapters of your life.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen((value) => !value)}
                  aria-expanded={open}
                  aria-controls="philosophy-panel"
                  className="btn-solid group mt-10"
                >
                  {open ? 'Close Our Philosophy' : 'Discover Our Philosophy'}
                  <ArrowRight
                    size={15}
                    className={`transition-transform duration-500 ${open ? 'rotate-90' : 'group-hover:translate-x-1'}`}
                  />
                </button>
              </div>

              <div className="grid grid-cols-3 divide-x divide-charcoal/10 bg-cream lg:col-span-5 lg:grid-cols-1 lg:divide-x-0 lg:divide-y">
                {[
                  ['2011', 'Founded in the atelier'],
                  ['400+', 'Homes furnished'],
                  ['10 yrs', 'Frame guarantee'],
                ].map(([value, label]) => (
                  <div key={value} className="flex flex-col justify-center p-6 md:p-10 lg:flex-1 lg:px-14 lg:py-12">
                    <p className="font-display text-[clamp(2rem,3.4vw,3.4rem)] font-light leading-none text-charcoal">
                      {value}
                    </p>
                    <p className="mt-3 text-xs text-taupe">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div
            id="philosophy-panel"
            className={`grid overflow-hidden transition-all duration-700 ease-out ${
              open ? 'mt-10 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
            }`}
            aria-hidden={!open}
          >
            <div className="min-h-0">
              <div className="grid gap-10 bg-cream p-8 md:grid-cols-3 md:p-14">
                {principles.map(({ icon: Icon, title, text }) => (
                  <div key={title}>
                    <Icon size={26} strokeWidth={1.2} className="text-walnut" />
                    <h3 className="mt-5 font-display text-2xl text-charcoal">{title}</h3>
                    <p className="body-copy mt-3 text-sm">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-6 text-[0.68rem] text-taupe">Maison Oak is a fictional brand created for portfolio demonstration.</p>
        </div>
      </div>
    </section>
  )
}
