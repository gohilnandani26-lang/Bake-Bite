import { motion } from 'framer-motion'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'

const INFO_ITEMS = [
  {
    icon: MapPin,
    title: 'Visit Our Bakery',
    primary: '24 Blossom Lane, CG Road',
    secondary: 'Ahmedabad, Gujarat 380009',
    href: null,
    external: false,
  },
  {
    icon: Phone,
    title: 'Call Us Directly',
    primary: '+91 98250 41209',
    secondary: 'Quick help for live orders & pickups',
    href: 'tel:+919825041209',
    external: false,
  },
  {
    icon: Mail,
    title: 'Email Our Team',
    primary: 'hello@bakeandbite.in',
    secondary: 'Replies within 2–4 business hours',
    href: 'mailto:hello@bakeandbite.in',
    external: false,
  },
  {
    icon: Clock,
    title: 'Opening Hours',
    primary: '8:00 AM – 10:00 PM',
    secondary: 'Open all 7 days · Fresh batches hourly',
    href: null,
    external: false,
  },
]

export default function ContactInfoCards() {
  return (
    <section className="bg-cream-soft pb-6 pt-12 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INFO_ITEMS.map(({ icon: Icon, title, primary, secondary, href, external }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group rounded-3xl border border-chocolate/8 bg-pure p-6 text-center shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-caramel/40 hover:shadow-[var(--shadow-card)]"
            >
              <span className="mx-auto flex h-13 w-13 items-center justify-center rounded-2xl bg-pink-blush/80 text-chocolate transition-colors duration-300 group-hover:bg-chocolate group-hover:text-cream">
                <Icon className="h-5 w-5" strokeWidth={1.9} />
              </span>

              <h2 className="mt-4 font-display text-lg font-bold text-chocolate">
                {title}
              </h2>

              {href ? (
                <a
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  className="mt-1.5 block text-sm font-semibold text-caramel-dark transition hover:text-chocolate"
                >
                  {primary}
                </a>
              ) : (
                <p className="mt-1.5 text-sm font-semibold text-caramel-dark">{primary}</p>
              )}

              <p className="mt-1 text-xs leading-relaxed text-chocolate-muted">
                {secondary}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
