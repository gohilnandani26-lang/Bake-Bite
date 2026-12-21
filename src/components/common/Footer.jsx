import { Link, useLocation } from 'react-router-dom'
import { Croissant, Mail, MapPin, Phone, Clock } from 'lucide-react'

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Shop All', to: '/shop', sectionId: 'featured-products' },
  { label: 'Categories', to: '/categories', sectionId: 'categories' },
  { label: 'Contact', to: '/contact' },
]

const SUPPORT_LINKS = [
  { label: 'Delivery Information', to: '/contact' },
  { label: 'Custom Celebration Cakes', to: '/contact' },
  { label: 'Track Your Order', to: '/account' },
  { label: 'Freshness Guarantee', to: '/about' },
  { label: 'Pickup Locations', to: '/contact' },
]

function InstagramIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function FacebookIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function XSocialIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 4l16 16" />
      <path d="M20 4L4 20" />
    </svg>
  )
}

const SOCIALS = [
  { label: 'Instagram', icon: InstagramIcon, href: '#footer-social' },
  { label: 'Facebook', icon: FacebookIcon, href: '#footer-social' },
  { label: 'X / Twitter', icon: XSocialIcon, href: '#footer-social' },
]

export default function Footer() {
  const location = useLocation()

  const handleLinkClick = (event, item) => {
    if (item.sectionId && location.pathname === '/') {
      event.preventDefault()
      document.getElementById(item.sectionId)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer id="footer-social" className="bg-chocolate-dark text-cream">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-caramel text-cream">
                <Croissant className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <span className="font-display text-2xl font-bold tracking-tight text-cream">
                Bake <span className="text-pink-soft">&amp;</span> Bite
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/80">
              Small-batch artisan bakery crafting celebration cakes, sourdough loaves,
              flaky croissants, cookies, and savoury tea-time bites every morning.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {SOCIALS.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => e.preventDefault()}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/10 text-cream transition hover:bg-caramel hover:text-pure"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-pure">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    onClick={(e) => handleLinkClick(e, item)}
                    className="transition hover:text-pink-soft"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="font-display text-lg font-semibold text-pure">
              Customer Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              {SUPPORT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="transition hover:text-pink-soft">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-display text-lg font-semibold text-pure">
              Visit &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pink-soft" />
                <span>24 Blossom Lane, CG Road, Ahmedabad, Gujarat 380009</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-pink-soft" />
                <a href="tel:+919825041209" className="transition hover:text-pink-soft">
                  +91 98250 41209
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-pink-soft" />
                <a
                  href="mailto:hello@bakeandbite.in"
                  className="transition hover:text-pink-soft"
                >
                  hello@bakeandbite.in
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-pink-soft" />
                <span>Daily: 8:00 AM – 10:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cream/15 pt-6 text-xs text-cream/70 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Bake &amp; Bite Bakery. All rights reserved.</p>
          <p>Freshly baked in small batches · Same-day delivery &amp; shop pickup</p>
        </div>
      </div>
    </footer>
  )
}
