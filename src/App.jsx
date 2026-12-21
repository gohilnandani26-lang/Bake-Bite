import { BrowserRouter } from 'react-router-dom'
import { StoreProvider } from './context/StoreContext'
import AnnouncementBar from './components/common/AnnouncementBar'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import InteractiveOverlays from './components/common/InteractiveOverlays'
import AppRoutes from './routes/AppRoutes'

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <div className="flex min-h-screen flex-col bg-cream text-chocolate">
          <AnnouncementBar />
          <Navbar />
          <div className="flex-1">
            <AppRoutes />
          </div>
          <Footer />
          <InteractiveOverlays />
        </div>
      </StoreProvider>
    </BrowserRouter>
  )
}
