import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
  Truck,
} from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { useStore } from '../hooks/useStore'
import { formatINR } from '../utils/currency'
import ProductCard from '../components/products/ProductCard'

export default function ProductDetailsPage() {
  const { id } = useParams()
  const { addToCart, toggleWishlist, isWishlisted, setIsCartOpen } = useStore()
  const [quantity, setQuantity] = useState(1)

  const product = useMemo(() => PRODUCTS.find((item) => item.id === id), [id])

  const relatedProducts = useMemo(() => {
    if (!product) return []
    const sameCategory = PRODUCTS.filter(
      (item) => item.category === product.category && item.id !== product.id
    )
    const fallback = PRODUCTS.filter(
      (item) => item.category !== product.category && item.id !== product.id
    )
    return [...sameCategory, ...fallback].slice(0, 4)
  }, [product])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [id])

  if (!product) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-cream px-4 py-20">
        <div className="max-w-md rounded-3xl border border-chocolate/10 bg-pure p-8 text-center shadow-[var(--shadow-card)]">
          <h1 className="font-display text-2xl font-bold text-chocolate">
            Product Not Found
          </h1>
          <p className="mt-2 text-sm text-chocolate-muted">
            We couldn&apos;t find the bakery item you were looking for. It may have moved
            or been updated.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-chocolate px-6 py-2.5 text-sm font-semibold text-cream transition hover:bg-chocolate-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Shop</span>
          </Link>
        </div>
      </main>
    )
  }

  const wishlisted = isWishlisted(product.id)
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <main className="bg-cream-soft">
      {/* Breadcrumb Bar */}
      <section className="bg-cream pb-6 pt-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-chocolate-muted sm:text-sm"
          >
            <Link to="/" className="transition hover:text-chocolate">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-caramel" />
            <Link to="/shop" className="transition hover:text-chocolate">
              Shop
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-caramel" />
            <Link
              to={`/shop?category=${encodeURIComponent(product.category)}`}
              className="transition hover:text-chocolate"
            >
              {product.category}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-caramel" />
            <span className="truncate font-semibold text-chocolate">{product.name}</span>
          </nav>
        </div>
      </section>

      {/* Main Product Showcase */}
      <section className="bg-cream pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 rounded-[2rem] border border-chocolate/10 bg-pure p-5 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
            {/* Image Column */}
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="relative overflow-hidden rounded-3xl bg-cream-deep/60 lg:col-span-6"
            >
              <img
                src={product.image}
                alt={product.name}
                className="aspect-square w-full object-cover"
              />

              <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                {product.badge && (
                  <span className="rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-chocolate shadow-xs backdrop-blur-xs">
                    {product.badge}
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="rounded-full bg-pink-deep px-3 py-1 text-xs font-bold text-pure shadow-xs">
                    {discountPercent}% OFF
                  </span>
                )}
              </div>

              {product.isEggless && (
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-pure/95 px-3 py-1 text-xs font-semibold text-emerald-800 shadow-xs">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                  100% Eggless
                </span>
              )}
            </motion.div>

            {/* Details Column */}
            <div className="flex flex-col lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel-dark">
                {product.category}
              </span>

              <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-chocolate sm:text-4xl">
                {product.name}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                <span className="inline-flex items-center gap-1 rounded-full bg-cream px-3 py-1 font-semibold text-chocolate">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-chocolate-muted">
                  ({product.reviews} customer reviews)
                </span>
                <span className="text-chocolate-muted">· {product.weight}</span>
              </div>

              <div className="mt-6 flex items-baseline gap-3">
                <span className="text-3xl font-bold text-chocolate">
                  {formatINR(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-lg font-medium text-chocolate-muted/75 line-through">
                    {formatINR(product.originalPrice)}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-chocolate-muted">
                Inclusive of all taxes · Baked fresh every morning
              </p>

              <p className="mt-6 text-sm leading-relaxed text-chocolate-muted sm:text-base">
                {product.description}
              </p>

              {product.ingredients && product.ingredients.length > 0 && (
                <div className="mt-6">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-chocolate">
                    Key Ingredients
                  </h2>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.ingredients.map((ingredient) => (
                      <span
                        key={ingredient}
                        className="rounded-full border border-chocolate/12 bg-cream-soft px-3 py-1 text-xs font-medium text-chocolate"
                      >
                        {ingredient}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-chocolate/15 bg-cream-soft px-1.5 py-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    aria-label="Decrease quantity"
                    className="rounded-full p-2 text-chocolate transition hover:bg-cream-deep"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-8 text-center text-sm font-bold text-chocolate">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => prev + 1)}
                    aria-label="Increase quantity"
                    className="rounded-full p-2 text-chocolate transition hover:bg-cream-deep"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, quantity)
                    setIsCartOpen(true)
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-chocolate px-7 py-3.5 text-sm font-semibold text-cream shadow-md transition hover:bg-chocolate-dark active:scale-95"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add to Cart — {formatINR(product.price * quantity)}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label={
                    wishlisted
                      ? `Remove ${product.name} from wishlist`
                      : `Add ${product.name} to wishlist`
                  }
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition ${
                    wishlisted
                      ? 'border-pink-deep bg-pink-deep text-pure'
                      : 'border-chocolate/15 bg-cream-soft text-chocolate hover:bg-pink-blush'
                  }`}
                >
                  <Heart className="h-5 w-5" fill={wishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Service Highlights */}
              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-chocolate/10 pt-6 sm:grid-cols-3">
                <div className="flex items-center gap-2.5 text-xs font-medium text-chocolate">
                  <Truck className="h-4.5 w-4.5 shrink-0 text-caramel-dark" />
                  <span>Free delivery above ₹499</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-chocolate">
                  <Store className="h-4.5 w-4.5 shrink-0 text-caramel-dark" />
                  <span>Same-day shop pickup</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-chocolate">
                  <ShieldCheck className="h-4.5 w-4.5 shrink-0 text-caramel-dark" />
                  <span>Freshness guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-cream-soft py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel-dark">
                  Pairs Perfectly With
                </span>
                <h2 className="mt-1.5 font-display text-3xl font-bold text-chocolate">
                  You May Also Love
                </h2>
              </div>
              <Link
                to="/shop"
                className="text-sm font-semibold text-chocolate underline underline-offset-4 transition hover:text-caramel-dark"
              >
                Browse Full Menu
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item, idx) => (
                <ProductCard key={item.id} product={item} index={idx} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
