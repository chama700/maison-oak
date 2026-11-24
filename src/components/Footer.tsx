import { Mail, MapPin, Phone } from 'lucide-react'
import { siteConfig } from '../data/content'
import { InstagramIcon, PinterestIcon } from './ui/BrandIcons'
import { useToast } from '../context/ToastContext'

const shop = [
  { label: 'Living Room', href: '#collection-living' },
  { label: 'Bedroom', href: '#collection-bedroom' },
  { label: 'Dining Room', href: '#collection-dining' },
  { label: 'Home Office', href: '#collection-office' },
  { label: 'Custom Furniture', href: '#configurator' },
]

const about = [
  { label: 'Our Story', href: '#story' },
  { label: 'Materials & Craft', href: '#materials' },
  { label: 'Inspiration', href: '#inspiration' },
  { label: 'Testimonials', href: '#testimonials' },
]

const YEAR = new Date().getFullYear()

export function Footer() {
  const { notify } = useToast()
  const support = ['Delivery & Returns', 'Care Guide', 'Trade Programme', 'FAQ']

  return (
    <footer className="bg-cream text-charcoal">
      <div className="container-maison pb-10 pt-20 md:pt-24">
        <div className="grid gap-14 border-b border-charcoal/10 pb-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <a href="#home" className="font-display text-3xl font-medium tracking-[0.13em]" aria-label="Maison Oak, back to top">
              MAISON<span className="mx-[0.18em] font-light text-oak">OAK</span>
            </a>
            <p className="mt-5 max-w-xs font-display text-xl font-light leading-snug text-walnut">
              {siteConfig.tagline}
            </p>
            <div className="mt-8 flex items-center gap-3">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Maison Oak on Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory"
              >
                <InstagramIcon />
              </a>
              <a
                href={siteConfig.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Maison Oak on Pinterest"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory"
              >
                <PinterestIcon />
              </a>
            </div>
          </div>

          <nav aria-label="Shop" className="lg:col-span-2">
            <h3 className="eyebrow mb-6">Shop</h3>
            <ul className="space-y-3.5 text-sm">
              {shop.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-charcoal/85 transition-colors hover:text-walnut">{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="About" className="lg:col-span-2">
            <h3 className="eyebrow mb-6">About</h3>
            <ul className="space-y-3.5 text-sm">
              {about.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-charcoal/85 transition-colors hover:text-walnut">{item.label}</a>
                </li>
              ))}
              <li>
                <a href="#newsletter" className="text-charcoal/85 transition-colors hover:text-walnut">Newsletter</a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Customer support" className="lg:col-span-2">
            <h3 className="eyebrow mb-6">Support</h3>
            <ul className="space-y-3.5 text-sm">
              {support.map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => notify(`${label} — page available in the full website build.`)}
                    className="text-left text-charcoal/85 transition-colors hover:text-walnut"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="eyebrow mb-6">Contact</h3>
            <ul className="space-y-4 text-sm text-charcoal/85">
              <li className="flex gap-3">
                <Mail size={15} strokeWidth={1.5} className="mt-0.5 shrink-0 text-walnut" />
                <a href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-walnut">{siteConfig.email}</a>
              </li>
              <li className="flex gap-3">
                <Phone size={15} strokeWidth={1.5} className="mt-0.5 shrink-0 text-walnut" />
                {siteConfig.phone}
              </li>
              <li className="flex gap-3">
                <MapPin size={15} strokeWidth={1.5} className="mt-0.5 shrink-0 text-walnut" />
                <span className="text-xs leading-relaxed">{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs text-taupe md:flex-row md:items-center md:justify-between">
          <p>© {YEAR} Maison Oak. Fictional brand — portfolio demonstration.</p>
          <p>
            Photography via{' '}
            <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer" className="underline decoration-oak underline-offset-4 hover:text-charcoal">
              Pexels
            </a>
            . Prices and products are fictional.
          </p>
        </div>
      </div>
    </footer>
  )
}
