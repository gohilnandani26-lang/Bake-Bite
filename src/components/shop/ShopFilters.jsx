import { RotateCcw, Sparkles, Tag } from 'lucide-react'
import { CATEGORIES } from '../../data/categories'
import { PRODUCTS } from '../../data/products'

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-200', label: 'Under ₹200' },
  { id: '200-400', label: '₹200 – ₹400' },
  { id: 'above-400', label: 'Above ₹400' },
]

export default function ShopFilters({
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  egglessOnly,
  onEgglessChange,
  bestSellersOnly,
  onBestSellersChange,
  onSaleOnly,
  onSaleChange,
  hasActiveFilters,
  onResetFilters,
}) {
  const getCategoryCount = (categoryName) =>
    PRODUCTS.filter((item) => item.category === categoryName).length

  return (
    <div className="space-y-6 rounded-3xl border border-chocolate/10 bg-pure p-5 shadow-[var(--shadow-soft)] sm:p-6">
      <div className="flex items-center justify-between border-b border-chocolate/10 pb-3.5">
        <h2 className="font-display text-lg font-bold text-chocolate">Filters</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-caramel-dark transition hover:text-chocolate"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-chocolate-muted">
          Categories
        </h3>
        <div className="mt-3 space-y-1.5">
          <button
            type="button"
            onClick={() => onCategoryChange('All')}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
              selectedCategory === 'All'
                ? 'bg-chocolate text-cream shadow-xs'
                : 'text-chocolate hover:bg-cream'
            }`}
          >
            <span>All Bakery Items</span>
            <span
              className={`text-xs font-semibold ${
                selectedCategory === 'All' ? 'text-cream/80' : 'text-chocolate-muted'
              }`}
            >
              {PRODUCTS.length}
            </span>
          </button>

          {CATEGORIES.map((category) => {
            const active = selectedCategory === category.name
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onCategoryChange(category.name)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                  active
                    ? 'bg-chocolate text-cream shadow-xs'
                    : 'text-chocolate hover:bg-cream'
                }`}
              >
                <span className="truncate">{category.name}</span>
                <span
                  className={`text-xs font-semibold ${
                    active ? 'text-cream/80' : 'text-chocolate-muted'
                  }`}
                >
                  {getCategoryCount(category.name)}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="border-t border-chocolate/10 pt-5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-chocolate-muted">
          Price Range
        </h3>
        <div className="mt-3 grid grid-cols-1 gap-1.5">
          {PRICE_RANGES.map((range) => {
            const active = priceRange === range.id
            return (
              <label
                key={range.id}
                className={`flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
                  active ? 'bg-cream text-chocolate font-semibold' : 'text-chocolate-muted hover:bg-cream-soft'
                }`}
              >
                <input
                  type="radio"
                  name="price-range"
                  value={range.id}
                  checked={active}
                  onChange={() => onPriceRangeChange(range.id)}
                  className="h-4 w-4 accent-[#6B3E26]"
                />
                <span>{range.label}</span>
              </label>
            )
          })}
        </div>
      </div>

      {/* Dietary & Quick Flags */}
      <div className="space-y-3 border-t border-chocolate/10 pt-5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-chocolate-muted">
          Preferences
        </h3>

        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-chocolate/8 bg-cream-soft/70 px-3.5 py-2.5 transition hover:border-caramel/40">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-chocolate">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
            <span>100% Eggless Only</span>
          </span>
          <input
            type="checkbox"
            checked={egglessOnly}
            onChange={(e) => onEgglessChange(e.target.checked)}
            className="h-4 w-4 accent-[#6B3E26]"
          />
        </label>

        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-chocolate/8 bg-cream-soft/70 px-3.5 py-2.5 transition hover:border-caramel/40">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-chocolate">
            <Sparkles className="h-3.5 w-3.5 text-caramel-dark" />
            <span>Best Sellers</span>
          </span>
          <input
            type="checkbox"
            checked={bestSellersOnly}
            onChange={(e) => onBestSellersChange(e.target.checked)}
            className="h-4 w-4 accent-[#6B3E26]"
          />
        </label>

        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-chocolate/8 bg-cream-soft/70 px-3.5 py-2.5 transition hover:border-caramel/40">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-chocolate">
            <Tag className="h-3.5 w-3.5 text-pink-deep" />
            <span>Special Offers</span>
          </span>
          <input
            type="checkbox"
            checked={onSaleOnly}
            onChange={(e) => onSaleChange(e.target.checked)}
            className="h-4 w-4 accent-[#6B3E26]"
          />
        </label>
      </div>
    </div>
  )
}
