import { Eye, Heart } from 'lucide-react'
import { useState } from 'react'
import { useShop } from '../context/ShopContext'
import { formatPrice, products, type Product } from '../data/content'
import { QuickView } from './QuickView'
import { Img } from './ui/Img'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'
import { Swatches } from './ui/Swatches'

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { wishlist, toggleWishlist, openQuickView } = useShop()
  const [swatch, setSwatch] = useState(0)
  const saved = wishlist.includes(product.id)

  return (
    <Reveal delay={(index % 3) * 100}>
      <article className="group">
        <div className="warm-grade relative aspect-[4/5] overflow-hidden bg-cream">
          <button
            type="button"
            onClick={() => openQuickView(product.id)}
            aria-label={`Quick view: ${product.name}`}
            className="absolute inset-0 block h-full w-full"
          >
            <Img
              id={product.image}
              alt={product.alt}
              position={product.position}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
              className="image-zoom h-full w-full object-cover"
              style={product.crop ? { scale: product.crop.scale, transformOrigin: product.crop.origin } : undefined}
            />
          </button>

          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-pressed={saved}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-ivory/90 text-charcoal backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white"
          >
            <Heart
              size={18}
              strokeWidth={1.5}
              className={`transition-all duration-300 ${saved ? 'scale-110 fill-walnut text-walnut' : ''}`}
            />
          </button>

          <span className="pointer-events-none absolute left-4 top-4 z-10 bg-ivory/90 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-taupe backdrop-blur-sm">
            {product.category}
          </span>

          <button
            type="button"
            onClick={() => openQuickView(product.id)}
            tabIndex={-1}
            aria-hidden="true"
            className="absolute inset-x-4 bottom-4 z-10 flex items-center justify-center gap-3 bg-ivory/95 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-charcoal backdrop-blur-sm transition-all duration-500 hover:bg-white lg:translate-y-[130%] lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100"
          >
            <Eye size={15} strokeWidth={1.5} />
            Quick View
          </button>
        </div>

        <div className="mt-6">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-[1.7rem] font-normal leading-tight text-charcoal">
              {product.name}
            </h3>
            <p className="whitespace-nowrap text-sm font-medium text-charcoal">
              <span className="mr-1.5 text-[0.65rem] font-normal uppercase tracking-[0.14em] text-taupe">
                From
              </span>
              {formatPrice(product.price)}
            </p>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-taupe">{product.material}</p>
          <div className="mt-5 flex items-center justify-between gap-4">
            <Swatches
              swatches={product.swatches}
              selected={swatch}
              onSelect={setSwatch}
              label={`${product.name} finish`}
            />
            <span className="text-[0.65rem] uppercase tracking-[0.14em] text-taupe" aria-live="polite">
              {product.swatches[swatch].name}
            </span>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function Products() {
  return (
    <section id="products" className="scroll-mt-20 bg-ivory py-24 md:py-32 lg:py-40">
      <div className="container-maison">
        <div className="mb-16 flex flex-col gap-8 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured pieces"
            title={
              <>
                Pieces <span className="text-walnut">Worth Keeping.</span>
              </>
            }
            description="Discover our selection of timeless furniture, designed to elevate the everyday."
          />
          <Reveal delay={200}>
            <p className="max-w-[16rem] text-[0.7rem] leading-relaxed text-taupe">
              Demonstration products and prices, created for this portfolio presentation.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-20">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
      <QuickView />
    </section>
  )
}
