import { useState, useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import Reveal from './Reveal'

const photos = [
  { src: '/images/cafe-2.jpg', alt: 'Servírované domácí jídlo', span: 'row-span-2' },
  { src: '/images/cafe-7.jpg', alt: 'Detail kávy a dezertu', span: '' },
  { src: '/images/cafe-8.jpg', alt: 'Interiér kavárny', span: '' },
  { src: '/images/cafe-9.jpg', alt: 'Čerstvá snídaně', span: 'row-span-2' },
  { src: '/images/cafe-4.jpg', alt: 'Domácí dezert', span: '' },
  { src: '/images/cafe-5.jpg', alt: 'Připravený talíř', span: '' },
  { src: '/images/cafe-10.jpg', alt: 'Posezení v restauraci', span: '' },
  { src: '/images/cafe-13.jpg', alt: 'Chutný pokrm zblízka', span: '' },
]

export default function Gallery() {
  const [index, setIndex] = useState(null)
  const open = index !== null

  const close = useCallback(() => setIndex(null), [])
  const next = useCallback(
    () => setIndex((i) => (i + 1) % photos.length),
    [],
  )
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + photos.length) % photos.length),
    [],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, close, next, prev])

  return (
    <section id="galerie" className="bg-cream-100 py-24 lg:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">Ochutnávka očima</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title mt-4">Galerie</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-lg font-body text-espresso/70">
              Nahlédněte pod pokličku — atmosféra, jídlo a drobné radosti z našeho podniku.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[220px] md:grid-cols-4">
          {photos.map((p, i) => (
            <Reveal
              key={p.src}
              delay={(i % 4) * 0.06}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl shadow-sm ${p.span}`}
            >
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="h-full w-full"
                aria-label={`Zvětšit: ${p.alt}`}
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-forest-900/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute bottom-3 left-4 translate-y-2 font-body text-sm font-600 text-cream-50 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {p.alt}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-espresso/90 p-4 backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Náhled fotografie"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Zavřít"
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-cream-50/10 text-cream-50 transition-colors hover:bg-cream-50/20"
            >
              <X size={24} />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); prev() }}
              aria-label="Předchozí"
              className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream-50/10 text-cream-50 transition-colors hover:bg-cream-50/20 sm:left-6"
            >
              <ChevronLeft size={26} />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); next() }}
              aria-label="Další"
              className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream-50/10 text-cream-50 transition-colors hover:bg-cream-50/20 sm:right-6"
            >
              <ChevronRight size={26} />
            </button>
            <motion.img
              key={index}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              src={photos[index].src}
              alt={photos[index].alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain shadow-card"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
