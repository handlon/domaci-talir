import { Clock, Phone, MapPin, CalendarCheck, ExternalLink } from 'lucide-react'
import Reveal from './Reveal'
import { site } from '../data/site'

const today = new Date().getDay() // 0=Sun..6=Sat
// map JS day (0..6) to our hours array (0=Mon..6=Sun)
const todayIdx = (today + 6) % 7

export default function Reservation() {
  return (
    <section id="rezervace" className="relative overflow-hidden bg-cream-50 py-24 lg:py-32">
      <div className="container-x grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        {/* CTA card */}
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-forest p-8 text-cream-50 shadow-card sm:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sage/20 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-amber/15 blur-2xl" />
          <div className="relative">
            <span className="eyebrow !text-amber-light">Rezervace</span>
            <h2 className="mt-4 font-display text-4xl font-600 leading-tight sm:text-5xl">
              Zarezervujte si
              <br />
              <span className="italic text-amber-light">svůj stůl</span>
            </h2>
            <p className="mt-5 max-w-md font-body text-cream-100/80">
              Rezervaci vyřídíte snadno online přes náš rezervační systém. Vyberte si
              datum, čas a počet hostů — o zbytek se postaráme my.
            </p>

            <a
              href={site.reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-amber mt-8 text-base"
            >
              <CalendarCheck size={20} />
              Rezervovat online
              <ExternalLink size={16} className="opacity-70" />
            </a>

            <div className="mt-8 flex items-center gap-3 border-t border-cream-100/15 pt-6 text-cream-100/80">
              <Phone size={18} className="text-amber-light" />
              <span className="font-body text-sm">
                Raději telefonicky?{' '}
                <a href={site.phoneHref} className="font-700 text-cream-50 underline-offset-4 hover:underline">
                  {site.phone}
                </a>
              </span>
            </div>
          </div>
        </Reveal>

        {/* Hours + contact */}
        <div className="flex flex-col gap-6">
          <Reveal delay={0.05} className="rounded-[2rem] border border-forest/10 bg-white p-7 shadow-soft sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-forest-50 text-forest">
                <Clock size={22} strokeWidth={1.9} />
              </span>
              <h3 className="font-display text-2xl font-600 text-forest">Otevírací doba</h3>
            </div>
            <ul className="mt-5 space-y-1">
              {site.hours.map((h, i) => {
                const isToday = i === todayIdx
                return (
                  <li
                    key={h.day}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 font-body text-[0.95rem] ${
                      isToday
                        ? 'bg-amber/10 font-700 text-espresso'
                        : 'text-espresso/75'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {h.day}
                      {isToday && (
                        <span className="rounded-full bg-amber px-2 py-0.5 text-[0.65rem] font-700 uppercase tracking-wide text-white">
                          Dnes
                        </span>
                      )}
                    </span>
                    <span className="tabular-nums">{h.time}</span>
                  </li>
                )
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="rounded-[2rem] border border-forest/10 bg-white p-7 shadow-soft sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-forest-50 text-forest">
                <MapPin size={22} strokeWidth={1.9} />
              </span>
              <h3 className="font-display text-2xl font-600 text-forest">Kde nás najdete</h3>
            </div>
            <p className="mt-4 font-body text-[0.95rem] leading-relaxed text-espresso/75">
              {site.address.street}
              <br />
              {site.address.zip} {site.address.city}
            </p>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline mt-5 !px-5 !py-2.5 text-sm"
            >
              Otevřít v Google Maps
              <ExternalLink size={15} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
