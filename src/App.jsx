import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import DevConfigNotice from './components/DevConfigNotice'
import Home from './pages/Home'

// Route-level code splitting: every page except Home loads on demand.
const About = lazy(() => import('./pages/About'))
const Accommodation = lazy(() => import('./pages/Accommodation'))
const AccommodationDetails = lazy(() => import('./pages/AccommodationDetails'))
const Dining = lazy(() => import('./pages/Dining'))
const Experiences = lazy(() => import('./pages/Experiences'))
const Events = lazy(() => import('./pages/Events'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Contact = lazy(() => import('./pages/Contact'))
const Enquiry = lazy(() => import('./pages/Enquiry'))
const Privacy = lazy(() => import('./pages/Privacy'))
const NotFound = lazy(() => import('./pages/NotFound'))

function PageFallback() {
  return <div className="min-h-[100svh] bg-forest-deep" aria-hidden="true" />
}

export default function App() {
  const location = useLocation()

  return (
    // Honour the visitor's reduced-motion preference across all Framer Motion animations.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-[2px] focus:bg-ivory focus:px-4 focus:py-3 focus:text-sm focus:text-forest"
      >
        Skip to content
      </a>
      <div className="overflow-x-clip">
        <Navbar />
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}>
          <Suspense key={location.pathname} fallback={<PageFallback />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/accommodation" element={<Accommodation />} />
              <Route path="/accommodation/:slug" element={<AccommodationDetails />} />
              <Route path="/dining" element={<Dining />} />
              <Route path="/experiences" element={<Experiences />} />
              <Route path="/events" element={<Events />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/enquiry" element={<Enquiry />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
        <Footer />
      </div>
      <FloatingWhatsApp />
      <DevConfigNotice />
    </MotionConfig>
  )
}
