import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, Search, Sparkles, X } from 'lucide-react'

export default function ShopHero({ searchQuery, onSearchChange, totalProducts }) {
  return (
    <section className="relative overflow-hidden bg-cream pb-10 pt-10 sm:pb-12 sm:pt-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-pink-soft/28 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-caramel/18 blur-3xl"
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
          <span className="font-semibold text-chocolate">Shop</span>
        </nav>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-caramel/30 bg-pure/85 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-chocolate shadow-xs"
            >
              <Sparkles className="h-3.5 w-3.5 text-caramel-dark" />
              <span>{totalProducts} Fresh Bakes Ready to Order</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06 }}
              className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-chocolate sm:text-5xl"
            >
              Shop Our <span className="italic text-caramel-dark">Freshly Baked</span> Menu
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12 }}
              className="mt-3 text-sm leading-relaxed text-chocolate-muted sm:text-base"
            >
              Browse signature celebration cakes, crusty sourdough, flaky croissants, gooey
              cookies, glazed donuts, wood-fired pizzas, and crisp bakery snacks.
            </motion.p>
          </div>

          {/* Inline Catalog Search */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.16 }}
            className="w-full lg:max-w-md"
          >
            <label htmlFor="shop-search-input" className="sr-only">
              Search bakery menu
            </label>
            <div className="relative flex items-center rounded-full border border-chocolate/15 bg-pure px-4 py-3 shadow-[var(--shadow-soft)] transition focus-within:border-caramel focus-within:ring-2 focus-within:ring-caramel/20">
              <Search className="h-4.5 w-4.5 shrink-0 text-caramel" />
              <input
                id="shop-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search cakes, bread, cookies, pizza..."
                className="mx-3 w-full bg-transparent text-sm text-chocolate placeholder:text-chocolate-muted/70 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="rounded-full p-1 text-chocolate-muted transition hover:bg-cream-deep hover:text-chocolate"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
