import { motion } from 'framer-motion'
import { CakeSlice, ChefHat, Croissant } from 'lucide-react'

const BAKERS = [
  {
    name: 'Ananya Patel',
    initials: 'AP',
    role: 'Founder & Head Pastry Chef',
    icon: ChefHat,
    specialty: 'Belgian truffle ganache & seasonal fruit entremets',
    bio: 'Trained in classic French patisserie before returning home to launch Bake & Bite with 100% vegetarian, family-friendly recipes.',
    accent: 'bg-pink-blush text-chocolate',
  },
  {
    name: 'Rohan Mehta',
    initials: 'RM',
    role: 'Master Sourdough & Bread Baker',
    icon: Croissant,
    specialty: '24-hour wild sourdough & 27-layer butter croissants',
    bio: 'Oversees our pre-dawn proofing room, balancing Gujarat’s warm climate with patient fermentation for crackly crusts and soft crumbs.',
    accent: 'bg-cream-deep text-chocolate',
  },
  {
    name: 'Kavita Deshmukh',
    initials: 'KD',
    role: 'Celebration Cakes & Savoury Lead',
    icon: CakeSlice,
    specialty: 'Custom tiered cakes, puffs, patties & tea-time khari',
    bio: 'Brings over nine years of Indian bakery heritage, crafting nostalgic crispy snacks alongside contemporary celebration designs.',
    accent: 'bg-caramel/20 text-chocolate',
  },
]

export default function MeetOurBakers() {
  return (
    <section className="bg-cream-soft py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel-dark">
            The Hands Behind The Ovens
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-chocolate sm:text-4xl">
            Meet Our Bakers
          </h2>
          <p className="mt-3 text-sm text-chocolate-muted sm:text-base">
            A dedicated team of pastry chefs, bread makers, and snack specialists who treat
            every batch like it is headed for their own family table.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BAKERS.map(({ name, initials, role, icon: Icon, specialty, bio, accent }, idx) => (
            <motion.article
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex h-full flex-col rounded-3xl border border-chocolate/8 bg-pure p-7 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-hover)]"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-full font-display text-xl font-bold shadow-xs ${accent}`}
                >
                  {initials}
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-caramel-dark">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-chocolate">
                {name}
              </h3>
              <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-caramel-dark">
                {role}
              </p>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-chocolate-muted">
                {bio}
              </p>

              <div className="mt-5 border-t border-chocolate/10 pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-chocolate-muted">
                  Signature Craft
                </p>
                <p className="mt-1 text-sm font-semibold text-chocolate">{specialty}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
