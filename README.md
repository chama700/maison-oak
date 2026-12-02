# MAISON OAK — Premium Furniture & Interior Design (portfolio demo)

> **© 2026 Chaymae Belamkadem (CraftCode) — All rights reserved.**
> This code is shared for portfolio viewing only. Copying, reuse, modification or redistribution is not permitted without written permission — see [LICENSE](LICENSE).
> Live demo: https://maison-oak-craftcode.netlify.app · Portfolio: https://chaymae-bela-portfolio.netlify.app


A static, frontend-only landing page for a fictional luxury furniture brand: *"Designed for Living. Crafted to Last."*
Built to be shown to furniture makers, interior studios and retailers as a website proposal.

**Stack:** React 19 · Vite · TypeScript · Tailwind CSS v4 · lucide-react. No backend, database or payments.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run lint
```

## Sections

Hero · Introduction · Shop by Collection (asymmetric editorial grid) · Featured Products (quick view, wishlist,
swatches) · Custom Furniture Configurator (live illustration, summary, indicative price) · Materials & Craftsmanship ·
Visualizer (photographic showcase: piece / angle / material / colour) · Inspiration gallery (masonry, filters, lightbox) ·
Brand Story · Testimonials · Newsletter · Contact & custom request · Footer.

## Make it a real client's site

Everything business-specific is in **`src/data/content.ts`**:

- `siteConfig` — email, phone, WhatsApp number (`whatsappNumber`, digits only), address, opening hours, Instagram and
  Pinterest URLs. All are placeholders (`hello@maisonoak.example`, `00000000000`, …).
- `products`, `collections`, `testimonials`, `materialOptions`, `fabricOptions` — names, prices, copy and finishes.
- The brand palette lives in `src/index.css` under `@theme` (Warm Ivory `#F7F4EE`, Soft Cream `#EDE5D9`,
  Warm Beige `#E8DFD3`, Warm Charcoal `#38342F`, Muted Taupe `#817568`, Natural Oak `#B89B7B`, Warm Brown `#95816D`).

## Photography

All imagery is hosted by **Pexels** and used under the [Pexels License](https://www.pexels.com/license/) (free for
commercial use, no attribution required — credited in the footer anyway). Every photo ID in `content.ts` was fetched,
checked at 2,200 px+ on its long edge and reviewed by eye for relevance; images use responsive `srcset`, lazy loading
below the fold, a high-priority preload for the hero, and a warm neutral fallback if a source ever fails to load.

Before launching for a real client, replace them with the client's own product photography (swap the numeric IDs in
`content.ts`, or point `px()` at your own CDN).

Honest notes on the imagery:

- The Visualizer is a photographic showcase, **not** a 3D viewer. "Detail" is a true close crop of the same photograph,
  and the tone selector is a labelled, illustrative wash.
- Some product shots are lifestyle photographs rather than white-background packshots; a real catalogue would use the
  client's own studio images.
- Brand, products, prices, testimonials, statistics and dates are **fictional** and labelled as demonstration content.

## Behaviour (all frontend state, nothing is sent anywhere)

- Navigation: transparent over the hero → ivory on scroll, scroll-spy underline, full-screen mobile menu, product search.
- Wishlist, bag counter, toasts, quick-view dialog (focus-trapped, Esc to close).
- Configurator → "Request Custom Design" pre-fills the contact form with the chosen configuration.
- Newsletter and contact forms: client-side validation, inline errors, focus to first error, demo success states.
- Accessibility: semantic landmarks, skip link, labelled controls, `aria-live` feedback, visible focus,
  `prefers-reduced-motion` respected.
