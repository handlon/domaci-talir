import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Info } from 'lucide-react'
import Reveal from './Reveal'
import { menuCategories } from '../data/menu'

function Tag({ children }) {
  return (
    <span className="rounded-full bg-amber/15 px-2.5 py-0.5 font-body text-[0.7rem] font-700 uppercase tracking-wide text-amber">
      {children}
    </span>
  )
}

function MenuItem({ item, index }) {
  const reduce = useReducedMotion()
  return (
    <motion.li
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
      className="group flex items-start gap-4 border-b border-forest/10 py-5 last:border-0"
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="font-display text-xl font-600 text-forest">{item.name}</h4>
          {item.tag && <Tag>{item.tag}</Tag>}
        </div>
        <p className="mt-1 font-body text-[0.95rem] leading-relaxed text-espresso/70">
          {item.desc}
        </p>
        {item.allergens && (
          <p className="mt-1.5 font-body text-xs text-wood/80">Alergeny: {item.allergens}</p>
        )}
      </div>
      {/* dotted leader + price */}
      <div className="flex items-baseline gap-3 pt-1">
        <span
          aria-hidden
          className="mt-2 hidden w-10 flex-1 border-b border-dotted border-forest/25 sm:block"
        />
        <span className="whitespace-nowrap font-display text-xl font-700 text-wood tabular-nums">
          {item.price} Kč
        </span>
      </div>
    </motion.li>
  )
}

export default function Menu() {
  const [active, setActive] = useState(menuCategories[0].id)
  const current = menuCategories.find((c) => c.id === active)

  return (
    <section id="menu" className="relative overflow-hidden bg-forest-900 py-24 text-cream-50 lg:py-32">
      {/* soft decorative glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-sage/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-amber/10 blur-3xl" />

      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow !text-amber-light">Naše nabídka</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl font-600 leading-tight text-cream-50 sm:text-5xl lg:text-[3.4rem]">
              Menu, které chutná
              <br />
              <span className="italic text-amber-light">jako od babičky</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-lg font-body text-cream-100/70">
              Sezónní nabídku ladíme podle čerstvých surovin. Níže najdete ukázku toho,
              co pro vás každý den připravujeme.
            </p>
          </Reveal>
        </div>

        {/* Category tabs */}
        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-wrap justify-center gap-2.5">
            {menuCategories.map((cat) => {
              const isActive = cat.id === active
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActive(cat.id)}
                  aria-pressed={isActive}
                  className={`relative rounded-full px-5 py-2.5 font-body text-sm font-600 tracking-wide transition-colors duration-300 ${
                    isActive
                      ? 'text-forest-900'
                      : 'text-cream-100/70 hover:text-cream-50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menuTabBg"
                      className="absolute inset-0 -z-0 rounded-full bg-amber-light"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Menu card */}
        <div className="mx-auto mt-10 max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="rounded-[2rem] bg-cream-50 p-7 text-espresso shadow-card sm:p-10"
            >
              {current.note && (
                <p className="mb-2 font-body text-sm font-600 uppercase tracking-[0.15em] text-amber">
                  {current.note}
                </p>
              )}
              <ul>
                {current.items.map((item, i) => (
                  <MenuItem key={item.name} item={item} index={i} />
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>

          {/* Allergen legal notice */}
          <Reveal delay={0.05}>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-cream-100/15 bg-cream-50/5 px-5 py-4 text-cream-100/80">
              <Info size={18} className="mt-0.5 shrink-0 text-amber-light" />
              <p className="font-body text-sm leading-relaxed">
                Čísla u položek označují alergeny dle přílohy č. 1 nařízení EU
                č. 1169/2011. Kompletní seznam alergenů a informace o složení pokrmů
                vám na vyžádání poskytne naše obsluha. Ceny jsou uvedeny včetně DPH.
                <span className="mt-1 block text-cream-100/50">
                  Ukázkové menu — aktuální nabídku a ceny upřesníme.
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
