import { ArrowRight, Check } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Reveal } from './ui/Reveal'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setDone(true)
  }

  return (
    <section id="newsletter" className="scroll-mt-20 bg-beige py-24 md:py-28">
      <div className="container-maison">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow mb-5">The journal</p>
            <h2 className="display-title text-[clamp(2.2rem,4.2vw,3.8rem)] text-charcoal">
              A Little Inspiration, <span className="text-walnut">Delivered.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="body-copy mx-auto mt-6 max-w-md">
              Discover new collections, thoughtful interiors, and stories from Maison Oak.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-10 min-h-[5.5rem]" aria-live="polite">
              {done ? (
                <div className="modal-in mx-auto flex max-w-md items-center justify-center gap-4 bg-ivory px-6 py-6 text-left shadow-soft">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-beige text-walnut">
                    <Check size={18} />
                  </span>
                  <div>
                    <p className="font-display text-xl text-charcoal">Thank you — you’re on the list.</p>
                    <p className="mt-1 text-xs text-taupe">
                      A demonstration confirmation. No email has been sent or stored.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="mx-auto max-w-lg">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="flex-1 text-left">
                      <label htmlFor="newsletter-email" className="sr-only">
                        Email address
                      </label>
                      <input
                        id="newsletter-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="Your email address"
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? 'newsletter-error' : undefined}
                        className="h-14 w-full border border-charcoal/20 bg-ivory px-5 text-sm text-charcoal placeholder:text-taupe/70 transition-colors focus:border-charcoal focus:outline-none"
                      />
                    </div>
                    <button type="submit" className="btn-solid group">
                      Subscribe
                      <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
                    </button>
                  </div>
                  {error && (
                    <p id="newsletter-error" role="alert" className="field-error text-left">
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
