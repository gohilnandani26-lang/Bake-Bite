import { motion } from 'framer-motion'
import { HeartHandshake, Leaf, ShieldCheck, Wheat } from 'lucide-react'

const VALUES = [
  {
    icon: Wheat,
    title: 'Honest Ingredients',
    description:
      'Cultured butter, single-origin dark chocolate, organic flour, and real fruit compotes — never artificial mixes or shortenings.',
  },
  {
    icon: ShieldCheck,
    title: '100% Vegetarian Care',
    description:
      'Dedicated eggless preparation tables and clear ingredient labels make ordering safe and effortless for every family celebration.',
  },
  {
    icon: Leaf,
    title: 'Zero Preservatives',
    description:
      'We bake only what our city enjoys that day, using natural fermentation and cool-chain storage instead of chemical shelf extenders.',
  },
  {
    icon: HeartHandshake,
    title: 'Made for Togetherness',
    description:
      'Whether it is a Sunday tea-time khari pack or a three-tier anniversary cake, every order is packed with handwritten care.',
  },
]

export default function OurValues() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel-dark">
            What We Stand For
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-chocolate sm:text-4xl">
            Our Core Baking Values
          </h2>
          <p className="mt-3 text-sm text-chocolate-muted sm:text-base">
            Simple promises that guide every tray we slide into the oven and every box we tie
            with a ribbon.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group rounded-3xl border border-chocolate/8 bg-pure p-6 text-center shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-caramel/45 hover:shadow-[var(--shadow-card)]"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-blush/80 text-chocolate transition-colors duration-300 group-hover:bg-chocolate group-hover:text-cream">
                <Icon className="h-6 w-6" strokeWidth={1.85} />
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
