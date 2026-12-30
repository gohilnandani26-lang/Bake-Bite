import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES } from '../../data/categories'
import { PRODUCTS } from '../../data/products'
import { formatINR } from '../../utils/currency'

const CATEGORY_DESCRIPTIONS = {
  Cakes:
    'Moist Belgian truffle cakes, berry cream sponges, and mini bundt celebration boxes handcrafted for every milestone.',
  Bread:
    '24-hour naturally leavened sourdough boules and seeded multigrain hearth loaves baked crisp every single morning.',
  Pastries:
    'Layered red velvet slices, 27-layer cultured butter croissants, and rich cocoa fudge cupcakes.',
  Cookies:
    'Sea-salt dark chocolate chunk cookies, crisp butter biscuits, and delicate pastel French macarons.',
  Donuts:
    'Pillow-soft brioche rings dipped in blush strawberry berry glaze and glossy dark chocolate ganache.',
  'Pizza & Sandwiches':
    'Stone-baked sourdough farmhouse veg pizzas and toasted herb paneer triple-decker club sandwiches.',
  'Bakery Snacks':
    'Flaky honey-pistachio puff bites, spiced muffins, crisp pretzels, patties, khari, and tea-time toast.',
}

export default function CategoryGrid({ activeCategory, onBrowseCategory }) {
  const getMeta = (categoryName) => {
    const items = PRODUCTS.filter((p) => p.category === categoryName)
    const minPrice = items.length ? Math.min(...items.map((p) => p.price)) : 0
    return { count: items.length, minPrice }
  }

  return (
    <section className="bg-cream-soft py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category, index) => {
            const { count, minPrice } = getMeta(category.name)
            const isWideCard = index === 0

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.28) }}
                className={`group flex h-full flex-col overflow-hidden rounded-[2rem] border border-chocolate/8 bg-pure shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-hover)] ${
                  isWideCard ? 'sm:col-span-2 lg:col-span-2 lg:flex-row' : ''
                }`}
              >
                {/* Category Image */}
                <div
                  className={`relative overflow-hidden bg-cream-deep/60 ${
                    isWideCard
                      ? 'aspect-[16/10] lg:aspect-auto lg:w-[54%]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1 text-[11px] font-semibold tracking-wide text-chocolate shadow-xs backdrop-blur-xs">
                    {count} {count === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-caramel-dark">
                      {category.tagline}
                    </p>
                    <h2 className="mt-1.5 font-display text-2xl font-bold text-chocolate sm:text-3xl">
                      {category.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-chocolate-muted">
                      {CATEGORY_DESCRIPTIONS[category.name]}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-chocolate/10 pt-4">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-chocolate-muted">
                        Starting at
                      </p>
                      <p className="text-lg font-bold text-chocolate">
                        {formatINR(minPrice)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onBrowseCategory(category.name)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold shadow-xs transition active:scale-95 ${
                        activeCategory === category.name
                          ? 'bg-caramel-dark text-cream'
                          : 'bg-chocolate text-cream hover:bg-caramel-dark'
                      }`}
                    >
                      <span>Browse</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
