import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  BadgeCheck,
  MessageSquarePlus,
  Quote,
  Star,
  X,
} from 'lucide-react'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { useStore } from '../../hooks/useStore'

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Priya Shah',
    initials: 'PS',
    location: 'Mota varacha,Surat',
    product: 'Belgian Chocolate Truffle Cake',
    rating: 5,
    date: '2 days ago',
    comment:
      'Ordered this for my mother’s birthday and every single guest asked where it was from. Moist eggless sponge, silky dark ganache, and arrived chilled right on time.',
    avatarClass: 'bg-pink-blush text-chocolate',
  },
  {
    id: 'rev-2',
    name: 'Rohan Kulkarni',
    initials: 'RK',
    location: 'katargam,Surat',
    product: 'French Butter Croissant',
    rating: 5,
    date: '1 week ago',
    comment:
      'Proper flaky lamination that smells of real cultured butter the second you open the box. Paired with morning filter coffee, these beat every café in town.',
    avatarClass: 'bg-cream-deep text-chocolate',
  },
  {
    id: 'rev-3',
    name: 'Meera Joshi',
    initials: 'MJ',
    location: 'valenja,Surat',
    product: 'Assorted Glazed Brioche Donuts',
    rating: 5,
    date: '2 weeks ago',
    comment:
      'The blush strawberry glaze is light and fruity rather than overly sweet. Packed beautifully in a neat cream box — my kids finished all four before evening!',
    avatarClass: 'bg-caramel/25 text-chocolate',
  },
  {
    id: 'rev-4',
    name: 'Devansh Patel',
    initials: 'DP',
    location: 'kamrej,Surat',
    product: 'Artisan Country Sourdough',
    rating: 5,
    date: '3 weeks ago',
    comment:
      'Finally found honest sourdough in Ahmedabad with a blistered golden crust and soft airy crumb. Express shop pickup from CG Road took barely 20 minutes.',
    avatarClass: 'bg-cream-deep text-caramel-dark',
  },
  {
    id: 'rev-5',
    name: 'Anjali Desai',
    initials: 'AD',
    location: 'kapodra,Surat',
    product: 'Sea-Salt Choco Chunk Cookies',
    rating: 5,
    date: '1 month ago',
    comment:
      'Crisp caramelized edges, melty bittersweet chocolate chunks, and that tiny hint of sea salt — pure comfort. We keep reordering two packs every weekend.',
    avatarClass: 'bg-pink-blush/90 text-chocolate-dark',
  },
  {
    id: 'rev-6',
    name: 'Siddharth Verma',
    initials: 'SV',
    location: 'parvat-patiya,Surat',
    product: 'Honey Pistachio Puff Bites',
    rating: 4,
    date: '1 month ago',
    comment:
      'Ordered these alongside a cake for a family dinner. Crisp flaky layers with generous roasted pistachios — a massive hit with our evening masala chai.',
    avatarClass: 'bg-caramel/20 text-chocolate',
  },
]

const AVATAR_TONES = [
  'bg-pink-blush text-chocolate',
  'bg-cream-deep text-chocolate',
  'bg-caramel/25 text-chocolate',
]

function StarRow({ rating, size = 'sm' }) {
  const iconClass = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${iconClass} ${star <= rating
              ? 'fill-amber-400 text-amber-400'
              : 'fill-chocolate/10 text-chocolate/15'
            }`}
        />
      ))}
    </div>
  )
}

export default function CustomerReviews() {
  const [reviews, setReviews] = useLocalStorage('bake-bite-reviews', INITIAL_REVIEWS)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [form, setForm] = useState({
    name: '',
    location: '',
    product: '',
    rating: 5,
    comment: '',
  })
  const [error, setError] = useState('')
  const { showToast } = useStore()

  const totalCount = 1240 + (reviews.length - INITIAL_REVIEWS.length)
  const averageRating = (
    reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length
  ).toFixed(1)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || form.name.trim().length < 2) {
      setError('Please enter your name.')
      return
    }
    if (!form.comment.trim() || form.comment.trim().length < 12) {
      setError('Please share a short note about what you loved (at least 12 characters).')
      return
    }

    const initials = form.name
      .trim()
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()

    const newReview = {
      id: `rev-${Date.now()}`,
      name: form.name.trim(),
      initials,
      location: form.location.trim() || 'Ahmedabad',
      product: form.product.trim() || 'Bake & Bite Treat',
      rating: form.rating,
      date: 'Just now',
      comment: form.comment.trim(),
      avatarClass: AVATAR_TONES[reviews.length % AVATAR_TONES.length],
    }

    setReviews((prev) => [newReview, ...prev])
    setForm({ name: '', location: '', product: '', rating: 5, comment: '' })
    setError('')
    setIsFormOpen(false)
    showToast('Thank you for sharing your review!')
  }

  return (
    <section
      id="customer-reviews"
      className="relative overflow-hidden bg-cream-soft py-16 sm:py-24"
    >
      {/* Soft decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-pink-soft/22 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-caramel/16 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel-dark">
              Loved Across the City
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-chocolate sm:text-4xl">
              What Our <span className="italic text-caramel-dark">Customers</span> Say
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-chocolate-muted sm:text-base">
              Honest words from families, birthday hosts, and morning pastry lovers who
              make Bake &amp; Bite part of their everyday celebrations.
            </p>
          </div>

          {/* Summary Rating Pill + Write Review Button */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3.5 rounded-2xl border border-chocolate/10 bg-pure px-5 py-3 shadow-[var(--shadow-soft)]">
              <span className="font-display text-3xl font-bold leading-none text-chocolate">
                {averageRating}
              </span>
              <div>
                <StarRow rating={5} size="md" />
                <p className="mt-0.5 text-[11px] font-medium text-chocolate-muted">
                  From {totalCount.toLocaleString('en-IN')}+ orders
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsFormOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-chocolate/20 bg-pure px-5 py-3 text-xs font-semibold text-chocolate shadow-xs transition hover:border-caramel hover:bg-cream sm:text-sm"
            >
              {isFormOpen ? (
                <>
                  <X className="h-4 w-4 text-caramel-dark" />
                  <span>Close Form</span>
                </>
              ) : (
                <>
                  <MessageSquarePlus className="h-4 w-4 text-caramel-dark" />
                  <span>Write a Review</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Collapsible Review Form */}
        <AnimatePresence initial={false}>
          {isFormOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28 }}
              className="overflow-hidden"
            >
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 rounded-3xl border border-chocolate/10 bg-pure p-6 shadow-[var(--shadow-card)] sm:p-8"
              >
                <h3 className="font-display text-2xl font-bold text-chocolate">
                  Share Your Bake &amp; Bite Moment
                </h3>
                <p className="mt-1 text-sm text-chocolate-muted">
                  Tried a cake, croissant, or snack box recently? Tell fellow bakery lovers
                  what you thought.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="rev-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-chocolate"
                    >
                      Your Name *
                    </label>
                    <input
                      id="rev-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                        if (error) setError('')
                      }}
                      placeholder="e.g. Kavya Patel"
                      className="w-full rounded-2xl border border-chocolate/15 bg-cream-soft/60 px-4 py-2.5 text-sm text-chocolate placeholder:text-chocolate-muted/65 focus:border-caramel focus:bg-pure focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rev-location"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-chocolate"
                    >
                      Area / City
                    </label>
                    <input
                      id="rev-location"
                      type="text"
                      value={form.location}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, location: e.target.value }))
                      }
                      placeholder="e.g. Satellite, Ahmedabad"
                      className="w-full rounded-2xl border border-chocolate/15 bg-cream-soft/60 px-4 py-2.5 text-sm text-chocolate placeholder:text-chocolate-muted/65 focus:border-caramel focus:bg-pure focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rev-product"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-chocolate"
                    >
                      Item Ordered
                    </label>
                    <input
                      id="rev-product"
                      type="text"
                      value={form.product}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, product: e.target.value }))
                      }
                      placeholder="e.g. Chocolate Truffle Cake"
                      className="w-full rounded-2xl border border-chocolate/15 bg-cream-soft/60 px-4 py-2.5 text-sm text-chocolate placeholder:text-chocolate-muted/65 focus:border-caramel focus:bg-pure focus:outline-none"
                    />
                  </div>
                </div>

                {/* Star Rating Picker */}
                <div className="mt-4">
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-chocolate">
                    Your Rating
                  </p>
                  <div className="inline-flex items-center gap-1 rounded-full border border-chocolate/12 bg-cream-soft px-3 py-1.5">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, rating: num }))}
                        aria-label={`Rate ${num} star${num > 1 ? 's' : ''}`}
                        className="p-0.5 transition hover:scale-110"
                      >
                        <Star
                          className={`h-5 w-5 ${num <= form.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'fill-chocolate/10 text-chocolate/20'
                            }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="rev-comment"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-chocolate"
                  >
                    Your Review *
                  </label>
                  <textarea
                    id="rev-comment"
                    rows={3}
                    value={form.comment}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, comment: e.target.value }))
                      if (error) setError('')
                    }}
                    placeholder="Tell us about the freshness, taste, packaging, or delivery..."
                    className="w-full resize-none rounded-2xl border border-chocolate/15 bg-cream-soft/60 px-4 py-3 text-sm text-chocolate placeholder:text-chocolate-muted/65 focus:border-caramel focus:bg-pure focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="mt-2 text-xs font-semibold text-red-700">{error}</p>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="rounded-full bg-chocolate px-7 py-2.5 text-sm font-semibold text-cream shadow-sm transition hover:bg-chocolate-dark active:scale-95"
                  >
                    Submit Review
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsFormOpen(false)
                      setError('')
                    }}
                    className="rounded-full border border-chocolate/15 px-5 py-2.5 text-sm font-semibold text-chocolate-muted transition hover:text-chocolate"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
              className="group relative flex h-full flex-col rounded-3xl border border-chocolate/8 bg-pure p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-caramel/40 hover:shadow-[var(--shadow-hover)] sm:p-7"
            >
              {/* Top Bar: Stars + Quote Icon */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <StarRow rating={review.rating} />
                  <p className="mt-1 text-[11px] font-medium text-chocolate-muted">
                    {review.date}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream text-caramel/80 transition-colors group-hover:bg-pink-blush group-hover:text-chocolate">
                  <Quote className="h-4 w-4" strokeWidth={2} />
                </span>
              </div>

              {/* Quote Copy */}
              <p className="mt-4 flex-1 text-sm leading-relaxed text-chocolate/90">
                &ldquo;{review.comment}&rdquo;
              </p>

              {/* Product Tag */}
              <div className="mt-5">
                <span className="inline-flex items-center rounded-full bg-cream px-3 py-1 text-[11px] font-semibold text-caramel-dark">
                  Ordered: {review.product}
                </span>
              </div>

              {/* Author Row */}
              <div className="mt-5 flex items-center gap-3 border-t border-chocolate/8 pt-4">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold shadow-xs ${review.avatarClass}`}
                >
                  {review.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="truncate font-display text-base font-bold text-chocolate">
                      {review.name}
                    </h3>
                    <BadgeCheck
                      className="h-4 w-4 shrink-0 text-emerald-600"
                      aria-label="Verified Buyer"
                    />
                  </div>
                  <p className="truncate text-xs text-chocolate-muted">
                    {review.location}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Subtle Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 rounded-full bg-chocolate px-7 py-3.5 text-sm font-semibold text-cream shadow-md transition hover:bg-chocolate-dark active:scale-95"
          >
            <span>Taste Our Bestsellers Yourself</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
