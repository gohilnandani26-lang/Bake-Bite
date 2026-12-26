import { motion } from 'framer-motion'
import { Eye, Heart, Plus, ShoppingBag, Star } from 'lucide-react'
import { useStore } from '../../hooks/useStore'
import { formatINR } from '../../utils/currency'

export default function ShopProductRow({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct, cart } = useStore()
  const wishlisted = isWishlisted(product.id)
  const cartItem = cart.find((item) => item.id === product.id)

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-chocolate/8 bg-pure shadow-[var(--shadow-soft)] transition-all duration-300 hover:border-caramel/40 hover:shadow-[var(--shadow-card)] sm:flex-row"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-cream-deep/60 sm:aspect-square sm:w-48">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-2.5 py-1 text-[11px] font-semibold text-chocolate shadow-xs">
            {product.badge}
          </span>
        )}
        {product.isEggless && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-pure/92 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 shadow-xs">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            Eggless
          </span>
        )}
      </div>

      {/* Info Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-caramel-dark">
            {product.category} · {product.weight}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-chocolate">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
            <span className="font-normal text-chocolate-muted">
              ({product.reviews})
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setQuickViewProduct(product)}
          className="mt-1.5 text-left font-display text-xl font-bold text-chocolate transition hover:text-caramel-dark"
        >
          {product.name}
        </button>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-chocolate-muted">
          {product.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-chocolate">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm font-medium text-chocolate-muted/75 line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={
                wishlisted
                  ? `Remove ${product.name} from wishlist`
                  : `Add ${product.name} to wishlist`
              }
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
                wishlisted
                  ? 'border-pink-deep bg-pink-deep text-pure'
                  : 'border-chocolate/15 bg-cream-soft text-chocolate hover:bg-pink-blush'
              }`}
            >
              <Heart className="h-4 w-4" fill={wishlisted ? 'currentColor' : 'none'} />
            </button>

            <button
              type="button"
              onClick={() => setQuickViewProduct(product)}
              aria-label={`Quick view ${product.name}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-chocolate/15 bg-cream-soft text-chocolate transition hover:bg-cream-deep"
            >
              <Eye className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => addToCart(product)}
              className="inline-flex items-center gap-1.5 rounded-full bg-chocolate px-4 py-2.5 text-xs font-semibold text-cream shadow-xs transition hover:bg-caramel-dark active:scale-95"
            >
              {cartItem ? (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add ({cartItem.quantity})</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
