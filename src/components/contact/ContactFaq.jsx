import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    q: 'Are all Bake & Bite cakes and pastries eggless?',
    a: 'Yes — nearly our entire menu, including our signature celebration cakes, pastries, breads, cookies, donuts, puffs, and pizzas, is 100% vegetarian and prepared on dedicated eggless benches. Each product card clearly displays the green Eggless badge.',
  },
  {
    q: 'How far in advance should I book a custom celebration cake?',
    a: 'Standard signature cakes are available for same-day delivery or pickup. For custom tiered designs, photo prints, or personalised messages over 1.5 kg, we recommend sending us a note at least 24–48 hours in advance.',
  },
  {
    q: 'Do you offer both home delivery and shop pickup?',
    a: 'Absolutely! You can choose chilled home delivery anywhere in the city (free on orders above ₹499) or select express pickup from our CG Road counter with no delivery fee.',
  },
  {
    q: 'Can I place bulk orders for corporate events or weddings?',
    a: 'Yes, we curate custom blush-pink dessert gift boxes, cookie assortments, and savoury snack trays for offices, birthdays, and festive gifting. Select "Bulk & Festive Gift Boxes" in the form above and our team will share a custom quote.',
  },
  {
    q: 'Which payment methods do you accept?',
    a: 'At checkout we support UPI, debit and credit cards, net banking, and cash on delivery for orders within the city.',
  },
]

export default function ContactFaq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel-dark">
            Quick Answers
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-chocolate sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-2.5 text-sm text-chocolate-muted sm:text-base">
            Everything you need to know about orders, custom cakes, delivery, and pickup.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-chocolate/10 bg-pure shadow-[var(--shadow-soft)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className="font-display text-base font-semibold text-chocolate sm:text-lg">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-caramel-dark transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-chocolate/8 px-6 pb-5 pt-3.5 text-sm leading-relaxed text-chocolate-muted">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
