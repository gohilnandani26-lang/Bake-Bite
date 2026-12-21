import { motion } from 'framer-motion'
import { Eye, Heart, Plus, ShoppingBag, Star } from 'lucide-react'
import { useStore } from '../../hooks/useStore'
import { formatINR } from '../../utils/currency'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct, cart } = useStore()
  const wishlisted = isWishlisted(product.id)
  const cartItem = cart.find((item) => item.id === product.id)

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-chocolate/8 bg-pure shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-hover)]"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-cream-deep/60">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Badge & Eggless Dot */}
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          {product.badge && (
            <span className="rounded-full bg-cream/95 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-chocolate shadow-sm backdrop-blur-xs">
              {product.badge}
            </span>
          )}
        </div>

        {/* Wishlist & Quick View Actions */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className={`flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur-xs transition ${
              wishlisted
                ? 'bg-pink-deep text-pure'
                : 'bg-pure/90 text-chocolate hover:bg-pink-blush hover:text-chocolate-dark'
            }`}
          >
            <Heart
              className="h-4 w-4 transition-transform duration-200 active:scale-125"
              fill={wishlisted ? 'currentColor' : 'none'}
              strokeWidth={2}
            />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-pure/90 text-chocolate opacity-0 shadow-sm backdrop-blur-xs transition duration-200 hover:bg-cream hover:text-chocolate-dark group-hover:translate-y-0 group-hover:opacity-100"
          >
            <Eye className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        {/* Veg Indicator (Indian bakery standard) */}
        {product.isEggless && (
          <span
            title="100% Eggless"
            className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-pure/92 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 shadow-xs backdrop-blur-xs"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            Eggless
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-chocolate-muted">
          <span className="font-medium text-caramel-dark">{product.category}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-chocolate">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setQuickViewProduct(product)}
          className="mt-1.5 text-left font-display text-lg font-semibold leading-snug text-chocolate transition hover:text-caramel-dark"
        >
          {product.name}
        </button>

        <p className="mt-1 text-xs font-medium text-chocolate-muted">{product.weight}</p>

        {/* Price + Add to Cart */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-bold text-chocolate">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs font-medium text-chocolate-muted/75 line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-1.5 rounded-full bg-chocolate px-3.5 py-2 text-xs font-semibold text-cream shadow-sm transition hover:bg-caramel-dark active:scale-95"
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
    </motion.article>
  )
}
