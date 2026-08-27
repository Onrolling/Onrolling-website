import { useLayoutEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { PRIVACY_POLICY, TERMS } from './data/legal'
import { LightboxProvider } from './context/LightboxContext'
import useSmoothScroll from './hooks/useSmoothScroll'
import GlobalFX from './components/GlobalFX'
import Header from './components/Header'
import MobileNav from './components/MobileNav'
import Footer from './components/Footer'
import Home from './pages/Home'
import LegalPage from './pages/LegalPage'
import NotFound from './pages/NotFound'

/* Route changes start at the top; in-page hashes still jump to their section. */
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

function Shell() {
  const [menuOpen, setMenuOpen] = useState(false)
  useSmoothScroll()

  return (
    <LightboxProvider>
      <ScrollManager />
      <GlobalFX />

      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header onOpenMenu={() => setMenuOpen(true)} />
      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<LegalPage doc={PRIVACY_POLICY} />} />
        <Route path="/terms" element={<LegalPage doc={TERMS} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </LightboxProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  )
}
