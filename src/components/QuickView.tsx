import { Heart, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { useShop } from '../context/ShopContext'
import { formatPrice, type Product } from '../data/content'
import { useDialog } from '../hooks/useDialog'
import { Img } from './ui/Img'
import { Swatches } from './ui/Swatches'

const views = ['Overview', 'Detail', 'Material'] as const
type View = (typeof views)[number]

export function QuickView() {
  const { quickView } = useShop()
  // keyed so view/finish state resets whenever a different product opens
  return quickView ? <QuickViewBody key={quickView.id} product={quickView} /> : null
}

function QuickViewBody({ product }: { product: Product }) {
  const { closeQuickView, addToBag, toggleWishlist, wishlist } = useShop()
  const [view, setView] = useState<View>('Overview')
  const [swatch, setSwatch] = useState(0)
  const dialogRef = useDialog<HTMLDivElement>(true, closeQuickView)
  const saved = wishlist.includes(product.id)

  return (
    <div
      className="fade-in fixed inset-0 z-[70] flex items-end justify-center bg-charcoal/35 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeQuickView()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quickview-title"
        tabIndex={-1}
        className="modal-in relative grid max-h-[94svh] w-full max-w-5xl overflow-y-auto bg-ivory shadow-lift outline-none md:grid-cols-2"
      >
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-ivory/90 text-charcoal transition-colors hover:bg-white"
        >
          <X size={18} strokeWidth={1.5} />
        </button>

        {/* Media */}
        <div className="bg-cream">
          <div className="warm-grade relative aspect-[4/4.4] overflow-hidden md:aspect-auto md:h-full md:min-h-[34rem]">
            {views.map((name) => (
              <div
                key={name}
                aria-hidden={view !== name}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  view === name ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                {name === 'Material' ? (
                  <Img
                    id={product.materialImage}
                    alt={`Close-up of ${product.materialLabel}`}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Img
                    id={product.image}
                    alt={product.alt}
                    position={name === 'Detail' ? product.detail.origin : product.position}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-full w-full object-cover"
                    style={{
                      transition: 'opacity 0.7s ease-out, transform 1.4s cubic-bezier(0.22, 1, 0.36, 1)',
                      transform: name === 'Detail' && view === 'Detail' ? `scale(${product.detail.scale})` : 'scale(1)',
                      transformOrigin: product.detail.origin,
                    }}
                  />
                )}
              </div>
            ))}
            <div
              className="absolute inset-x-0 bottom-0 flex justify-center gap-1 bg-gradient-to-t from-ivory/70 to-transparent p-4 pt-10"
              role="tablist"
              aria-label="Product views"
            >
              {views.map((name) => (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={view === name}
                  onClick={() => setView(name)}
                  className={`px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                    view === name ? 'bg-charcoal text-ivory' : 'bg-ivory/85 text-charcoal hover:bg-white'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col p-7 sm:p-10 lg:p-12">
          <p className="eyebrow">{product.category}</p>
          <h2 id="quickview-title" className="mt-3 font-display text-4xl font-light leading-tight text-charcoal md:text-5xl">
            {product.name}
          </h2>
          <p className="mt-3 text-lg text-charcoal">
            <span className="mr-2 text-[0.7rem] uppercase tracking-[0.16em] text-taupe">From</span>
            {formatPrice(product.price)}
          </p>
          <p className="body-copy mt-6">{product.description}</p>

          <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-charcoal/10 py-6 text-xs">
            <div>
              <dt className="eyebrow mb-2">Materials</dt>
              <dd className="leading-relaxed text-charcoal">{product.material}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">Dimensions</dt>
              <dd className="leading-relaxed text-charcoal">{product.dimensions}</dd>
            </div>
          </dl>

          <div className="mt-8">
            <p className="eyebrow mb-4">
              Finish — <span className="text-charcoal">{product.swatches[swatch].name}</span>
            </p>
            <Swatches
              swatches={product.swatches}
              selected={swatch}
              onSelect={setSwatch}
              label="Finish"
              size="md"
            />
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className="btn-solid flex-1"
              onClick={() => {
                addToBag(product, product.swatches[swatch].name)
                closeQuickView()
              }}
            >
              <ShoppingBag size={15} strokeWidth={1.6} />
              Add to Bag
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-pressed={saved}
              className="btn-outline sm:w-auto"
            >
              <Heart size={15} strokeWidth={1.6} className={saved ? 'fill-walnut text-walnut' : ''} />
              {saved ? 'Saved' : 'Wishlist'}
            </button>
          </div>
          <p className="mt-6 text-[0.68rem] leading-relaxed text-taupe">
            Demonstration piece. Complimentary design consultation and made-to-order lead times of 8–12 weeks apply to real
            commissions.
          </p>
        </div>
      </div>
    </div>
  )
}
