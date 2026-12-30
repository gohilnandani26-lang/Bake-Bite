import { motion } from 'framer-motion'
import { CATEGORIES } from '../../data/categories'
import { PRODUCTS } from '../../data/products'
import { useStore } from '../../hooks/useStore'

export default function CategorySection() {
  const { activeCategory, setActiveCategory } = useStore()

  const handleSelectCategory = (name) => {
    setActiveCategory(name)
    document.getElementById('featured-products')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <section id="categories" className="scroll-mt-20 bg-cream-soft py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel-dark">
            Browse Our Menu
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-chocolate sm:text-4xl">
            Crafted by Category
          </h2>
          <p className="mt-3 text-sm text-chocolate-muted sm:text-base">
            Select a category to explore fresh cakes, crusty breads, flaky pastries, and classic
            bakery snacks made for every craving.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4 xl:grid-cols-7">
          {CATEGORIES.map((category, idx) => {
            const isSelected = activeCategory === category.name
            const count = PRODUCTS.filter((p) => p.category === category.name).length

            return (
              <motion.button
                key={category.id}
                type="button"
                onClick={() => handleSelectCategory(category.name)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`group flex flex-col items-center rounded-3xl border p-3.5 text-center transition-all duration-300 hover:-translate-y-1 ${
                  isSelected
                    ? 'border-caramel bg-cream shadow-[var(--shadow-card)]'
                    : 'border-chocolate/8 bg-pure hover:border-caramel/50 hover:shadow-[var(--shadow-card)]'
                }`}
              >
                <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-cream-deep shadow-xs transition-transform duration-300 group-hover:scale-105 sm:h-28 sm:w-28">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mt-3.5 font-display text-base font-semibold text-chocolate group-hover:text-caramel-dark">
                  {category.name}
                </h3>
                <p className="mt-0.5 text-[11px] font-medium text-chocolate-muted">
                  {count} {count === 1 ? 'item' : 'items'}
                </p>
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
