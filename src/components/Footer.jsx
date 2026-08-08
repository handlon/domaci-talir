import { Coffee, MapPin, Phone, Mail, Instagram, Facebook, Clock } from 'lucide-react'
import { site } from '../data/site'

export default function Footer({ onLegal }) {
  return (
    <footer id="kontakt" className="relative overflow-hidden bg-espresso text-cream-100">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#top" className="flex items-center gap-2.5 font-display text-2xl font-600 text-cream-50">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-forest text-amber-light">
                <Coffee size={20} strokeWidth={2.2} />
              </span>
              {site.name}
            </a>
            <p className="mt-5 max-w-sm font-body text-sm leading-relaxed text-cream-100/70">
              Rodinná restaurace a kavárna v {site.city}. Poctivá domácí kuchyně,
              výběrová káva a útulná atmosféra, kam se rádi vracíte.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-11 w-11 place-items-center rounded-full bg-cream-50/5 text-cream-100 transition-colors hover:bg-forest hover:text-amber-light"
              >
                <Instagram size={20} />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="grid h-11 w-11 place-items-center rounded-full bg-cream-50/5 text-cream-100 transition-colors hover:bg-forest hover:text-amber-light"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-600 text-cream-50">Kontakt</h4>
            <ul className="mt-5 space-y-4 font-body text-sm text-cream-100/75">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-amber-light" />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.zip} {site.address.city}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-amber-light" />
                <a href={site.phoneHref} className="transition-colors hover:text-cream-50">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-amber-light" />
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-cream-50">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display text-lg font-600 text-cream-50">Otevřeno</h4>
            <ul className="mt-5 space-y-1.5 font-body text-sm text-cream-100/75">
              <li className="flex items-center gap-2 text-cream-100/90">
                <Clock size={16} className="text-amber-light" />
                Po–Čt, Ne
                <span className="ml-auto tabular-nums">10:00–21:00</span>
              </li>
              <li className="flex items-center justify-between pl-6">
                <span>Pá–So</span>
                <span className="tabular-nums">10:00–22:00</span>
              </li>
            </ul>
            <a href="#rezervace" className="btn-amber mt-6 !px-5 !py-2.5 text-sm">
              Rezervovat stůl
            </a>
          </div>
        </div>

        {/* Legal identification (povinné údaje o provozovateli) */}
        <div className="mt-14 border-t border-cream-100/10 pt-8">
          <p className="font-body text-xs leading-relaxed text-cream-100/45">
            Provozovatel: {site.legal.operator} · IČO: {site.legal.ico} · DIČ:{' '}
            {site.legal.dic} · Sídlo: {site.legal.seat} · {site.legal.registryNote}
          </p>
          <div className="mt-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="font-body text-xs text-cream-100/45">
              © {new Date().getFullYear()} {site.name}. Všechna práva vyhrazena.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-body text-xs">
              <button
                type="button"
                onClick={() => onLegal('privacy')}
                className="text-cream-100/60 underline-offset-4 transition-colors hover:text-cream-50 hover:underline"
              >
                Ochrana osobních údajů
              </button>
              <button
                type="button"
                onClick={() => onLegal('cookies')}
                className="text-cream-100/60 underline-offset-4 transition-colors hover:text-cream-50 hover:underline"
              >
                Zásady cookies
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
