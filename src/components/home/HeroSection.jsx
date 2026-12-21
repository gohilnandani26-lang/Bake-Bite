import { motion } from 'framer-motion'
import { ArrowRight, Award, Clock, Sparkles } from 'lucide-react'
import heroSpread from '../../assets/hero-spread.jpg'

export default function HeroSection() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="relative overflow-hidden bg-cream">
      {/* Subtle warm radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-10 h-80 w-80 rounded-full bg-pink-soft/28 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-caramel/18 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-24 lg:pt-14">
        {/* Left Copy Column */}
        <div className="relative z-10 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-caramel/30 bg-pure/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-chocolate shadow-xs backdrop-blur-xs"
          >
            <Sparkles className="h-3.5 w-3.5 text-caramel-dark" />
            <span>Baked fresh every morning since 2018</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-5 font-display text-4xl font-bold leading-[1.12] tracking-tight text-chocolate sm:text-5xl lg:text-[58px]"
          >
            Freshly Baked Happiness,{' '}
            <span className="italic text-caramel-dark">Delivered to You!</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-chocolate-muted sm:text-lg"
          >
            From silky Belgian truffle cakes and stone-baked sourdough to buttery croissants,
            gooey cookies, and crispy puffs — handcrafted in small batches and brought straight
            from our oven to your table.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => scrollTo('featured-products')}
              className="group inline-flex items-center gap-2 rounded-full bg-chocolate px-7 py-3.5 text-sm font-semibold text-cream shadow-md transition hover:bg-chocolate-dark hover:shadow-lg active:scale-95"
            >
              <span>Shop Now</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('categories')}
              className="inline-flex items-center gap-2 rounded-full border border-chocolate/25 bg-pure/85 px-7 py-3.5 text-sm font-semibold text-chocolate transition hover:border-caramel hover:bg-cream-deep/60 active:scale-95"
            >
              <span>Explore Categories</span>
            </button>
          </motion.div>

          {/* Trust Stats Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-chocolate/12 pt-6"
          >
            <div>
              <p className="font-display text-2xl font-bold text-chocolate">50+</p>
              <p className="text-xs font-medium text-chocolate-muted">Daily fresh bakes</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-chocolate">4.9/5</p>
              <p className="text-xs font-medium text-chocolate-muted">Customer rating</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-chocolate">60 min</p>
              <p className="text-xs font-medium text-chocolate-muted">City delivery</p>
            </div>
          </motion.div>
        </div>

        {/* Right Showcase Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="relative lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-[2rem] border-4 border-pure bg-cream-deep shadow-[var(--shadow-hover)]">
            <img
              src={heroSpread}
              alt="Bake & Bite signature blush gift box with dark chocolate cake slices, strawberry donuts, croissants, and chocolate chip cookies"
              className="aspect-[4/3] w-full object-cover sm:aspect-[16/11]"
            />
          </div>

          {/* Floating Accent Badge — Top Left */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden items-center gap-2.5 rounded-2xl border border-chocolate/8 bg-pure/95 px-4 py-3 shadow-lg backdrop-blur-xs sm:absolute sm:-left-6 sm:top-8 sm:flex"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pink-blush text-chocolate">
              <Award className="h-4.5 w-4.5" />
            </span>
            <div>
              <p className="text-xs font-bold text-chocolate">100% Real Butter</p>
              <p className="text-[11px] text-chocolate-muted">No preservatives ever</p>
            </div>
          </motion.div>

          {/* Floating Accent Badge — Bottom Right */}
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="mt-4 flex items-center gap-2.5 rounded-2xl border border-chocolate/8 bg-pure/95 px-4 py-3 shadow-lg backdrop-blur-xs sm:absolute sm:-bottom-5 sm:right-6 sm:mt-0"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-deep text-caramel-dark">
              <Clock className="h-4.5 w-4.5" />
            </span>
            <div>
              <p className="text-xs font-bold text-chocolate">Same-Day Delivery &amp; Pickup</p>
              <p className="text-[11px] text-chocolate-muted">Fresh from 8 AM – 10 PM</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

