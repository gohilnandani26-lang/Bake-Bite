import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import prodChocolateCake from '../../assets/prod-chocolate-cake.jpg'
import prodSnacksFlaky from '../../assets/prod-snacks-flaky.jpg'
import prodCroissant from '../../assets/prod-croissant.jpg'

const OCCASIONS = [
  {
    image: prodChocolateCake,
    alt: 'Rich chocolate drip birthday cake with piped rosettes',
    title: 'Birthday & Celebrations',
    description:
      'Belgian chocolate truffle cakes, berry cream sponges, and blush gift boxes ready to steal the table.',
    cta: 'Shop Cakes',
    to: '/shop?category=Cakes',
  },
  {
    image: prodSnacksFlaky,
    alt: 'Golden flaky pistachio puff bites for tea time',
    title: 'Evening Chai & Snacks',
    description:
      'Flaky pistachio puffs, crisp butter pretzels, spiced muffins, khari, and rusks baked for tea time.',
    cta: 'Shop Bakery Snacks',
    to: '/shop?category=Bakery%20Snacks',
  },
  {
    image: prodCroissant,
    alt: 'Freshly baked flaky French butter croissants with honey',
    title: 'Weekend Morning Brunch',
    description:
      'Warm country sourdough loaves, seeded multigrain bread, and golden 27-layer French butter croissants.',
    cta: 'Shop Bread',
    to: '/shop?category=Bread',
  },
]

export default function OccasionBanner() {
  return (
    <section className="bg-cream-soft py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-chocolate/10 bg-pink-blush/80 p-8 shadow-[var(--shadow-card)] sm:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel-dark">
              Curated For Every Moment
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-chocolate sm:text-4xl">
              Pick By Occasion
            </h2>
            <p className="mt-2.5 text-sm text-chocolate-muted sm:text-base">
              Not sure where to start? Jump straight to the shelf that matches your plans
              today.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {OCCASIONS.map(({ image, alt, title, description, cta, to }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group flex flex-col rounded-3xl border border-chocolate/8 bg-pure p-6 shadow-[var(--shadow-soft)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-cream-deep/60">
                  <img
                    src={image}
                    alt={alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-chocolate">
                  {title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-chocolate-muted">
                  {description}
                </p>
                <Link
                  to={to}
                  className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-chocolate transition hover:text-caramel-dark"
                >
                  <span>{cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
