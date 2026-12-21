import { useCallback, useMemo, useRef, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { StoreContext } from './storeContextInstance'

export function StoreProvider({ children }) {
  const [cart, setCart] = useLocalStorage('bake-bite-cart', [])
  const [wishlist, setWishlist] = useLocalStorage('bake-bite-wishlist', [])
  const [activeCategory, setActiveCategory] = useState('All')

  // Interactive drawer & modal states for the Home Page experience
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isWishlistOpen, setIsWishlistOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState(null)

  // Toast notification state
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)

  const showToast = useCallback((message, variant = 'success') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current)
    }
    setToast({ id: Date.now(), message, variant })
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null)
    }, 2800)
  }, [])

  const addToCart = useCallback(
    (product, quantity = 1) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id)
        if (existing) {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            weight: product.weight,
            category: product.category,
            image: product.image,
            quantity,
          },
        ]
      })
      showToast(`${product.name} added to your cart`)
    },
    [setCart, showToast]
  )

  const updateCartQuantity = useCallback(
    (productId, delta) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.id === productId
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      )
    },
    [setCart]
  )

  const removeFromCart = useCallback(
    (productId) => {
      setCart((prev) => prev.filter((item) => item.id !== productId))
      showToast('Item removed from cart', 'info')
    },
    [setCart, showToast]
  )

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((prev) => {
        const exists = prev.some((item) => item.id === product.id)
        if (exists) {
          showToast(`${product.name} removed from wishlist`, 'info')
          return prev.filter((item) => item.id !== product.id)
        }
        showToast(`${product.name} saved to wishlist`)
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            weight: product.weight,
            category: product.category,
            image: product.image,
          },
        ]
      })
    },
    [setWishlist, showToast]
  )

  const isWishlisted = useCallback(
    (productId) => wishlist.some((item) => item.id === productId),
    [wishlist]
  )

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  )

  const cartSubtotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart]
  )

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      cartCount,
      cartSubtotal,
      activeCategory,
      setActiveCategory,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      toggleWishlist,
      isWishlisted,
      isSearchOpen,
      setIsSearchOpen,
      isCartOpen,
      setIsCartOpen,
      isWishlistOpen,
      setIsWishlistOpen,
      quickViewProduct,
      setQuickViewProduct,
      toast,
      showToast,
      dismissToast: () => setToast(null),
    }),
    [
      cart,
      wishlist,
      cartCount,
      cartSubtotal,
      activeCategory,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      toggleWishlist,
      isWishlisted,
      isSearchOpen,
      isCartOpen,
      isWishlistOpen,
      quickViewProduct,
      toast,
      showToast,
    ]
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
