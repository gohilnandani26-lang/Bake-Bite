import { motion } from 'framer-motion'
import { Clock, Flame, PackageCheck, Wheat } from 'lucide-react'

const STEPS = [
  {
    step: '01',
    time: '5:30 AM',
    icon: Wheat,
    title: 'Fresh Milling & Prep',
    description:
      'We weigh unbleached flours, crack whole spices, roast nuts, and prepare fresh fruit compotes before sunrise.',
  },
  {
    step: '02',
    time: '6:15 AM',
    icon: Clock,
    title: 'Slow Proofing & Folding',
    description:
      'Sourdough rests for 24 hours while croissant dough is laminated with cold cultured butter into 27 delicate layers.',
  },
  {
    step: '03',
    time: '7:30 AM',
    icon: Flame,
    title: 'Small-Batch Baking',
    description:
      'Loaves hit the hot stone deck while cake sponges, cookies, puffs, and khari bake in timed golden batches.',
  },
  {
    step: '04',
    time: '8:00 AM Onwards',
    icon: PackageCheck,
    title: 'Packed & Delivered',
    description:
      'Orders are cooled, sealed in recyclable cream boxes, and dispatched via chilled cake vans or set ready for pickup.',
  },
]

export default function BakingProcess() {
  return (
    <section className="bg-cream-deep/55 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel-dark">
            A Day Inside Our Kitchen
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-chocolate sm:text-4xl">
            From Flour to Doorstep
          </h2>
          <p className="mt-3 text-sm text-chocolate-muted sm:text-base">
            Every morning follows the same unhurried rhythm so your favourite treat arrives
            tender, aromatic, and unmistakably fresh.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ step, time, icon: Icon, title, description }, index) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative flex flex-col rounded-3xl border border-chocolate/10 bg-pure p-6 shadow-[var(--shadow-soft)]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream text-chocolate">
                  <Icon className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <span className="font-display text-3xl font-bold text-caramel/45">
                  {step}
                </span>
              </div>

              <span className="mt-5 inline-flex w-fit rounded-full bg-cream-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-caramel-dark">
                {time}
              </span>
              <h3 className="mt-2.5 font-display text-xl font-semibold text-chocolate">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-chocolate-muted">
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
