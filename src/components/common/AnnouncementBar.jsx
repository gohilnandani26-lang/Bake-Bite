import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, Truck, X } from 'lucide-react'

const MESSAGES = [
  {
    id: 'delivery',
    icon: Truck,
    text: 'Free same-day home delivery on orders above ₹499 across the city',
  },
  {
    id: 'offer',
    icon: Sparkles,
    text: 'Weekend Treat: Get 20% off signature cakes & gift boxes with code BAKE20',
  },
]

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % MESSAGES.length)
    }, 4500)
    return () => window.clearInterval(timer)
  }, [])

  if (!visible) return null

  const CurrentIcon = MESSAGES[activeIndex].icon

  return (
    <div className="relative bg-chocolate-dark text-cream">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-10 py-2.5 text-center text-xs font-medium tracking-wide sm:text-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={MESSAGES[activeIndex].id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="flex items-center justify-center gap-2"
          >
            <CurrentIcon className="h-3.5 w-3.5 shrink-0 text-pink-soft" />
            <span>{MESSAGES[activeIndex].text}</span>
          </motion.div>
        </AnimatePresence>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Close announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-cream/70 transition hover:bg-cream/10 hover:text-cream"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}

