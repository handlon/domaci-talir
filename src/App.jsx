import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import Reservation from './components/Reservation'
import Footer from './components/Footer'
import CookieConsent from './components/CookieConsent'
import LegalModal from './components/LegalModal'

export default function App() {
  const [legal, setLegal] = useState(null) // 'privacy' | 'cookies' | null

  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Reservation />
      </main>
      <Footer onLegal={setLegal} />

      <CookieConsent onLegal={setLegal} />
      <LegalModal type={legal} onClose={() => setLegal(null)} />
    </div>
  )
}
