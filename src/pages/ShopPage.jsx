import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpDown,
  LayoutGrid,
  List,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { matchesProductSearch } from '../utils/search'
import ProductCard from '../components/products/ProductCard'
import ShopHero from '../components/shop/ShopHero'
import ShopPromoStrip from '../components/shop/ShopPromoStrip'
import ShopFilters from '../components/shop/ShopFilters'
import ShopProductRow from '../components/shop/ShopProductRow'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'name', label: 'Name: A – Z' },
]

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const searchQuery = searchParams.get('q') || ''
  const selectedCategory = searchParams.get('category') || 'All'

  const [priceRange, setPriceRange] = useState('all')
  const [egglessOnly, setEgglessOnly] = useState(false)
  const [bestSellersOnly, setBestSellersOnly] = useState(false)
  const [onSaleOnly, setOnSaleOnly] = useState(false)
  const [sortBy, setSortBy] = useState('featured')
  const [viewMode, setViewMode] = useState('grid')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const handleCategoryChange = (category) => {
    const next = new URLSearchParams(searchParams)
    if (category === 'All') {
      next.delete('category')
    } else {
      next.set('category', category)
    }
    setSearchParams(next, { replace: true })
  }

  const handleSearchChange = (value) => {
    const next = new URLSearchParams(searchParams)
    if (value) {
      next.set('q', value)
    } else {
      next.delete('q')
    }
    setSearchParams(next, { replace: true })
  }

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    priceRange !== 'all' ||
    egglessOnly ||
    bestSellersOnly ||
    onSaleOnly

  const resetFilters = () => {
    setPriceRange('all')
    setEgglessOnly(false)
    setBestSellersOnly(false)
    setOnSaleOnly(false)
    setSortBy('featured')
    setSearchParams({}, { replace: true })
  }

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false
      }
      if (priceRange === 'under-200' && product.price >= 200) return false
      if (priceRange === '200-400' && (product.price < 200 || product.price > 400)) {
        return false
      }
      if (priceRange === 'above-400' && product.price <= 400) return false
      if (egglessOnly && !product.isEggless) return false
      if (bestSellersOnly && !product.bestSeller) return false
      if (onSaleOnly && !product.originalPrice) return false

      if (!matchesProductSearch(product, searchQuery)) return false
      return true
    })

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price
        case 'price-desc':
          return b.price - a.price
        case 'rating':
          return b.rating - a.rating || b.reviews - a.reviews
        case 'name':
          return a.name.localeCompare(b.name)
        default:
          return Number(b.featured) - Number(a.featured) || Number(b.bestSeller) - Number(a.bestSeller)
      }
    })
  }, [searchQuery, selectedCategory, priceRange, egglessOnly, bestSellersOnly, onSaleOnly, sortBy])

  const activeFilterChips = [
    selectedCategory !== 'All' && {
      key: 'category',
      label: selectedCategory,
      onRemove: () => handleCategoryChange('All'),
    },
    priceRange !== 'all' && {
      key: 'price',
      label:
        priceRange === 'under-200'
          ? 'Under ₹200'
          : priceRange === '200-400'
            ? '₹200 – ₹400'
            : 'Above ₹400',
      onRemove: () => setPriceRange('all'),
    },
    egglessOnly && {
      key: 'eggless',
      label: 'Eggless Only',
      onRemove: () => setEgglessOnly(false),
    },
    bestSellersOnly && {
      key: 'bestseller',
      label: 'Best Sellers',
      onRemove: () => setBestSellersOnly(false),
    },
    onSaleOnly && {
      key: 'sale',
      label: 'Special Offers',
      onRemove: () => setOnSaleOnly(false),
    },
  ].filter(Boolean)

  const filterProps = {
    selectedCategory,
    onCategoryChange: (cat) => {
      handleCategoryChange(cat)
      setMobileFiltersOpen(false)
    },
    priceRange,
    onPriceRangeChange: setPriceRange,
    egglessOnly,
    onEgglessChange: setEgglessOnly,
    bestSellersOnly,
    onBestSellersChange: setBestSellersOnly,
    onSaleOnly,
    onSaleChange: setOnSaleOnly,
    hasActiveFilters,
    onResetFilters: resetFilters,
  }

  return (
    <main className="bg-cream-soft">
      <ShopHero
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        totalProducts={PRODUCTS.length}
      />
      <ShopPromoStrip />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24">
              <ShopFilters {...filterProps} />
            </div>
          </aside>

          {/* Catalog Column */}
          <div className="lg:col-span-9">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-chocolate/10 bg-pure px-4 py-3 shadow-[var(--shadow-soft)]">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-chocolate/15 bg-cream-soft px-3.5 py-2 text-xs font-semibold text-chocolate transition hover:border-caramel lg:hidden"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-caramel-dark" />
                  <span>Filters</span>
                  {activeFilterChips.length > 0 && (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-chocolate px-1 text-[10px] font-bold text-cream">
                      {activeFilterChips.length}
                    </span>
                  )}
                </button>

                {/* <p className="text-xs font-medium text-chocolate-muted sm:text-sm">
                  Showing{' '}
                  <span className="font-bold text-chocolate">{filteredProducts.length}</span>{' '}
                  of {PRODUCTS.length} bakes
                </p> */}
              </div>

              <div className="flex items-center gap-2.5">
                <div className="relative inline-flex items-center">
                  <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-caramel-dark" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort bakery products"
                    className="cursor-pointer rounded-full border border-chocolate/15 bg-cream-soft py-2 pl-8 pr-4 text-xs font-semibold text-chocolate focus:border-caramel focus:outline-none sm:text-sm"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* View Mode Toggle */}
                <div className="hidden items-center rounded-full border border-chocolate/15 bg-cream-soft p-0.5 sm:inline-flex">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    className={`rounded-full p-1.5 transition ${
                      viewMode === 'grid'
                        ? 'bg-chocolate text-cream shadow-xs'
                        : 'text-chocolate-muted hover:text-chocolate'
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    className={`rounded-full p-1.5 transition ${
                      viewMode === 'list'
                        ? 'bg-chocolate text-cream shadow-xs'
                        : 'text-chocolate-muted hover:text-chocolate'
                    }`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filter Chips */}
            {activeFilterChips.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {activeFilterChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onRemove}
                    className="inline-flex items-center gap-1.5 rounded-full border border-caramel/35 bg-cream px-3 py-1 text-xs font-semibold text-chocolate transition hover:bg-pink-blush"
                  >
                    <span>{chip.label}</span>
                    <X className="h-3 w-3" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-caramel-dark underline underline-offset-4 hover:text-chocolate"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Products Area */}
            {filteredProducts.length === 0 ? (
              <div className="mt-10 rounded-3xl border border-chocolate/10 bg-pure px-6 py-16 text-center shadow-[var(--shadow-soft)]">
                <h3 className="font-display text-2xl font-bold text-chocolate">
                  No bakery items match your filters
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-chocolate-muted">
                  Try clearing one of your selected filters or searching for another treat
                  like &ldquo;cake&rdquo;, &ldquo;croissant&rdquo;, or &ldquo;cookies&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-chocolate px-6 py-2.5 text-sm font-semibold text-cream transition hover:bg-chocolate-dark"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Reset All Filters</span>
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {filteredProducts.map((product, index) => (
                  <ShopProductRow key={product.id} product={product} index={index} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 z-50 flex justify-end bg-chocolate-dark/45 backdrop-blur-xs lg:hidden"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-sm flex-col bg-cream-soft p-4 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between px-2">
                <h2 className="font-display text-xl font-bold text-chocolate">
                  Filter Menu
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="rounded-full p-1.5 text-chocolate-muted hover:bg-cream-deep hover:text-chocolate"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto pb-4">
                <ShopFilters {...filterProps} />
              </div>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="mt-2 w-full rounded-full bg-chocolate py-3 text-sm font-semibold text-cream shadow-sm transition hover:bg-chocolate-dark"
              >
                Show {filteredProducts.length} Items
              </button>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
