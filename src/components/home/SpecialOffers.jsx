import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Copy, Gift } from 'lucide-react'
import promoCake from '../../assets/promo-cake.jpg'
import { useStore } from '../../hooks/useStore'

const PROMO_CODE = 'BAKE20'

export default function SpecialOffers() {
  const [copied, setCopied] = useState(false)
  const { showToast, setActiveCategory } = useStore()

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE)
    } catch {
      // Clipboard API fallback when blocked in non-HTTPS contexts
    }
    setCopied(true)
    showToast(`Promo code ${PROMO_CODE} copied to clipboard!`)
    window.setTimeout(() => setCopied(false), 2400)
  }

  const handleShopOffer = () => {
    setActiveCategory('Cakes')
    document.getElementById('featured-products')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 overflow-hidden rounded-[2rem] border border-chocolate/10 bg-pink-blush/85 shadow-[var(--shadow-card)] lg:grid-cols-12"
        >
          {/* Text Content */}
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7 lg:p-14">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-pure/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-chocolate shadow-xs">
              <Gift className="h-3.5 w-3.5 text-caramel-dark" />
              Limited-Time Celebration Offer
            </span>

            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-chocolate sm:text-4xl lg:text-[42px]">
              Flat <span className="text-caramel-dark">20% Off</span> Signature Cakes &amp;
              Weekend Gift Boxes
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-chocolate-muted sm:text-base">
              Make birthdays, anniversaries, and Sunday family gatherings sweeter. Pre-order
              any fresh cream cake or assorted bakery gift box worth ₹699 or more and enjoy
              instant savings plus complimentary greeting cards.
            </p>

            {/* Promo Code Pill + CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-2.5 rounded-full border-2 border-dashed border-chocolate/40 bg-pure px-5 py-3 text-sm font-bold tracking-wider text-chocolate transition hover:border-caramel"
              >
                <span>{PROMO_CODE}</span>
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4 text-caramel-dark" />
                )}
              </button>

              <button
                type="button"
                onClick={handleShopOffer}
                className="group inline-flex items-center gap-2 rounded-full bg-chocolate px-7 py-3.5 text-sm font-semibold text-cream shadow-md transition hover:bg-chocolate-dark active:scale-95"
              >
                <span>Order Offer Now</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* Right Promo Photography */}
          <div className="relative min-h-[280px] lg:col-span-5">
            <img
              src={promoCake}
              alt="Fresh strawberry celebration cake with vanilla cream frosting"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-5 left-5 rounded-2xl bg-pure/95 px-4 py-2.5 shadow-lg backdrop-blur-xs">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-caramel-dark">
                Weekend Combo
              </p>
              <p className="font-display text-lg font-bold text-chocolate">
                Starts at ₹749
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
