import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Send,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react'
import heroSpread from '../../assets/hero-spread.jpg'
import promoCake from '../../assets/promo-cake.jpg'
import aboutCraft from '../../assets/about-craft.jpg'
import { useStore } from '../../hooks/useStore'

const TOPICS = [
  'General Question',
  'Custom Celebration Cake',
  'Order / Delivery Support',
  'Bulk & Festive Gift Boxes',
  'Shop Pickup Timing',
]

const BUSINESS_WHATSAPP_NUMBER = '919825041209'

const INITIAL_FORM = {
  name: '',
  whatsapp: '',
  phone: '',
  topic: TOPICS[0],
  message: '',
}

export default function ContactFormSection() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [whatsappUrl, setWhatsappUrl] = useState('')
  const { showToast } = useStore()

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.'
    }
    const whatsappDigits = form.whatsapp.replace(/\D/g, '')
    if (!/^[0-9+\-\s()]+$/.test(form.whatsapp.trim()) || whatsappDigits.length < 10 || whatsappDigits.length > 15) {
      nextErrors.whatsapp = 'Please enter a valid WhatsApp mobile number (10–15 digits).'
    }
    if (form.phone.trim() && !/^[0-9+\-\s()]{8,15}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a few details (at least 10 characters).'
    }
    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const lines = [
      'Hello Bake & Bite! I have an inquiry:',
      '',
      `Name: ${form.name.trim()}`,
      `WhatsApp Number: ${form.whatsapp.trim()}`,
      ...(form.phone.trim() ? [`Phone Number: ${form.phone.trim()}`] : []),
      `Inquiry Topic: ${form.topic}`,
      `Message: ${form.message.trim()}`,
    ]
    const url = `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`

    setErrors({})
    setWhatsappUrl(url)
    setSubmitted(true)
    window.open(url, '_blank', 'noopener,noreferrer')
    showToast('Opening WhatsApp chat with Bake & Bite!')
  }

  const handleSendAnother = () => {
    setForm(INITIAL_FORM)
    setWhatsappUrl('')
    setSubmitted(false)
  }

  return (
    <section className="bg-cream-soft py-12 sm:py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="rounded-[2rem] border border-chocolate/10 bg-pure p-6 shadow-[var(--shadow-card)] sm:p-10 lg:col-span-7"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel-dark">
            Send a Message
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-chocolate">
            Ask Us Anything Sweet
          </h2>
          <p className="mt-2 text-sm text-chocolate-muted">
            Fill out the form below to start a WhatsApp chat with our bakery team right away.
          </p>

          {submitted ? (
            <div className="mt-8 rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-pure text-emerald-700 shadow-xs">
                <CheckCircle2 className="h-7 w-7" />
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-chocolate">
                WhatsApp Chat Ready!
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-chocolate-muted">
                Thank you, <strong className="text-chocolate">{form.name}</strong>. We have
                prepared your inquiry regarding{' '}
                <strong className="text-chocolate">{form.topic}</strong> with your WhatsApp
                number <strong className="text-chocolate">{form.whatsapp}</strong>.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-chocolate px-6 py-2.5 text-sm font-semibold text-cream transition hover:bg-chocolate-dark"
                >
                  Open WhatsApp Chat
                </a>
                <button
                  type="button"
                  onClick={handleSendAnother}
                  className="rounded-full border border-chocolate/20 bg-pure px-6 py-2.5 text-sm font-semibold text-chocolate transition hover:border-caramel"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-chocolate"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Priya Shah"
                    className={`w-full rounded-2xl border bg-cream-soft/60 px-4 py-3 text-sm text-chocolate placeholder:text-chocolate-muted/65 focus:border-caramel focus:bg-pure focus:outline-none ${
                      errors.name ? 'border-red-400' : 'border-chocolate/15'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-whatsapp"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-chocolate"
                  >
                    WhatsApp Number *
                  </label>
                  <input
                    id="contact-whatsapp"
                    name="whatsapp"
                    type="tel"
                    value={form.whatsapp}
                    onChange={handleChange}
                    placeholder="+91 98XXX XXXXX"
                    className={`w-full rounded-2xl border bg-cream-soft/60 px-4 py-3 text-sm text-chocolate placeholder:text-chocolate-muted/65 focus:border-caramel focus:bg-pure focus:outline-none ${
                      errors.whatsapp ? 'border-red-400' : 'border-chocolate/15'
                    }`}
                  />
                  {errors.whatsapp && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.whatsapp}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-chocolate"
                  >
                    Phone Number (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98XXX XXXXX"
                    className={`w-full rounded-2xl border bg-cream-soft/60 px-4 py-3 text-sm text-chocolate placeholder:text-chocolate-muted/65 focus:border-caramel focus:bg-pure focus:outline-none ${
                      errors.phone ? 'border-red-400' : 'border-chocolate/15'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-chocolate"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={form.topic}
                    onChange={handleChange}
                    className="w-full cursor-pointer rounded-2xl border border-chocolate/15 bg-cream-soft/60 px-4 py-3 text-sm font-medium text-chocolate focus:border-caramel focus:bg-pure focus:outline-none"
                  >
                    {TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-chocolate"
                >
                  Your Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your event date, cake flavour, quantity, or question..."
                  className={`w-full resize-none rounded-2xl border bg-cream-soft/60 px-4 py-3 text-sm text-chocolate placeholder:text-chocolate-muted/65 focus:border-caramel focus:bg-pure focus:outline-none ${
                    errors.message ? 'border-red-400' : 'border-chocolate/15'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-red-700">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-chocolate px-8 py-3.5 text-sm font-semibold text-cream shadow-md transition hover:bg-chocolate-dark active:scale-[0.99] sm:w-auto"
              >
                <span>Send Message</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </motion.div>

        {/* Bakery Showcase Image Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="flex flex-col gap-6 lg:col-span-5"
        >
          <div className="overflow-hidden rounded-[2rem] border border-chocolate/10 bg-pure p-4 shadow-[var(--shadow-card)] sm:p-5">
            {/* Showcase Image Collage */}
            <div className="grid grid-cols-12 gap-3">
              <div className="group relative col-span-12 overflow-hidden rounded-2xl bg-cream-deep">
                <img
                  src={heroSpread}
                  alt="Bake & Bite signature blush gift box filled with chocolate cake, strawberry donuts, croissants, and cookies"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-cream/95 px-3 py-1 text-[11px] font-semibold tracking-wide text-chocolate shadow-xs backdrop-blur-xs">
                  <Sparkles className="h-3 w-3 text-caramel-dark" />
                  Baked Fresh Daily
                </span>
              </div>

              <div className="group col-span-6 overflow-hidden rounded-2xl bg-cream-deep">
                <img
                  src={promoCake}
                  alt="Fresh strawberry celebration cake with vanilla cream"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="group col-span-6 overflow-hidden rounded-2xl bg-cream-deep">
                <img
                  src={aboutCraft}
                  alt="Mini berry glazed bundt cakes arranged on a wooden board"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </div>

            {/* Showcase Caption */}
            <div className="px-1 pb-1 pt-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-chocolate">
                    Inside Our Bakery Counter
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-chocolate-muted">
                    Handcrafted celebration cakes, warm sourdough, flaky pastries, and
                    festive gift boxes prepared fresh at 24 Blossom Lane, CG Road,
                    Ahmedabad.
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-caramel-dark">
                  <MapPin className="h-5 w-5" />
                </span>
              </div>

              <Link
                to="/shop"
                className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-caramel-dark transition hover:text-chocolate"
              >
                <span>Explore Fresh Bakes</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-chocolate/10 bg-pink-blush/75 p-6 shadow-[var(--shadow-soft)]">
            <h3 className="font-display text-xl font-bold text-chocolate">
              Delivery &amp; Shop Pickup
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-chocolate">
              <li className="flex items-start gap-3">
                <Truck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-caramel-dark" />
                <span>
                  <strong>Same-Day Home Delivery</strong> in chilled cake vans across
                  Ahmedabad. Free above ₹499.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ShoppingBag className="mt-0.5 h-4.5 w-4.5 shrink-0 text-caramel-dark" />
                <span>
                  <strong>Express Shop Pickup</strong> ready in 30–45 minutes from our CG
                  Road counter with complimentary carry box.
                </span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
