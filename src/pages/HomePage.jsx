import HeroSection from '../components/home/HeroSection'
import CategorySection from '../components/home/CategorySection'
import FeaturedProducts from '../components/home/FeaturedProducts'
import BestSellers from '../components/home/BestSellers'
import SpecialOffers from '../components/home/SpecialOffers'
import WhyChooseUs from '../components/home/WhyChooseUs'
import AboutPreview from '../components/home/AboutPreview'
import CustomerReviews from '../components/home/CustomerReviews'


export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <BestSellers />
      <SpecialOffers />
      <WhyChooseUs />
      <AboutPreview />
      <CustomerReviews />

    </main>
  )
}

