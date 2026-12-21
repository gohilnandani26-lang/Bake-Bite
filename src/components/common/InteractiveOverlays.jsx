import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Trash2,
  Truck,
  X,
} from 'lucide-react'
import { PRODUCTS } from '../../data/products'
import { FREE_DELIVERY_THRESHOLD } from '../../context/storeContextInstance'
import { useStore } from '../../hooks/useStore'
import { formatINR } from '../../utils/currency'

function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen, addToCart, setQuickViewProduct } = useStore()
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PRODUCTS.slice(0, 6)
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-chocolate-dark/45 p-4 pt-20 backdrop-blur-xs"
          onClick={() => setIsSearchOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-chocolate/10 bg-cream-soft shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-chocolate/10 px-5 py-4">
              <Search className="h-5 w-5 shrink-0 text-caramel" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search cakes, croissants, sourdough, donuts, pizza..."
                className="w-full bg-transparent text-base text-chocolate placeholder:text-chocolate-muted/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="rounded-full p-1.5 text-chocolate-muted transition hover:bg-cream-deep hover:text-chocolate"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4">
              <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-chocolate-muted">
                {query.trim() ? `Showing ${results.length} matches` : 'Popular Fresh Bakes'}
              </p>

              {results.length === 0 ? (
                <div className="py-10 text-center text-sm text-chocolate-muted">
                  No bakery items found for &ldquo;{query}&rdquo;. Try searching &ldquo;cake&rdquo;, &ldquo;bread&rdquo;, or &ldquo;cookies&rdquo;.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {results.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3 rounded-2xl border border-chocolate/6 bg-pure p-2.5 transition hover:border-caramel/40"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setIsSearchOpen(false)
                          setQuickViewProduct(product)
                        }}
                        className="h-16 w-16 shrink-0 overflow-hidden rounded-xl"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </button>
                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => {
                            setIsSearchOpen(false)
                            setQuickViewProduct(product)
                          }}
                          className="block truncate text-left text-sm font-semibold text-chocolate hover:text-caramel-dark"
                        >
                          {product.name}
                        </button>
                        <p className="text-xs text-chocolate-muted">{product.category}</p>
                        <div className="mt-1 flex items-center justify-between">
                          <span className="text-sm font-bold text-chocolate">
                            {formatINR(product.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => addToCart(product)}
                            className="rounded-full bg-chocolate px-2.5 py-1 text-[11px] font-semibold text-cream transition hover:bg-caramel-dark"
                          >
                            + Add
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function CartDrawer() {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    showToast,
  } = useStore()

  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal)
  const progress = Math.min(100, (cartSubtotal / FREE_DELIVERY_THRESHOLD) * 100)

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-chocolate-dark/45 backdrop-blur-xs"
          onClick={() => setIsCartOpen(false)}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-cream-soft shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-chocolate/10 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-chocolate" />
                <h2 className="font-display text-xl font-bold text-chocolate">Your Cart</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
                className="rounded-full p-1.5 text-chocolate-muted transition hover:bg-cream-deep hover:text-chocolate"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Delivery Progress */}
            {cart.length > 0 && (
              <div className="border-b border-chocolate/10 bg-cream px-6 py-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-chocolate">
                  <Truck className="h-4 w-4 text-caramel-dark" />
                  {remainingForFreeDelivery === 0 ? (
                    <span>You&apos;ve unlocked Free Home Delivery!</span>
                  ) : (
                    <span>
                      Add {formatINR(remainingForFreeDelivery)} more for Free Delivery
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-chocolate/10">
                  <div
                    className="h-full rounded-full bg-caramel transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cream-deep text-caramel">
                    <ShoppingBag className="h-8 w-8" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-chocolate">
                    Your basket is empty
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm text-chocolate-muted">
                    Explore our fresh cakes, warm breads, flaky croissants, and sweet treats.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false)
                      document.getElementById('featured-products')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="mt-6 rounded-full bg-chocolate px-6 py-2.5 text-sm font-semibold text-cream transition hover:bg-caramel-dark"
                  >
                    Browse Fresh Bakes
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3.5 rounded-2xl border border-chocolate/8 bg-pure p-3 shadow-xs"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 shrink-0 rounded-xl object-cover"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-display text-sm font-semibold text-chocolate">
                              {item.name}
                            </h4>
                            <p className="text-xs text-chocolate-muted">{item.weight}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-chocolate-muted/70 transition hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-chocolate/15 bg-cream-soft">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-chocolate hover:text-caramel-dark"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-6 text-center text-xs font-bold text-chocolate">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.id, 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-chocolate hover:text-caramel-dark"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-chocolate">
                            {formatINR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-chocolate/10 bg-pure px-6 py-5">
                <div className="flex items-center justify-between text-sm text-chocolate-muted">
                  <span>Delivery</span>
                  <span className="font-semibold text-emerald-700">
                    {remainingForFreeDelivery === 0 ? 'FREE' : formatINR(49)}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-base font-bold text-chocolate">
                  <span>Subtotal</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    showToast('Checkout page will be created after your approval!', 'info')
                  }}
                  className="mt-4 w-full rounded-full bg-chocolate py-3 text-sm font-semibold text-cream shadow-sm transition hover:bg-caramel-dark"
                >
                  Proceed to Checkout
                </button>
                <p className="mt-2 text-center text-[11px] text-chocolate-muted">
                  Home delivery &amp; shop pickup available at checkout
                </p>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function WishlistDrawer() {
  const { isWishlistOpen, setIsWishlistOpen, wishlist, toggleWishlist, addToCart } =
    useStore()

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-chocolate-dark/45 backdrop-blur-xs"
          onClick={() => setIsWishlistOpen(false)}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-cream-soft shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-chocolate/10 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <Heart className="h-5 w-5 text-pink-deep" fill="currentColor" />
                <h2 className="font-display text-xl font-bold text-chocolate">
                  Saved Treats
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsWishlistOpen(false)}
                aria-label="Close wishlist"
                className="rounded-full p-1.5 text-chocolate-muted transition hover:bg-cream-deep hover:text-chocolate"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {wishlist.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-pink-blush text-pink-deep">
                    <Heart className="h-8 w-8" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-chocolate">
                    No favourites saved yet
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm text-chocolate-muted">
                    Tap the heart icon on any cake, pastry, or cookie to save it here for later.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {wishlist.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3.5 rounded-2xl border border-chocolate/8 bg-pure p-3 shadow-xs"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 shrink-0 rounded-xl object-cover"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <h4 className="font-display text-sm font-semibold text-chocolate">
                            {item.name}
                          </h4>
                          <p className="text-xs font-bold text-chocolate-muted">
                            {formatINR(item.price)}
                          </p>
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => addToCart(item)}
                            className="rounded-full bg-chocolate px-3 py-1.5 text-xs font-semibold text-cream transition hover:bg-caramel-dark"
                          >
                            Move to Cart
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(item)}
                            className="rounded-full border border-chocolate/15 px-3 py-1.5 text-xs font-semibold text-chocolate-muted transition hover:border-red-300 hover:text-red-600"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isWishlisted } =
    useStore()
  const [qty, setQty] = useState(1)

  const handleClose = () => {
    setQuickViewProduct(null)
    setQty(1)
  }

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-chocolate-dark/50 p-4 backdrop-blur-xs"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-3xl bg-cream-soft shadow-2xl md:grid-cols-2"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close product preview"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-pure/90 text-chocolate shadow-sm transition hover:bg-cream"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-square bg-cream-deep md:aspect-auto md:h-full">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col p-6 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-caramel-dark">
                {quickViewProduct.category}
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-chocolate">
                {quickViewProduct.name}
              </h3>

              <div className="mt-2 flex items-center gap-3 text-sm">
                <span className="inline-flex items-center gap-1 font-semibold text-chocolate">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {quickViewProduct.rating.toFixed(1)}
                </span>
                <span className="text-chocolate-muted">
                  ({quickViewProduct.reviews} reviews)
                </span>
                <span className="text-chocolate-muted">· {quickViewProduct.weight}</span>
              </div>

              <div className="mt-4 flex items-baseline gap-2.5">
                <span className="text-2xl font-bold text-chocolate">
                  {formatINR(quickViewProduct.price)}
                </span>
                {quickViewProduct.originalPrice && (
                  <span className="text-sm text-chocolate-muted line-through">
                    {formatINR(quickViewProduct.originalPrice)}
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-chocolate-muted">
                {quickViewProduct.description}
              </p>

              {quickViewProduct.ingredients && (
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-chocolate">
                    Key Ingredients
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {quickViewProduct.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="rounded-full border border-chocolate/10 bg-pure px-2.5 py-1 text-[11px] font-medium text-chocolate-muted"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-auto pt-6">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center rounded-full border border-chocolate/15 bg-pure px-1">
                    <button
                      type="button"
                      onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                      aria-label="Decrease quantity"
                      className="p-2 text-chocolate hover:text-caramel-dark"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-7 text-center text-sm font-bold text-chocolate">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((prev) => prev + 1)}
                      aria-label="Increase quantity"
                      className="p-2 text-chocolate hover:text-caramel-dark"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      addToCart(quickViewProduct, qty)
                      handleClose()
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-chocolate px-5 py-3 text-sm font-semibold text-cream transition hover:bg-caramel-dark"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Add {formatINR(quickViewProduct.price * qty)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(quickViewProduct)}
                    aria-label="Toggle wishlist"
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition ${
                      isWishlisted(quickViewProduct.id)
                        ? 'border-pink-deep bg-pink-deep text-pure'
                        : 'border-chocolate/15 bg-pure text-chocolate hover:bg-pink-blush'
                    }`}
                  >
                    <Heart
                      className="h-4 w-4"
                      fill={isWishlisted(quickViewProduct.id) ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>
                <div className="mt-3 text-center">
                  <Link
                    to="/shop"
                    onClick={handleClose}
                    className="text-xs font-semibold text-caramel-dark underline underline-offset-4 hover:text-chocolate"
                  >
                    Full product details page coming next
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ToastBanner() {
  const { toast, dismissToast } = useStore()

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          className="fixed bottom-5 right-5 z-[60] flex max-w-sm items-center gap-2.5 rounded-2xl border border-chocolate/10 bg-chocolate-dark px-4 py-3 text-sm font-medium text-cream shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-pink-soft" />
          <span className="flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="text-cream/60 hover:text-cream"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function InteractiveOverlays() {
  return (
    <>
      <SearchOverlay />
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <ToastBanner />
    </>
  )
}
