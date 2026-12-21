import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES } from '../../data/categories'
import { FEATURED_PRODUCTS, PRODUCTS } from '../../data/products'
import { useStore } from '../../hooks/useStore'
import ProductCard from '../products/ProductCard'

const FILTER_TABS = ['All', ...CATEGORIES.map((c) => c.name)]

export default function FeaturedProducts() {
  const { activeCategory, setActiveCategory } = useStore()

  const displayedProducts = useMemo(() => {
    if (activeCategory === 'All') {
      return FEATURED_PRODUCTS
    }
    return PRODUCTS.filter((product) => product.category === activeCategory)
  }, [activeCategory])

  return (
    <section id="featured-products" className="scroll-mt-20 bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel-dark">
              Straight From Our Ovens
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-chocolate sm:text-4xl">
              {activeCategory === 'All'
                ? 'Featured Bakery Picks'
                : `${activeCategory} Collection`}
            </h2>
          </div>

          <Link
            to="/shop"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-chocolate transition hover:text-caramel-dark"
          >
            <span>View Full Menu</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-7 flex gap-2 overflow-x-auto pb-2">
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveCategory(tab)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? 'bg-chocolate text-cream shadow-sm'
                    : 'border border-chocolate/12 bg-pure text-chocolate-muted hover:border-caramel hover:text-chocolate'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>

        {/* Product Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayedProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {activeCategory !== 'All' && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="rounded-full border border-chocolate/20 bg-pure px-6 py-2.5 text-sm font-semibold text-chocolate transition hover:border-caramel hover:bg-cream-deep/50"
            >
              Show All Featured Picks
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
