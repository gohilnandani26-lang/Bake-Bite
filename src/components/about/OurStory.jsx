import { motion } from 'framer-motion'
import { Award, CalendarHeart, MapPin } from 'lucide-react'
import prodMultigrainBread from '../../assets/biskit.jpg'

const MILESTONES = [
  {
    year: '2018',
    icon: CalendarHeart,
    title: 'First Small-Batch Kitchen',
    text: 'Opened our doors on CG Road with twelve classic recipes, a stone hearth, and a dream to bake honest bread and cakes without shortcuts.',
  },
  {
    year: '2021',
    icon: Award,
    title: '100% Eggless Patisserie Line',
    text: 'Perfected our signature eggless chocolate ganache cakes, butter croissants, and delicate cream pastries loved by families across the city.',
  },
  {
    year: 'Today',
    icon: MapPin,
    title: 'Freshly Delivered Online',
    text: 'Over fifty daily bakes — from sourdough loaves and wood-fired pizzas to crispy puffs and khari — delivered chilled or warm straight to your door.',
  },
]

export default function OurStory() {
  return (
    <section className="bg-cream-soft py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Image Side */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative lg:col-span-5"
        >
          <div className="overflow-hidden rounded-[2rem] border-4 border-pure bg-cream-deep shadow-[var(--shadow-card)]">
            <img
              src={prodMultigrainBread}
              alt="Freshly baked seeded multigrain loaves resting on a rustic board"
              loading="lazy"
              className="aspect-[4/4] w-full object-cover"
            />
          </div>
          <div className="mt-4 rounded-2xl border border-chocolate/10 bg-pure px-5 py-4 shadow-md sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:max-w-[230px]">
            <p className="font-display text-lg font-bold text-chocolate">
              &ldquo;Real butter, patience &amp; warmth.&rdquo;
            </p>
            <p className="mt-1 text-xs font-medium text-caramel-dark">
              — Ananya Patel, Founder
            </p>
          </div>
        </motion.div>

        {/* Story & Timeline Side */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel-dark">
            How It Began
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-bold leading-tight text-chocolate sm:text-4xl">
            From a Family Recipe Notebook to Your Neighbourhood Bakery
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-chocolate-muted sm:text-base">
            We believe great bakery food should smell like real roasted butter, dark cocoa,
            and freshly milled wheat the moment you open the box. Every morning before dawn,
            our bakers fold dough by hand, whisk small batches of mascarpone and ganache, and
            bake in timed waves so whether you order at 9 AM or 7 PM, it tastes freshly pulled
            from the oven.
          </p>

          <div className="mt-8 space-y-5">
            {MILESTONES.map(({ year, icon: Icon, title, text }) => (
              <div
                key={year}
                className="flex gap-4 rounded-2xl border border-chocolate/8 bg-pure p-4 shadow-[var(--shadow-soft)]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cream text-caramel-dark">
                  <Icon className="h-5 w-5" strokeWidth={1.9} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-pink-blush px-2.5 py-0.5 text-[11px] font-bold text-chocolate">
                      {year}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-chocolate">
                      {title}
                    </h3>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-chocolate-muted">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
