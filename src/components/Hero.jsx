import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Star, MapPin, ArrowDown } from 'lucide-react'
import { site } from '../data/site'

export default function Hero() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const yImg = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 120])
  const yText = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -40])

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  }
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section id="top" className="relative h-[100svh] min-h-[620px] w-full overflow-hidden">
      {/* Background image with parallax */}
      <motion.div style={{ y: yImg }} className="absolute inset-0 -z-10 scale-110">
        <img
          src="/images/cafe-1.jpg"
          alt="Útulný interiér restaurace Domácí Talíř"
          className="h-full w-full object-cover"
          fetchpriority="high"
        />
      </motion.div>

      {/* Warm gradient overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-espresso/70 via-espresso/45 to-forest-900/85" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_transparent_35%,_rgba(28,40,32,0.6)_100%)]" />

      <div className="container-x flex h-full flex-col justify-center pt-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{ y: yText }}
          className="max-w-3xl"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-cream-100/25 bg-cream-50/10 px-4 py-1.5 font-body text-sm font-600 tracking-[0.15em] text-cream-100 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-light" />
              {site.tagline.toUpperCase()} · {site.city.toUpperCase()}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-5xl font-600 leading-[1.02] text-cream-50 sm:text-6xl lg:text-7xl"
          >
            Domácí chuť,
            <br />
            <span className="italic text-amber-light">poctivá pohoda.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl font-body text-lg leading-relaxed text-cream-100/90"
          >
            Útulné místo, kde voní čerstvá káva a domácí kuchyně. Přijďte na snídani,
            brunch nebo večerní posezení — jako doma, jen bez nádobí.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#rezervace" className="btn-amber text-base">
              Rezervovat stůl
            </a>
            <a
              href="#menu"
              className="btn border border-cream-100/40 bg-cream-50/5 text-cream-50 backdrop-blur-sm hover:bg-cream-50/15 hover:-translate-y-0.5 text-base"
            >
              Prohlédnout menu
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-cream-100/90"
          >
            <span className="inline-flex items-center gap-2 font-body text-sm">
              <span className="flex text-amber-light">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <strong className="font-700 text-cream-50">{site.rating}</strong>
              <span className="text-cream-100/70">· {site.reviewsCount} recenzí Google</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-body text-sm">
              <MapPin size={16} className="text-amber-light" />
              {site.address.street}, {site.city}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#o-nas"
        aria-label="Posunout dolů"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream-100/80 sm:flex"
      >
        <span className="font-body text-xs uppercase tracking-[0.2em]">Objevit</span>
        <span className="grid h-10 w-6 place-items-start justify-center rounded-full border border-cream-100/40 p-1.5">
          <motion.span
            animate={reduce ? {} : { y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="block h-1.5 w-1.5 rounded-full bg-amber-light"
          />
        </span>
      </motion.a>
    </section>
  )
}
