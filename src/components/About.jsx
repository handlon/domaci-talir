import * as Icons from 'lucide-react'
import Reveal from './Reveal'
import { features, site } from '../data/site'

function FeatureChip({ icon, label, delay }) {
  const Icon = Icons[icon] || Icons.Sparkles
  return (
    <Reveal delay={delay}>
      <div className="group flex items-center gap-3 rounded-2xl border border-forest/10 bg-cream-50 px-4 py-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sage/40 hover:shadow-soft">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-forest-50 text-forest transition-colors group-hover:bg-forest group-hover:text-amber-light">
          <Icon size={20} strokeWidth={1.9} />
        </span>
        <span className="font-body text-sm font-600 leading-tight text-espresso">{label}</span>
      </div>
    </Reveal>
  )
}

export default function About() {
  return (
    <section id="o-nas" className="relative overflow-hidden bg-cream-50 py-24 lg:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Text */}
        <div>
          <Reveal>
            <span className="eyebrow">Náš příběh</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title mt-4">
              Místo, kde se cítíte
              <br />
              <span className="italic text-wood">jako doma</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-espresso/80">
              Domácí Talíř je rodinná restaurace a kavárna, kterou vedeme se srdcem.
              Vaříme z čerstvých, sezónních surovin, pečeme vlastní dezerty a kávu
              připravujeme z výběrových zrn. Ať přijdete na rychlé espresso, vydatný
              brunch nebo nedělní oběd s celou rodinou — postaráme se, abyste odcházeli
              spokojení a sytí.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex items-center gap-5 rounded-2xl border border-sage/25 bg-forest-50/60 p-5">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-forest text-amber-light">
                <Icons.HandHeart size={26} strokeWidth={1.8} />
              </div>
              <p className="font-body text-[0.95rem] leading-relaxed text-forest-700">
                <strong className="font-700">Podnik vedený ženami.</strong> Hodnocení{' '}
                <strong className="font-700">{site.rating}★</strong> od {site.reviewsCount}{' '}
                hostů na Google — děkujeme, že se k nám vracíte.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Image collage */}
        <Reveal delay={0.1} className="relative">
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-card">
              <img
                src="/images/cafe-6.jpg"
                alt="Domácí jídlo v restauraci Domácí Talíř"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 hidden w-44 overflow-hidden rounded-2xl border-4 border-cream-50 shadow-card sm:block">
              <img
                src="/images/cafe-3.jpg"
                alt="Detail servírovaného jídla"
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </div>
            <div className="animate-float-slow absolute -right-4 -top-6 hidden rounded-2xl bg-amber px-5 py-4 text-center text-white shadow-card sm:block">
              <span className="block font-display text-3xl font-700 leading-none">14+</span>
              <span className="font-body text-xs tracking-wide">let poctivé chuti</span>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Features grid */}
      <div className="container-x mt-16 lg:mt-24">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {features.map((f, i) => (
            <FeatureChip key={f.label} {...f} delay={i * 0.05} />
          ))}
        </div>
      </div>
    </section>
  )
}
