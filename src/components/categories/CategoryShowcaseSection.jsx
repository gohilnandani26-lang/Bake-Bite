import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES } from '../../data/categories'
import { PRODUCTS } from '../../data/products'
import ProductCard from '../products/ProductCard'

export default function CategoryShowcaseSection({ activeCategory, onSelectCategory }) {
  const categoryItems = useMemo(
    () => PRODUCTS.filter((p) => p.category === activeCategory),
    [activeCategory]
  )

  return (
    <section
      id="category-spotlight"
      className="scroll-mt-20 bg-cream py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel-dark">
              Inside The Collection
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-chocolate sm:text-4xl">
              {activeCategory} Picks
            </h2>
          </div>

          <Link
            to={`/shop?category=${encodeURIComponent(activeCategory)}`}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-chocolate transition hover:text-caramel-dark"
          >
            <span>Open {activeCategory} in Shop</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Category Switch Tabs */}
        <div className="mt-7 flex gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category.name
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.name)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-chocolate text-cream shadow-sm'
                    : 'border border-chocolate/12 bg-pure text-chocolate-muted hover:border-caramel hover:text-chocolate'
                }`}
              >
                {category.name}
              </button>
            )
          })}
        </div>

        {/* Live Product Preview Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categoryItems.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
