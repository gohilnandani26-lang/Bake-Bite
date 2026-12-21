import { motion } from 'framer-motion'
import { Flame, ShieldCheck, Truck, Wheat } from 'lucide-react'

const FEATURES = [
  {
    icon: Flame,
    title: 'Freshly Baked Daily',
    description:
      'Every loaf, cake sponge, and pastry is baked from scratch each morning so nothing ever sits overnight.',
  },
  {
    icon: Wheat,
    title: 'Quality Ingredients',
    description:
      'Real cultured butter, single-origin dark chocolate, organic flour, and fresh seasonal fruits in every bite.',
  },
  {
    icon: Truck,
    title: 'Fast Local Delivery',
    description:
      'Chilled cake vans and warm snack pouches delivered safely to your doorstep or ready for quick shop pickup.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payment',
    description:
      'Effortless checkout supporting UPI, debit & credit cards, net banking, and cash on delivery.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="bg-cream-soft py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel-dark">
            The Bake &amp; Bite Promise
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-chocolate sm:text-4xl">
            Why Families Choose Us
          </h2>
          <p className="mt-2.5 text-sm text-chocolate-muted sm:text-base">
            Thoughtful baking meets dependable service — crafted with warmth for everyday
            mornings and milestone celebrations alike.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group rounded-3xl border border-chocolate/8 bg-pure p-6 text-center shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-caramel/40 hover:shadow-[var(--shadow-card)]"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cream text-caramel-dark transition-colors duration-300 group-hover:bg-chocolate group-hover:text-cream">
                <Icon className="h-6 w-6" strokeWidth={1.9} />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-chocolate">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-chocolate-muted">
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

