import { useState } from 'react'
import { CheckCircle2, Mail, Send } from 'lucide-react'
import { useStore } from '../../hooks/useStore'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const { showToast } = useStore()

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = email.trim()
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)

    if (!isValid) {
      setError('Please enter a valid email address.')
      return
    }

    setError('')
    setSubscribed(true)
    setEmail('')
    showToast('Welcome to the Bake & Bite club! Check your inbox for 10% off.')
  }

  return (
    <section className="bg-cream-soft py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-chocolate/10 bg-cream-deep/80 px-6 py-12 text-center shadow-[var(--shadow-soft)] sm:px-12 sm:py-14">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-pink-soft/35 blur-2xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-caramel/20 blur-2xl"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-pure text-caramel-dark shadow-xs">
              <Mail className="h-5 w-5" />
            </span>

            <h2 className="mt-4 font-display text-3xl font-bold text-chocolate sm:text-4xl">
              Fresh Bakes &amp; Sweet Offers in Your Inbox
            </h2>
            <p className="mt-3 text-sm text-chocolate-muted sm:text-base">
              Join our bakery letter for seasonal cake drops, festive gift box previews, and
              exclusive subscriber discounts — no spam, ever.
            </p>

            {subscribed ? (
              <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-pure px-6 py-3 text-sm font-semibold text-emerald-700 shadow-sm">
                <CheckCircle2 className="h-4.5 w-4.5" />
                <span>You&apos;re subscribed! Welcome to Bake &amp; Bite.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (error) setError('')
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 rounded-full border border-chocolate/15 bg-pure px-5 py-3.5 text-sm text-chocolate placeholder:text-chocolate-muted/70 shadow-xs focus:border-caramel focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-chocolate px-7 py-3.5 text-sm font-semibold text-cream shadow-sm transition hover:bg-chocolate-dark active:scale-95"
                >
                  <span>Subscribe</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}

            {error && (
              <p className="mt-2.5 text-xs font-semibold text-red-700">{error}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
