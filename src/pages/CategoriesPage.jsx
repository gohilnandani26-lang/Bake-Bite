import { useEffect, useState } from 'react'
import CategoriesHero from '../components/categories/CategoriesHero'
import CategoryGrid from '../components/categories/CategoryGrid'
import CategoryShowcaseSection from '../components/categories/CategoryShowcaseSection'
import OccasionBanner from '../components/categories/OccasionBanner'

export default function CategoriesPage() {
  const [activePreview, setActivePreview] = useState(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const handleSelectCategory = (categoryName) => {
    setActivePreview(categoryName)
    window.setTimeout(() => {
      document.getElementById('category-spotlight')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 60)
  }

  return (
    <main>
      <CategoriesHero
        activePreview={activePreview}
        onSelectPreview={handleSelectCategory}
      />
      <CategoryGrid
        activeCategory={activePreview}
        onBrowseCategory={handleSelectCategory}
      />
      {activePreview && (
        <CategoryShowcaseSection
          activeCategory={activePreview}
          onSelectCategory={setActivePreview}
        />
      )}
      <OccasionBanner />
    </main>
  )
}
