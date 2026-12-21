import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import aboutKneading from '../../assets/about-kneading.jpg'

const HIGHLIGHTS = [
  'Small-batch ovens running fresh from 5:30 AM daily',
  'Dedicated 100% vegetarian & eggless baking stations',
  'Trusted by 25,000+ happy customers across the city',
]

export default function AboutPreview() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Left Image Frame */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative lg:col-span-6"
        >
          <div className="overflow-hidden rounded-[2rem] border-4 border-pure bg-cream-deep shadow-[var(--shadow-card)]">
            <img
              src={aboutKneading}
              alt="Baker hand-kneading fresh artisan bread dough on a flour-dusted board"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 right-6 rounded-2xl border border-chocolate/10 bg-pure px-5 py-3.5 shadow-lg">
            <p className="font-display text-2xl font-bold text-caramel-dark">8+ Years</p>
            <p className="text-xs font-semibold text-chocolate-muted">Of Artisan Craft</p>
          </div>
        </motion.div>

        {/* Right Storytelling Copy */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-6"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel-dark">
            Our Bakery Story
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-bold leading-tight text-chocolate sm:text-4xl">
            Handcrafted Warmth, One Honest Batch at a Time
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-chocolate-muted sm:text-base">
            Bake &amp; Bite began as a cozy neighbourhood kitchen driven by a simple belief:
            great bakery food needs patience, honest dairy, and real flavour. Whether it is
            a morning loaf of sourdough, afternoon puffs with masala chai, or a custom birthday
            cake, we bake everything fresh to order so you taste the difference immediately.
          </p>

          <ul className="mt-6 space-y-3">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm font-medium text-chocolate">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pink-blush text-chocolate">
                  <Check className="h-3 w-3" strokeWidth={2.6} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 rounded-full border border-chocolate/25 bg-pure px-7 py-3 text-sm font-semibold text-chocolate transition hover:border-chocolate hover:bg-chocolate hover:text-cream"
            >
              <span>Read More</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

