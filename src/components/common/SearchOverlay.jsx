import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Plus, Search, ShoppingBag, Star, X } from 'lucide-react'
import { PRODUCTS } from '../../data/products'
import { useStore } from '../../hooks/useStore'
import { formatINR } from '../../utils/currency'
import { searchProducts } from '../../utils/search'

export default function SearchOverlay() {
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const {
    isSearchOpen,
    setIsSearchOpen,
    addToCart,
    cart,
    toggleWishlist,
    isWishlisted,
  } = useStore()

  const [query, setQuery] = useState('')

  // Keyboard shortcuts: Ctrl/Cmd+K or "/" opens, Escape closes
  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target
      const isTyping =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setIsSearchOpen((prev) => !prev)
        return
      }

      if (event.key === '/' && !isTyping && !isSearchOpen) {
        event.preventDefault()
        setIsSearchOpen(true)
        return
      }

      if (event.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isSearchOpen, setIsSearchOpen])

  // Auto-focus search input whenever opened
  useEffect(() => {
    if (!isSearchOpen) return
    const timer = window.setTimeout(() => {
      inputRef.current?.focus()
    }, 60)
    return () => window.clearTimeout(timer)
  }, [isSearchOpen])

  const filteredResults = useMemo(() => {
    if (!query.trim()) return PRODUCTS.slice(0, 6)
    return searchProducts(PRODUCTS, query)
  }, [query])

  const handleFormSubmit = (event) => {
    event.preventDefault()
    if (!query.trim()) return
    setIsSearchOpen(false)
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`)
  }

  const handleProductOpen = (product) => {
    setIsSearchOpen(false)
    navigate(`/product/${product.id}`)
  }

  const handleClose = () => {
    setIsSearchOpen(false)
  }

  const getCartQuantity = (productId) =>
    cart.find((item) => item.id === productId)?.quantity || 0

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-chocolate-dark/45 p-3 pt-16 backdrop-blur-xs sm:p-4 sm:pt-20"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Search Bake & Bite products"
            className="flex max-h-[82vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-chocolate/10 bg-cream-soft shadow-2xl"
          >
            {/* Search Input Header */}
            <form
              onSubmit={handleFormSubmit}
              className="flex items-center gap-2.5 border-b border-chocolate/10 bg-pure px-4 py-3.5 sm:gap-3 sm:px-5 sm:py-4"
            >
              <Search className="h-5 w-5 shrink-0 text-caramel" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by product name or price (e.g. ₹200)..."
                aria-label="Search bakery products by name or price"
                className="w-full bg-transparent text-sm text-chocolate placeholder:text-chocolate-muted/70 focus:outline-none sm:text-base"
              />

              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    inputRef.current?.focus()
                  }}
                  aria-label="Clear search query"
                  className="rounded-full p-1.5 text-chocolate-muted transition hover:bg-cream-deep hover:text-chocolate"
                >
                  <X className="h-4 w-4" />
                </button>
              )}

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close search"
                className="rounded-full p-1.5 text-chocolate-muted transition hover:bg-cream-deep hover:text-chocolate"
              >
                <X className="h-5 w-5" />
              </button>
            </form>

            {/* Live Search Results */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between px-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-chocolate-muted">
                  {query.trim()
                    ? `${filteredResults.length} ${filteredResults.length === 1 ? 'Match' : 'Matches'}`
                    : 'Fresh Bakery Picks'}
                </p>
                {query.trim() && (
                  <p className="text-[11px] text-chocolate-muted">
                    Press <strong className="text-chocolate">Enter</strong> to view in Shop
                  </p>
                )}
              </div>

              {filteredResults.length === 0 ? (
                <div className="rounded-2xl border border-chocolate/8 bg-pure px-6 py-10 text-center">
                  <p className="font-display text-lg font-bold text-chocolate">
                    No products found
                  </p>
                  <p className="mx-auto mt-1 max-w-sm text-sm text-chocolate-muted">
                    No match for &ldquo;{query}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('')
                      inputRef.current?.focus()
                    }}
                    className="mt-4 rounded-full bg-chocolate px-5 py-2 text-xs font-semibold text-cream transition hover:bg-caramel-dark"
                  >
                    Reset Search
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {filteredResults.map((product) => {
                    const wishlisted = isWishlisted(product.id)
                    const qtyInCart = getCartQuantity(product.id)

                    return (
                      <div
                        key={product.id}
                        className="group flex items-center gap-3 rounded-2xl border border-chocolate/8 bg-pure p-2.5 transition hover:border-caramel/45 hover:shadow-[var(--shadow-soft)]"
                      >
                        <button
                          type="button"
                          onClick={() => handleProductOpen(product)}
                          className="relative h-18 w-18 shrink-0 overflow-hidden rounded-xl bg-cream-deep/60"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          {product.isEggless && (
                            <span
                              title="100% Eggless"
                              className="absolute bottom-1 left-1 h-2.5 w-2.5 rounded-full border border-pure bg-emerald-600"
                            />
                          )}
                        </button>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => handleProductOpen(product)}
                              className="block truncate text-left font-display text-sm font-bold text-chocolate hover:text-caramel-dark"
                            >
                              {product.name}
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(product)}
                              aria-label={
                                wishlisted
                                  ? `Remove ${product.name} from wishlist`
                                  : `Add ${product.name} to wishlist`
                              }
                              className={`shrink-0 rounded-full p-1 transition ${
                                wishlisted
                                  ? 'text-pink-deep'
                                  : 'text-chocolate-muted/60 hover:text-pink-deep'
                              }`}
                            >
                              <Heart
                                className="h-3.5 w-3.5"
                                fill={wishlisted ? 'currentColor' : 'none'}
                              />
                            </button>
                          </div>

                          <div className="mt-0.5 flex items-center gap-2 text-[11px] text-chocolate-muted">
                            <span className="truncate">{product.category}</span>
                            <span>·</span>
                            <span className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-chocolate">
                              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                              {product.rating.toFixed(1)}
                            </span>
                          </div>

                          <div className="mt-1.5 flex items-center justify-between gap-2">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-sm font-bold text-chocolate">
                                {formatINR(product.price)}
                              </span>
                              {product.originalPrice && (
                                <span className="text-[11px] text-chocolate-muted/70 line-through">
                                  {formatINR(product.originalPrice)}
                                </span>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => addToCart(product)}
                              className="inline-flex items-center gap-1 rounded-full bg-chocolate px-2.5 py-1 text-[11px] font-semibold text-cream transition hover:bg-caramel-dark active:scale-95"
                            >
                              {qtyInCart > 0 ? (
                                <>
                                  <Plus className="h-3 w-3" />
                                  <span>{qtyInCart}</span>
                                </>
                              ) : (
                                <>
                                  <ShoppingBag className="h-3 w-3" />
                                  <span>Add</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
