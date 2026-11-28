import { useEffect } from 'react'
import { useLanguage } from './i18n/useLanguage'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ValueProposition from './components/ValueProposition'
import WorkGallery from './components/WorkGallery'
import Reviews from './components/Reviews'
import ServicesMenu from './components/ServicesMenu'
import Faq from './components/Faq'
import LocationHours from './components/LocationHours'
import Footer from './components/Footer'
import MobileBottomBar from './components/MobileBottomBar'

function App() {
  const { locale, t } = useLanguage()

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = t('meta.title')
    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', t('meta.description'))
    }
  }, [locale, t])

  return (
    <div className="min-h-screen bg-secondary pb-16 md:pb-0">
      <Navbar />
      <Hero />
      <ValueProposition />
      <WorkGallery />
      <Reviews />
      <ServicesMenu />
      <Faq />
      <LocationHours />
      <Footer />
      <MobileBottomBar />
    </div>
  )
}

export default App