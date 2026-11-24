import { ArrowRight, Check, Mail, MapPin } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { siteConfig, whatsappLink } from '../data/content'
import { WhatsAppIcon } from './ui/BrandIcons'
import { Reveal } from './ui/Reveal'

export type ContactPrefill = {
  nonce: number
  category: string
  message: string
}

const categories = ['Living Room', 'Bedroom', 'Dining Room', 'Home Office', 'Full interior project', 'Other']
const budgets = ['Under €2,000', '€2,000 – €5,000', '€5,000 – €10,000', '€10,000 – €25,000', '€25,000+']

type Values = { name: string; email: string; category: string; budget: string; message: string }
type Errors = Partial<Record<keyof Values, string>>

const empty: Values = { name: '', email: '', category: '', budget: '', message: '' }

function validate(values: Values): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please tell us your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!values.category) errors.category = 'Please choose a furniture category.'
  if (!values.budget) errors.budget = 'Please select a budget range.'
  if (values.message.trim().length < 15) errors.message = 'Please share a few details about your project (at least 15 characters).'
  return errors
}

function ErrorText({ field, message }: { field: string; message?: string }) {
  return message ? (
    <span id={`contact-${field}-error`} role="alert" className="field-error">
      {message}
    </span>
  ) : null
}

export function Contact({ prefill }: { prefill: ContactPrefill | null }) {
  const [values, setValues] = useState<Values>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({})
  const [sent, setSent] = useState(false)
  const formRef = useRef<HTMLFormElement | null>(null)

  // Apply a configurator prefill once per request (derive during render, no effect)
  const [appliedNonce, setAppliedNonce] = useState<number | null>(null)
  if (prefill && prefill.nonce !== appliedNonce) {
    setAppliedNonce(prefill.nonce)
    setSent(false)
    setValues((current) => ({ ...current, category: prefill.category, message: prefill.message }))
    setErrors({})
  }

  const update = (field: keyof Values, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (touched[field] || errors[field]) setErrors((current) => ({ ...current, [field]: validate(next)[field] }))
  }

  const blur = (field: keyof Values) => {
    setTouched((current) => ({ ...current, [field]: true }))
    setErrors((current) => ({ ...current, [field]: validate(values)[field] }))
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    setTouched({ name: true, email: true, category: true, budget: true, message: true })
    const firstInvalid = (Object.keys(found) as (keyof Values)[])[0]
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }
    setSent(true)
  }

  const reset = () => {
    setValues(empty)
    setErrors({})
    setTouched({})
    setSent(false)
  }

  const fieldProps = (field: keyof Values) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    onBlur: () => blur(field),
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
  })

  return (
    <section id="contact" className="scroll-mt-20 bg-ivory py-24 md:py-32 lg:py-40">
      <div className="container-maison grid gap-16 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow mb-5 flex items-center gap-4">
              <span className="inline-block h-px w-10 bg-oak" />
              Custom requests &amp; enquiries
            </p>
            <h2 className="display-title text-[clamp(2.4rem,4.6vw,4.4rem)] text-charcoal">
              Let’s Create Something <span className="text-walnut">Beautiful.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="body-copy mt-7 max-w-md">
              Tell us about your space and what you have in mind. Our design team will respond within two working days with
              ideas, materials and an indicative timeline.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <ul className="mt-12 space-y-6 border-t border-charcoal/10 pt-10">
              <li>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-5"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-beige text-walnut transition-colors group-hover:bg-walnut group-hover:text-ivory">
                    <WhatsAppIcon size={20} />
                  </span>
                  <span>
                    <span className="eyebrow block">WhatsApp</span>
                    <span className="mt-1 block text-sm text-charcoal">{siteConfig.phone}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="group flex items-center gap-5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-beige text-walnut transition-colors group-hover:bg-walnut group-hover:text-ivory">
                    <Mail size={19} strokeWidth={1.5} />
                  </span>
                  <span>
                    <span className="eyebrow block">Email</span>
                    <span className="mt-1 block text-sm text-charcoal">{siteConfig.email}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-beige text-walnut">
                  <MapPin size={19} strokeWidth={1.5} />
                </span>
                <span>
                  <span className="eyebrow block">Atelier</span>
                  <span className="mt-1 block text-sm text-charcoal">{siteConfig.address}</span>
                  <span className="mt-0.5 block text-xs text-taupe">{siteConfig.hours}</span>
                </span>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={150} className="lg:col-span-7">
          <div className="bg-white p-7 shadow-soft sm:p-10 lg:p-14">
            {sent ? (
              <div className="modal-in flex min-h-[28rem] flex-col items-center justify-center text-center" role="status">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-beige text-walnut">
                  <Check size={28} strokeWidth={1.4} />
                </span>
                <h3 className="mt-8 font-display text-4xl font-light text-charcoal">Thank you, {values.name.split(' ')[0]}.</h3>
                <p className="body-copy mt-4 max-w-sm">
                  Your inquiry has been received. This is a demonstration — no message was sent, but a real build would
                  reach your studio inbox.
                </p>
                <button type="button" onClick={reset} className="link-underline mt-8">
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate aria-label="Custom furniture inquiry" className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="field-label">Full name</label>
                  <input {...fieldProps('name')} type="text" autoComplete="name" placeholder="Your name" onChange={(e) => update('name', e.target.value)} className="field-input" />
                  <ErrorText field="name" message={errors.name} />
                </div>
                <div>
                  <label htmlFor="contact-email" className="field-label">Email address</label>
                  <input {...fieldProps('email')} type="email" autoComplete="email" placeholder="you@example.com" onChange={(e) => update('email', e.target.value)} className="field-input" />
                  <ErrorText field="email" message={errors.email} />
                </div>
                <div>
                  <label htmlFor="contact-category" className="field-label">Furniture category</label>
                  <select {...fieldProps('category')} onChange={(e) => update('category', e.target.value)} className="field-input">
                    <option value="">Select a category</option>
                    {categories.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                  <ErrorText field="category" message={errors.category} />
                </div>
                <div>
                  <label htmlFor="contact-budget" className="field-label">Budget range</label>
                  <select {...fieldProps('budget')} onChange={(e) => update('budget', e.target.value)} className="field-input">
                    <option value="">Select a budget</option>
                    {budgets.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                  <ErrorText field="budget" message={errors.budget} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="field-label">Project description</label>
                  <textarea {...fieldProps('message')} rows={5} placeholder="Tell us about your space, style and timeline…" onChange={(e) => update('message', e.target.value)} className="field-input resize-none" />
                  <ErrorText field="message" message={errors.message} />
                </div>
                <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <button type="submit" className="btn-solid group">
                    Send Your Inquiry
                    <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
                  </button>
                  <p className="max-w-[15rem] text-[0.68rem] leading-relaxed text-taupe">
                    Demonstration form. Nothing is transmitted or stored.
                  </p>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
