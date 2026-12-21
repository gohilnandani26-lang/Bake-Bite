import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react'
import heroSpread from '../../assets/hero-spread.jpg'

const PROMISES = [
  'FSSAI-certified hygienic baking kitchen',
  'Chilled delivery vans for celebration cakes',
  'Easy home delivery or quick CG Road shop pickup',
]

export default function QualityPromiseBanner() {
  const navigate = useNavigate()

  const handleExploreMenu = () => {
    navigate('/')
    window.setTimeout(() => {
      document.getElementById('featured-products')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 120)
  }

  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 overflow-hidden rounded-[2rem] border border-chocolate/10 bg-pink-blush/80 shadow-[var(--shadow-card)] lg:grid-cols-12"
        >
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-pure/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-caramel-dark shadow-xs">
              <MapPin className="h-3.5 w-3.5" />
              Freshness Guaranteed
            </span>

            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-chocolate sm:text-4xl">
              Taste the Difference of Small-Batch Baking Today
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-chocolate-muted sm:text-base">
              Drop by our CG Road counter for warm croissants straight off the tray, or order
              online for same-day delivery anywhere in the city.
            </p>

            <ul className="mt-6 space-y-2.5">
              {PROMISES.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-chocolate"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-caramel-dark" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleExploreMenu}
                className="group inline-flex items-center gap-2 rounded-full bg-chocolate px-7 py-3.5 text-sm font-semibold text-cream shadow-md transition hover:bg-chocolate-dark active:scale-95"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-chocolate/25 bg-pure px-7 py-3.5 text-sm font-semibold text-chocolate transition hover:border-caramel hover:bg-cream-deep/60"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>

          <div className="relative min-h-[260px] lg:col-span-5">
            <img
              src={heroSpread}
              alt="Bake & Bite signature blush gift box filled with cakes, donuts, cookies, and croissants"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
