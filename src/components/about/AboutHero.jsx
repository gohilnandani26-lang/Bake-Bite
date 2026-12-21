import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, Sparkles } from 'lucide-react'
import aboutKneading from '../../assets/cake.png'
import aboutCraft from '../../assets/about-craft.jpg'

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-cream pb-16 pt-10 sm:pb-24 sm:pt-12">
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-pink-soft/28 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-caramel/18 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-1.5 text-xs font-medium text-chocolate-muted sm:text-sm"
        >
          <Link to="/" className="transition hover:text-chocolate">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-caramel" />
          <span className="font-semibold text-chocolate">About Us</span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Text Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-caramel/30 bg-pure/85 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-chocolate shadow-xs"
            >
              <Sparkles className="h-3.5 w-3.5 text-caramel-dark" />
              <span>Our Craft &amp; Heritage · Est. 2018</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-5 font-display text-4xl font-bold leading-[1.12] tracking-tight text-chocolate sm:text-5xl lg:text-[54px]"
            >
              Baking Memories,{' '}
              <span className="italic text-caramel-dark">Every Single Morning</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-chocolate-muted sm:text-lg"
            >
              What started as a warm neighbourhood kitchen with a single deck oven has grown
              into Bake &amp; Bite — a modern artisan bakery dedicated to honest ingredients,
              slow-fermented breads, joyful celebration cakes, and comforting Indian tea-time
              snacks.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-8 grid max-w-md grid-cols-2 gap-6 border-t border-chocolate/12 pt-6 sm:grid-cols-3"
            >
              <div>
                <p className="font-display text-2xl font-bold text-chocolate">2018</p>
                <p className="text-xs font-medium text-chocolate-muted">Founded in Ahmedabad</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-chocolate">25,000+</p>
                <p className="text-xs font-medium text-chocolate-muted">Happy orders served</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-display text-2xl font-bold text-chocolate">100%</p>
                <p className="text-xs font-medium text-chocolate-muted">Vegetarian kitchen</p>
              </div>
            </motion.div>
          </div>

          {/* Editorial Photo Pairing */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="grid grid-cols-12 items-end gap-4 lg:col-span-6"
          >
            <div className="col-span-7 overflow-hidden rounded-[2rem] border-4 border-pure bg-cream-deep shadow-[var(--shadow-hover)]">
              <img
                src={aboutKneading}
                alt="Artisan baker kneading fresh dough on a flour-dusted counter"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="col-span-5 overflow-hidden rounded-[1.75rem] border-4 border-pure bg-cream-deep shadow-[var(--shadow-card)] sm:mb-6">
              <img
                src={aboutCraft}
                alt="Hand-glazed mini berry bundt cakes arranged on a wooden board"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
