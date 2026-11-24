import { useCallback, useState } from 'react'
import { Collections } from './components/Collections'
import { Configurator, type ConfigRequest } from './components/Configurator'
import { Contact, type ContactPrefill } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Inspiration } from './components/Inspiration'
import { Intro } from './components/Intro'
import { Materials } from './components/Materials'
import { Navbar } from './components/Navbar'
import { Newsletter } from './components/Newsletter'
import { Products } from './components/Products'
import { Story } from './components/Story'
import { Testimonials } from './components/Testimonials'
import { Visualizer } from './components/Visualizer'
import { ShopProvider } from './context/ShopContext'
import { ToastProvider, useToast } from './context/ToastContext'

function Site() {
  const { notify } = useToast()
  const [prefill, setPrefill] = useState<ContactPrefill | null>(null)

  const handleRequest = useCallback(
    ({ category, summary }: ConfigRequest) => {
      setPrefill({ nonce: Date.now(), category, message: summary })
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
      notify('Your configuration has been added to the inquiry form below.')
    },
    [notify],
  )

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] bg-ivory px-4 py-3 text-sm text-charcoal focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Intro />
        <Collections />
        <Products />
        <Configurator onRequest={handleRequest} />
        <Materials />
        <Visualizer />
        <Inspiration />
        <Story />
        <Testimonials />
        <Newsletter />
        <Contact prefill={prefill} />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <ShopProvider>
        <Site />
      </ShopProvider>
    </ToastProvider>
  )
}
