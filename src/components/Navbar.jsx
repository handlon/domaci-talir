import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu as MenuIcon, X, Coffee } from 'lucide-react'
import { site } from '../data/site'

const links = [
  { href: '#o-nas', label: 'O nás' },
  { href: '#menu', label: 'Menu' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#rezervace', label: 'Rezervace' },
  { href: '#kontakt', label: 'Kontakt' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => (document.body.style.overflow = '')
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream-50/90 shadow-soft backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex items-center justify-between py-4">
        <a
          href="#top"
          className={`flex items-center gap-2.5 font-display text-xl font-600 tracking-tight transition-colors ${
            scrolled ? 'text-forest' : 'text-cream-50'
          }`}
        >
          <span
            className={`grid h-9 w-9 place-items-center rounded-full transition-colors ${
              scrolled ? 'bg-forest text-amber-light' : 'bg-cream-50/15 text-amber-light'
            }`}
          >
            <Coffee size={18} strokeWidth={2.2} />
          </span>
          {site.name}
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative font-body text-sm font-600 tracking-wide transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-amber after:transition-all after:duration-300 hover:after:w-full ${
                  scrolled ? 'text-espresso hover:text-forest' : 'text-cream-100 hover:text-white'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#rezervace" className="btn-amber !px-5 !py-2.5 text-sm">
              Rezervovat
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? 'Zavřít menu' : 'Otevřít menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={`grid h-11 w-11 place-items-center rounded-full transition-colors md:hidden ${
            scrolled ? 'text-forest hover:bg-forest/10' : 'text-cream-50 hover:bg-white/10'
          }`}
        >
          {open ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full mx-4 mt-2 overflow-hidden rounded-3xl bg-cream-50 p-3 shadow-card md:hidden"
          >
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-5 py-3.5 font-body text-lg font-600 text-espresso transition-colors hover:bg-forest/5 hover:text-forest"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="p-2">
                <a
                  href="#rezervace"
                  onClick={() => setOpen(false)}
                  className="btn-amber w-full"
                >
                  Rezervovat stůl
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
