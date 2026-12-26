import { useEffect, useState } from 'react'
import CategoriesHero from '../components/categories/CategoriesHero'
import CategoryGrid from '../components/categories/CategoryGrid'
import CategoryShowcaseSection from '../components/categories/CategoryShowcaseSection'
import OccasionBanner from '../components/categories/OccasionBanner'

export default function CategoriesPage() {
  const [activePreview, setActivePreview] = useState('Cakes')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <main>
      <CategoriesHero
        activePreview={activePreview}
        onSelectPreview={setActivePreview}
      />
      <CategoryGrid />
      <CategoryShowcaseSection
        activeCategory={activePreview}
        onSelectCategory={setActivePreview}
      />
      <OccasionBanner />
    </main>
  )
}
