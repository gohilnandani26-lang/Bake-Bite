import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react'
import { useStore } from '../../hooks/useStore'

const NAV_LINKS = [
  { label: 'Home', to: '/', sectionId: null },
  { label: 'About Us', to: '/about', sectionId: null },
  { label: 'Shop', to: '/shop', sectionId: 'featured-products' },
  { label: 'Categories', to: '/categories', sectionId: 'categories' },
  { label: 'Contact', to: '/contact', sectionId: null },
]

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const {
    cartCount,
    wishlist,
    setIsSearchOpen,
    setIsCartOpen,
    setIsWishlistOpen,
  } = useStore()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (event, item) => {
    setMobileMenuOpen(false)
    if (item.sectionId && location.pathname === '/') {
      event.preventDefault()
      const el = document.getElementById(item.sectionId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      return
    }
    if (item.to === '/' && location.pathname === '/') {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-all duration-300 ${
        scrolled
          ? 'border-chocolate/10 bg-cream/95 shadow-[0_6px_24px_-14px_rgba(74,41,24,0.2)] backdrop-blur-md'
          : 'border-chocolate/8 bg-cream-soft/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, NAV_LINKS[0])}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full shadow-sm transition-transform duration-300 group-hover:scale-105">
            <img src="/logo.png" alt="Bake & Bite logo" className="h-full w-full object-contain" />
          </span>
          <div className="leading-none">
            <span className="block font-display text-xl font-bold tracking-tight text-chocolate sm:text-2xl">
              Bake <span className="text-caramel">&amp;</span> Bite
            </span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.22em] text-chocolate-muted sm:block">
              Artisan Bakery
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname === item.to

            return (
              <Link
                key={item.label}
                to={item.to}
                onClick={(e) => handleNavClick(e, item)}
                className={`relative py-1 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-chocolate'
                    : 'text-chocolate-muted hover:text-chocolate'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavDot"
                    className="absolute inset-x-0 -bottom-0.5 mx-auto h-0.5 w-5 rounded-full bg-caramel"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search bakery products"
            className="flex h-10 w-10 items-center justify-center rounded-full text-chocolate transition hover:bg-cream-deep hover:text-chocolate-dark"
          >
            <Search className="h-[19px] w-[19px]" strokeWidth={1.9} />
          </button>

          <button
            type="button"
            onClick={() => setIsWishlistOpen(true)}
            aria-label={`Wishlist (${wishlist.length} items)`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-chocolate transition hover:bg-cream-deep hover:text-chocolate-dark"
          >
            <Heart className="h-[19px] w-[19px]" strokeWidth={1.9} />
            {wishlist.length > 0 && (
              <motion.span
                key={wishlist.length}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-pink-deep px-1 text-[10px] font-bold text-pure"
              >
                {wishlist.length}
              </motion.span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Cart (${cartCount} items)`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-chocolate transition hover:bg-cream-deep hover:text-chocolate-dark"
          >
            <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.9} />
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-chocolate px-1 text-[10px] font-bold text-cream"
              >
                {cartCount}
              </motion.span>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate('/account')}
            aria-label="Login or Account"
            className="hidden h-10 items-center gap-2 rounded-full border border-chocolate/15 bg-pure px-3.5 text-sm font-semibold text-chocolate transition hover:border-caramel hover:bg-cream-deep/60 sm:inline-flex"
          >
            <User className="h-4 w-4 text-caramel" strokeWidth={2} />
            <span>Account</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-full text-chocolate transition hover:bg-cream-deep lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={2} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            aria-label="Mobile Navigation"
            className="overflow-hidden border-t border-chocolate/10 bg-cream-soft lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={(e) => handleNavClick(e, item)}
                  className="rounded-xl px-4 py-3 text-base font-semibold text-chocolate transition hover:bg-cream-deep"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/account"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 flex items-center gap-2.5 rounded-xl bg-chocolate px-4 py-3 text-base font-semibold text-cream transition hover:bg-chocolate-dark"
              >
                <User className="h-4 w-4" />
                <span>Login / My Account</span>
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
