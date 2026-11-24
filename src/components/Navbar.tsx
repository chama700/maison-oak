import { ArrowRight, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { formatPrice, products } from '../data/content'
import { useToast } from '../context/ToastContext'
import { useShop } from '../context/ShopContext'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'Living', href: '#collection-living' },
  { label: 'Bedroom', href: '#collection-bedroom' },
  { label: 'Dining', href: '#collection-dining' },
  { label: 'Our Story', href: '#story' },
]

export function Navbar() {
  const { notify } = useToast()
  const { bagCount, wishlist, openQuickView } = useShop()
  const [active, setActive] = useState('#home')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])


  useEffect(() => {
    // DOM-ordered sections → which nav link (if any) they belong to
    const map: [string, string][] = [
      ['home', '#home'],
      ['intro', ''],
      ['collections', '#collections'],
      ['collection-living', '#collection-living'],
      ['collection-bedroom', '#collection-bedroom'],
      ['collection-dining', '#collection-dining'],
      ['collection-office', '#collections'],
      ['products', ''],
      ['story', '#story'],
      ['testimonials', ''],
    ]
    const onScroll = () => {
      const probe = window.scrollY + window.innerHeight * 0.4
      let current = '#home'
      for (const [id, link] of map) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top + window.scrollY <= probe) current = link
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setSearchOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const lock = menuOpen || searchOpen
    document.body.style.overflow = lock ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen, searchOpen])

  const results = query.trim()
    ? products.filter(
        (product) =>
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.material.toLowerCase().includes(query.toLowerCase()),
      )
    : []

  const openProduct = (id: string) => {
    setSearchOpen(false)
    setQuery('')
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
    window.setTimeout(() => openQuickView(id), 650)
  }

  const solid = scrolled || menuOpen || searchOpen

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? 'border-b border-charcoal/10 bg-ivory/95 text-charcoal backdrop-blur-md shadow-[0_8px_30px_-24px_rgba(56,52,47,0.6)]'
            : 'bg-transparent text-ivory'
        }`}
      >
        <div className="container-maison flex h-[4.75rem] items-center justify-between gap-6 md:h-[5.5rem]">
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="group relative z-10 shrink-0 font-display text-[1.4rem] font-medium tracking-[0.13em] md:text-[1.55rem]"
            aria-label="Maison Oak, back to top"
          >
            MAISON<span className="mx-[0.18em] font-light text-oak">OAK</span>
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-current transition-all duration-500 group-hover:w-full" />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-current={active === link.href ? 'true' : undefined}
                className="group relative py-2 text-[0.6875rem] font-medium uppercase tracking-[0.16em] transition-colors duration-300 hover:text-oak"
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 h-px bg-oak transition-all duration-500 group-hover:w-full ${
                    active === link.href ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="relative z-10 flex shrink-0 items-center gap-4 md:gap-5">
            <button
              type="button"
              aria-label="Search products"
              onClick={() => {
                setSearchOpen(true)
                setMenuOpen(false)
              }}
              className="transition-colors duration-300 hover:text-oak"
            >
              <Search size={18} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Account, demonstration only"
              onClick={() =>
                notify(
                  wishlist.length > 0
                    ? `You have ${wishlist.length} saved piece${wishlist.length > 1 ? 's' : ''}. Accounts are part of a full store build.`
                    : 'Account features are part of a full store build — this is a portfolio demo.',
                )
              }
              className="hidden transition-colors duration-300 hover:text-oak sm:block"
            >
              <UserRound size={18} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label={`Shopping bag, ${bagCount} items (demonstration only)`}
              onClick={() =>
                notify(
                  bagCount === 0
                    ? 'Your bag is empty. Add a piece from the collection to begin.'
                    : `${bagCount} piece${bagCount > 1 ? 's' : ''} in your bag. Checkout is not part of this demonstration.`,
                )
              }
              className="relative transition-colors duration-300 hover:text-oak"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              <span
                key={bagCount}
                className={`absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-oak text-[0.55rem] font-semibold text-white transition-transform duration-500 ${
                  bagCount > 0 ? 'scale-100' : 'scale-90 opacity-80'
                }`}
              >
                {bagCount}
              </span>
            </button>
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="transition-colors duration-300 hover:text-oak lg:hidden"
            >
              {menuOpen ? <X size={21} strokeWidth={1.5} /> : <Menu size={21} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Search panel */}
      <div
        className={`fixed inset-0 z-40 bg-charcoal/20 backdrop-blur-sm transition-opacity duration-400 ${
          searchOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setSearchOpen(false)}
        aria-hidden={!searchOpen}
      >
        <div
          className="bg-ivory px-6 pb-10 pt-32 shadow-soft md:px-12 md:pb-14 md:pt-40"
          onClick={(event) => event.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label="Search the collection"
        >
          <div className="container-maison">
            <div className="flex items-center gap-4 border-b border-charcoal/20 pb-4">
              <Search size={22} strokeWidth={1.4} className="text-taupe" />
              <input
                autoFocus={searchOpen}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search the collection…"
                aria-label="Search the collection"
                className="w-full bg-transparent font-display text-2xl text-charcoal outline-none placeholder:text-taupe/60 md:text-4xl"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
                className="text-taupe transition-colors hover:text-charcoal"
              >
                <X size={22} strokeWidth={1.4} />
              </button>
            </div>
            <div className="mt-8 max-h-[40vh] overflow-y-auto">
              {query.trim() === '' ? (
                <p className="eyebrow">Try “Oslo”, “walnut” or “linen”</p>
              ) : results.length === 0 ? (
                <p className="body-copy">No pieces found. Explore the full collection instead.</p>
              ) : (
                <ul className="divide-y divide-charcoal/10">
                  {results.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        onClick={() => openProduct(product.id)}
                        className="group flex w-full items-center justify-between gap-4 py-4 text-left"
                      >
                        <span>
                          <span className="block font-display text-xl text-charcoal">{product.name}</span>
                          <span className="text-xs text-taupe">{product.material}</span>
                        </span>
                        <span className="flex items-center gap-4 text-xs text-taupe">
                          From {formatPrice(product.price)}
                          <ArrowRight
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 overflow-y-auto bg-ivory transition-[opacity,visibility] duration-500 lg:hidden ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="container-maison flex min-h-full flex-col justify-center pb-16 pt-28">
          <nav aria-label="Mobile" className="flex flex-col">
            {navLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-baseline justify-between border-b border-charcoal/10 py-5 transition-colors duration-300 hover:text-oak"
              >
                <span className="font-display text-[clamp(2.3rem,10vw,3.6rem)] leading-tight">
                  {link.label}
                </span>
                <span className="text-[0.65rem] tracking-widest text-taupe">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>
          <div className="mt-12 flex flex-col gap-3 text-xs uppercase tracking-[0.18em] text-taupe">
            <a href="#newsletter" onClick={() => setMenuOpen(false)}>Newsletter</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Custom requests</a>
            <a href="mailto:hello@maisonoak.example">hello@maisonoak.example</a>
          </div>
        </div>
      </div>
    </>
  )
}
