import { Maximize2, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { fabricOptions, materialOptions, scenes } from '../data/content'
import { Img } from './ui/Img'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

const views = ['Wide', 'Detail', 'Material'] as const
type View = (typeof views)[number]

/**
 * A photographic product showcase — no fake 3D.
 * Choose a piece, an angle, a finish and a tone; the stage cross-fades smoothly.
 */
export function Visualizer() {
  const [sceneKey, setSceneKey] = useState(scenes[0].key)
  const [view, setView] = useState<View>('Wide')
  const [materialKey, setMaterialKey] = useState(materialOptions[0].key)
  const [fabricKey, setFabricKey] = useState(fabricOptions[0].key)

  const scene = scenes.find((s) => s.key === sceneKey)!
  const material = materialOptions.find((m) => m.key === materialKey)!
  const fabric = fabricOptions.find((f) => f.key === fabricKey)!

  return (
    <section id="visualizer" className="scroll-mt-20 bg-cream py-24 md:py-32 lg:py-40">
      <div className="container-maison">
        <SectionHeading
          align="center"
          eyebrow="Visualize"
          title={
            <>
              Imagine It. Visualize It.
              <br />
              <span className="text-walnut">Make It Yours.</span>
            </>
          }
          description="Explore each piece in its setting, look closer at the detail, and preview finishes before you commission."
        />

        <div className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Stage */}
          <Reveal className="lg:col-span-8">
            <div className="relative aspect-[4/5] overflow-hidden bg-beige shadow-soft sm:aspect-[5/4] lg:aspect-[16/12]">
              {scenes.map((item) => {
                const current = item.key === sceneKey
                return (
                  <div
                    key={item.key}
                    aria-hidden={!current}
                    className={`absolute inset-0 transition-opacity duration-[900ms] ease-out ${
                      current ? 'opacity-100' : 'pointer-events-none opacity-0'
                    }`}
                  >
                    <Img
                      id={item.image}
                      alt={item.alt}
                      sizes="(min-width: 1024px) 64vw, 100vw"
                      position={view === 'Detail' && current ? item.detail.origin : item.position}
                      className="h-full w-full object-cover"
                      style={{
                        transition: 'opacity 0.7s ease-out, transform 1.5s cubic-bezier(0.22, 1, 0.36, 1)',
                        transform: view === 'Detail' && current ? `scale(${item.detail.scale})` : 'scale(1)',
                        transformOrigin: item.detail.origin,
                      }}
                    />
                  </div>
                )
              })}

              {/* Material view */}
              <div
                aria-hidden={view !== 'Material'}
                className={`absolute inset-0 transition-opacity duration-[900ms] ease-out ${
                  view === 'Material' ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <Img
                  key={material.key}
                  id={material.image}
                  alt={`Close-up of ${material.name}`}
                  sizes="(min-width: 1024px) 64vw, 100vw"
                  position={material.position}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Tone preview — a soft wash of the chosen fabric colour */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-all duration-700"
                style={{
                  backgroundColor: fabric.color,
                  mixBlendMode: 'soft-light',
                  opacity: view === 'Material' ? 0 : 0.55,
                }}
              />

              {/* Overlay chrome */}
              <div className="absolute left-4 top-4 flex items-center gap-2 bg-ivory/90 px-3.5 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-charcoal backdrop-blur-sm md:left-6 md:top-6">
                <Sparkles size={12} strokeWidth={1.8} className="text-walnut" />
                {view === 'Material' ? material.name : scene.piece}
              </div>

              <div
                className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 md:inset-x-6 md:bottom-6"
              >
                <div role="tablist" aria-label="Viewing angle" className="flex bg-ivory/90 p-1 backdrop-blur-sm">
                  {views.map((name) => (
                    <button
                      key={name}
                      type="button"
                      role="tab"
                      aria-selected={view === name}
                      onClick={() => setView(name)}
                      className={`px-4 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                        view === name ? 'bg-charcoal text-ivory' : 'text-charcoal hover:bg-cream'
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
                <span className="hidden items-center gap-2 bg-ivory/90 px-3.5 py-2.5 text-[0.62rem] uppercase tracking-[0.16em] text-taupe backdrop-blur-sm sm:flex">
                  <Maximize2 size={12} strokeWidth={1.6} />
                  Tone preview is illustrative
                </span>
              </div>
            </div>

            {/* Piece thumbnails */}
            <div role="tablist" aria-label="Choose a piece" className="mt-4 grid grid-cols-4 gap-3">
              {scenes.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={item.key === sceneKey}
                  onClick={() => {
                    setSceneKey(item.key)
                    if (view === 'Material') setView('Wide')
                  }}
                  className={`group relative aspect-[4/3] overflow-hidden bg-beige transition-all duration-500 ${
                    item.key === sceneKey ? 'ring-1 ring-charcoal ring-offset-4 ring-offset-cream' : 'opacity-75 hover:opacity-100'
                  }`}
                  aria-label={item.piece}
                >
                  <Img
                    id={item.image}
                    alt=""
                    widths={[300, 600]}
                    sizes="(min-width: 1024px) 16vw, 25vw"
                    position={item.position}
                    className="image-zoom h-full w-full object-cover"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/50 to-transparent px-2 pb-2 pt-6 text-left text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-ivory">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>

          {/* Controls */}
          <Reveal delay={150} className="lg:col-span-4">
            <div className="space-y-10 lg:pt-4">
              <div>
                <p className="eyebrow mb-4">
                  Material — <span className="text-charcoal">{material.name}</span>
                </p>
                <div role="radiogroup" aria-label="Material" className="flex gap-3">
                  {materialOptions.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      role="radio"
                      aria-checked={item.key === materialKey}
                      aria-label={item.name}
                      title={item.name}
                      onClick={() => {
                        setMaterialKey(item.key)
                        setView('Material')
                      }}
                      className={`relative h-16 w-16 overflow-hidden rounded-full bg-beige transition-all duration-300 ${
                        item.key === materialKey
                          ? 'ring-1 ring-charcoal ring-offset-[4px] ring-offset-cream'
                          : 'ring-1 ring-charcoal/15 hover:ring-charcoal/50'
                      }`}
                    >
                      <Img
                        id={item.image}
                        alt=""
                        widths={[160, 320]}
                        sizes="64px"
                        position={item.position}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-taupe">{material.note}</p>
              </div>

              <div>
                <p className="eyebrow mb-4">
                  Colour — <span className="text-charcoal">{fabric.name}</span>
                </p>
                <div role="radiogroup" aria-label="Colour" className="flex gap-3">
                  {fabricOptions.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      role="radio"
                      aria-checked={item.key === fabricKey}
                      aria-label={item.name}
                      title={item.name}
                      onClick={() => {
                        setFabricKey(item.key)
                        if (view === 'Material') setView('Wide')
                      }}
                      className={`h-12 w-12 rounded-full transition-all duration-300 ${
                        item.key === fabricKey
                          ? 'ring-1 ring-charcoal ring-offset-[4px] ring-offset-cream'
                          : 'ring-1 ring-charcoal/15 hover:ring-charcoal/50'
                      }`}
                      style={{ backgroundColor: item.color }}
                    />
                  ))}
                </div>
              </div>

              <div className="border-t border-charcoal/15 pt-8">
                <p className="eyebrow mb-3">Selected</p>
                <p className="font-display text-3xl font-light text-charcoal">{scene.piece}</p>
                <p className="mt-2 text-sm text-taupe">
                  {material.name} · {fabric.name}
                </p>
                <a href="#configurator" className="link-underline mt-7">
                  Configure this piece
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
