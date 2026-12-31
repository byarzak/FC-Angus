import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CircleCheck, Info } from 'lucide-react'
import { farm } from '../data'

type FormValues = {
  name: string
  email: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const initialValues: FormValues = { name: '', email: '', message: '' }

export default function Contact() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const update = (field: keyof FormValues) => (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setValues((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!values.name.trim()) next.name = 'Please enter your name.'
    if (!values.email.trim()) next.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = 'Please enter a valid email address.'
    if (!values.message.trim()) next.message = 'Please enter a message.'
    return next
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSubmitted(true)
    }
  }

  return (
    <>
      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rust">Contact &amp; booking</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[1.02] tracking-[-0.02em] sm:text-6xl">Get in touch</h1>
          <p className="mt-8 max-w-3xl text-base leading-8 text-cream/80">
            Questions about the herd, tours or sales? Reach out — the family usually replies within a day.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex items-start gap-4 border border-black/10 bg-paper p-6">
              <MapPin size={22} className="mt-1 shrink-0 text-rust" />
              <div>
                <h3 className="font-display text-xl">Visit</h3>
                <p className="mt-2 text-sm leading-7 text-ink/70">{farm.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-4 border border-black/10 bg-paper p-6">
              <Phone size={22} className="mt-1 shrink-0 text-rust" />
              <div>
                <h3 className="font-display text-xl">Call</h3>
                <p className="mt-2 text-sm leading-7 text-ink/70">{farm.phone}</p>
              </div>
            </div>
            <div className="flex items-start gap-4 border border-black/10 bg-paper p-6">
              <Mail size={22} className="mt-1 shrink-0 text-rust" />
              <div>
                <h3 className="font-display text-xl">Email</h3>
                <p className="mt-2 text-sm leading-7 text-ink/70">{farm.email}</p>
              </div>
            </div>
            <div className="flex items-start gap-4 border border-black/10 bg-paper p-6">
              <Clock size={22} className="mt-1 shrink-0 text-rust" />
              <div>
                <h3 className="font-display text-xl">Hours</h3>
                <p className="mt-2 text-sm leading-7 text-ink/70">
                  Mon–Fri 8 AM – 5 PM
                  <br />
                  Sat 9 AM – 1 PM
                  <br />
                  Sun closed
                </p>
              </div>
            </div>
          </div>

          <div className="border border-black/10 bg-paper p-8 sm:p-10">
            <h2 className="font-display text-3xl">Request information</h2>
            <p className="mt-2 text-sm leading-7 text-ink/70">This form is for demonstration only — nothing is sent or stored.</p>
            {submitted ? (
              <div className="mt-8 flex items-start gap-4 border border-rust/40 bg-rust/5 p-6">
                <CircleCheck size={26} className="shrink-0 text-rust" />
                <div>
                  <h3 className="font-display text-2xl">Thank you, {values.name.trim().split(' ')[0]}.</h3>
                  <p className="mt-2 text-sm leading-7 text-ink/70">Your message has been noted. The family will get back to you soon.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-6" noValidate>
                <div>
                  <label htmlFor="fc-name" className="text-xs font-semibold uppercase tracking-[0.14em]">Name</label>
                  <input
                    id="fc-name"
                    type="text"
                    value={values.name}
                    onChange={update('name')}
                    placeholder="Your name"
                    className="mt-2 w-full border border-black/15 bg-cream px-4 py-3 text-sm outline-none transition focus:border-rust"
                  />
                  {errors.name && <p className="mt-2 flex items-center gap-1 text-sm text-rust"><Info size={14} /> {errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="fc-email" className="text-xs font-semibold uppercase tracking-[0.14em]">Email</label>
                  <input
                    id="fc-email"
                    type="email"
                    value={values.email}
                    onChange={update('email')}
                    placeholder="you@example.com"
                    className="mt-2 w-full border border-black/15 bg-cream px-4 py-3 text-sm outline-none transition focus:border-rust"
                  />
                  {errors.email && <p className="mt-2 flex items-center gap-1 text-sm text-rust"><Info size={14} /> {errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="fc-message" className="text-xs font-semibold uppercase tracking-[0.14em]">Message</label>
                  <textarea
                    id="fc-message"
                    rows={4}
                    value={values.message}
                    onChange={update('message')}
                    placeholder="How can we help?"
                    className="mt-2 w-full border border-black/15 bg-cream px-4 py-3 text-sm outline-none transition focus:border-rust"
                  />
                  {errors.message && <p className="mt-2 flex items-center gap-1 text-sm text-rust"><Info size={14} /> {errors.message}</p>}
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 bg-ink px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-cream transition hover:-translate-y-1 hover:bg-rust"
                >
                  Send message <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
