import { Flame } from 'lucide-react'
import { BEST_SELLERS } from '../../data/products'
import ProductCard from '../products/ProductCard'

export default function BestSellers() {
  return (
    <section className="bg-cream-deep/55 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pure/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-caramel-dark shadow-xs">
            <Flame className="h-3.5 w-3.5" />
            Customer Favourites
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-chocolate sm:text-4xl">
            Our Best Sellers
          </h2>
          <p className="mt-2.5 text-sm text-chocolate-muted sm:text-base">
            The cakes, croissants, cookies, and savoury treats our regulars order again and
            again every single week.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BEST_SELLERS.slice(4, 8).map((product, index) => (
            <ProductCard key={`bs-${product.id}`} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
