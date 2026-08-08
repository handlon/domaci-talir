import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect } from 'react'
import { site } from '../data/site'

function Privacy() {
  return (
    <div className="space-y-4 font-body text-[0.95rem] leading-relaxed text-espresso/80">
      <p>
        Tyto zásady popisují, jak {site.name} nakládá s osobními údaji návštěvníků
        webových stránek a hostů v souladu s Nařízením (EU) 2016/679 (GDPR) a zákonem
        č. 110/2019 Sb., o zpracování osobních údajů.
      </p>
      <h4 className="font-display text-lg font-600 text-forest">Správce údajů</h4>
      <p>
        Správcem osobních údajů je {site.legal.operator}, IČO: {site.legal.ico},
        se sídlem {site.legal.seat}. Kontakt: {site.email}, {site.phone}.
      </p>
      <h4 className="font-display text-lg font-600 text-forest">Jaké údaje zpracováváme</h4>
      <p>
        Kontaktní údaje, které nám sami poskytnete (např. při rezervaci či dotazu),
        a technické údaje o používání webu (viz Zásady cookies). Rezervace probíhá
        prostřednictvím externího systému dish.co, který vystupuje jako samostatný
        zpracovatel — doporučujeme seznámit se i s jeho podmínkami.
      </p>
      <h4 className="font-display text-lg font-600 text-forest">Účel a doba zpracování</h4>
      <p>
        Údaje zpracováváme za účelem vyřízení rezervace, komunikace s vámi a provozu
        webu, a to po dobu nezbytně nutnou, případně po dobu stanovenou právními předpisy.
      </p>
      <h4 className="font-display text-lg font-600 text-forest">Vaše práva</h4>
      <p>
        Máte právo na přístup k údajům, jejich opravu či výmaz, omezení zpracování,
        přenositelnost a právo vznést námitku. Rovněž máte právo podat stížnost u Úřadu
        pro ochranu osobních údajů (uoou.cz).
      </p>
      <p className="rounded-xl bg-amber/10 px-4 py-3 text-sm text-wood-dark">
        Toto je vzorový text. Před spuštěním webu jej nechte zkontrolovat a doplňte
        konkrétní údaje provozovatele.
      </p>
    </div>
  )
}

function Cookies() {
  return (
    <div className="space-y-4 font-body text-[0.95rem] leading-relaxed text-espresso/80">
      <p>
        Naše webové stránky používají soubory cookies. Technické (nezbytné) cookies
        zajišťují základní funkčnost webu a používáme je bez nutnosti souhlasu.
      </p>
      <h4 className="font-display text-lg font-600 text-forest">Kategorie cookies</h4>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          <strong>Nezbytné</strong> — potřebné pro provoz webu (např. zapamatování
          vaší volby souhlasu).
        </li>
        <li>
          <strong>Analytické</strong> — pomáhají nám rozumět návštěvnosti; nastavují se
          pouze s vaším souhlasem.
        </li>
        <li>
          <strong>Marketingové</strong> — pro cílení nabídek; nastavují se pouze s vaším
          souhlasem.
        </li>
      </ul>
      <h4 className="font-display text-lg font-600 text-forest">Odvolání souhlasu</h4>
      <p>
        Souhlas s používáním cookies můžete kdykoli odvolat nebo změnit smazáním
        cookies ve svém prohlížeči, případně opětovným otevřením nastavení souhlasu.
      </p>
      <p className="rounded-xl bg-amber/10 px-4 py-3 text-sm text-wood-dark">
        Vzorový text. Doplňte prosím konkrétní seznam používaných nástrojů (např.
        Google Analytics) a jejich doby platnosti.
      </p>
    </div>
  )
}

const CONTENT = {
  privacy: { title: 'Zásady ochrany osobních údajů', body: <Privacy /> },
  cookies: { title: 'Zásady používání cookies', body: <Cookies /> },
}

export default function LegalModal({ type, onClose }) {
  const open = Boolean(type)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const data = type ? CONTENT[type] : null

  return (
    <AnimatePresence>
      {open && data && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[110] flex items-end justify-center bg-espresso/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={data.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[2rem] bg-cream-50 shadow-card sm:rounded-[2rem]"
          >
            <div className="flex items-center justify-between border-b border-forest/10 px-6 py-5 sm:px-8">
              <h3 className="font-display text-2xl font-600 text-forest">{data.title}</h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Zavřít"
                className="grid h-10 w-10 place-items-center rounded-full text-espresso/60 transition-colors hover:bg-forest/10 hover:text-forest"
              >
                <X size={22} />
              </button>
            </div>
            <div className="overflow-y-auto px-6 py-6 sm:px-8">{data.body}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
