import { Route, Routes } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import AboutPage from '../pages/AboutPage'
import ShopPage from '../pages/ShopPage'
import CategoriesPage from '../pages/CategoriesPage'
import ContactPage from '../pages/ContactPage'
import ProductDetailsPage from '../pages/ProductDetailsPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/shop" element={<ShopPage />} />
      <Route path="/categories" element={<CategoriesPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/product/:id" element={<ProductDetailsPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  )
}
