import { Link, Route, Routes } from 'react-router-dom'
import { ArrowLeft, Clock } from 'lucide-react'
import HomePage from '../pages/HomePage'
import AboutPage from '../pages/AboutPage'

function UpcomingPageNotice({ pageName }) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-cream px-4 py-20">
      <div className="max-w-md rounded-3xl border border-chocolate/10 bg-pure p-8 text-center shadow-[var(--shadow-card)]">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-cream-deep text-caramel-dark">
          <Clock className="h-5 w-5" />
        </span>
        <h1 className="mt-4 font-display text-2xl font-bold text-chocolate">
          {pageName} Page — Coming Next
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-chocolate-muted">
          Following our page-by-page build schedule, this page has not been built yet. Once
          approved, we will craft the {pageName} page next.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-chocolate px-6 py-2.5 text-sm font-semibold text-cream transition hover:bg-chocolate-dark"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  )
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/shop" element={<UpcomingPageNotice pageName="Shop" />} />
      <Route path="/categories" element={<UpcomingPageNotice pageName="Categories" />} />
      <Route path="/contact" element={<UpcomingPageNotice pageName="Contact" />} />
      <Route path="/account" element={<UpcomingPageNotice pageName="Account & Orders" />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  )
}

