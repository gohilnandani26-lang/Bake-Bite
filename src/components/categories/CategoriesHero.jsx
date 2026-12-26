import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, Layers } from 'lucide-react'
import { CATEGORIES } from '../../data/categories'
import { PRODUCTS } from '../../data/products'

export default function CategoriesHero({ activePreview, onSelectPreview }) {
  const handlePillClick = (name) => {
    onSelectPreview(name)
    document.getElementById('category-spotlight')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <section className="relative overflow-hidden bg-cream pb-12 pt-10 sm:pb-16 sm:pt-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-pink-soft/28 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-caramel/18 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-1.5 text-xs font-medium text-chocolate-muted sm:text-sm"
        >
          <Link to="/" className="transition hover:text-chocolate">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-caramel" />
          <span className="font-semibold text-chocolate">Categories</span>
        </nav>

        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-caramel/30 bg-pure/85 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-chocolate shadow-xs"
          >
            <Layers className="h-3.5 w-3.5 text-caramel-dark" />
            <span>
              {CATEGORIES.length} Bakery Collections · {PRODUCTS.length} Signature Items
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-chocolate sm:text-5xl lg:text-[54px]"
          >
            Explore Every <span className="italic text-caramel-dark">Oven-Fresh</span>{' '}
            Category
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-chocolate-muted sm:text-base"
          >
            From celebratory truffle cakes and slow-fermented sourdough loaves to buttery
            croissants, crisp biscuits, glazed donuts, wood-fired pizzas, and golden tea-time
            puffs — discover every shelf of Bake &amp; Bite.
          </motion.p>
        </div>

        {/* Quick Jump Pills */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
        >
          {CATEGORIES.map((category) => {
            const active = activePreview === category.name
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handlePillClick(category.name)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-chocolate text-cream shadow-sm'
                    : 'border border-chocolate/15 bg-pure/90 text-chocolate hover:border-caramel hover:bg-cream-deep/60'
                }`}
              >
                {category.name}
              </button>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
