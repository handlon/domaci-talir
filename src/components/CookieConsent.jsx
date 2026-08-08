import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Cookie, X } from 'lucide-react'

const KEY = 'dt-cookie-consent'

const defaultPrefs = { necessary: true, analytics: false, marketing: false }

export default function CookieConsent({ onLegal }) {
  const [visible, setVisible] = useState(false)
  const [settings, setSettings] = useState(false)
  const [prefs, setPrefs] = useState(defaultPrefs)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY)
      if (!stored) setVisible(true)
    } catch {
      setVisible(true)
    }
  }, [])

  const save = (value) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...value, ts: Date.now() }))
    } catch {
      /* storage unavailable — no-op */
    }
    setVisible(false)
  }

  const acceptAll = () => save({ necessary: true, analytics: true, marketing: true })
  const rejectAll = () => save({ necessary: true, analytics: false, marketing: false })
  const saveSelection = () => save(prefs)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 bottom-3 z-[120] mx-auto max-w-2xl rounded-3xl border border-forest/10 bg-cream-50 p-5 shadow-card sm:inset-x-6 sm:p-6"
          role="dialog"
          aria-label="Souhlas s používáním cookies"
        >
          <div className="flex items-start gap-4">
            <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl bg-forest-50 text-forest sm:grid">
              <Cookie size={24} strokeWidth={1.9} />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-xl font-600 text-forest">Máme rádi soukromí (i sušenky)</h3>
              <p className="mt-1.5 font-body text-sm leading-relaxed text-espresso/75">
                Používáme nezbytné cookies pro provoz webu. S vaším souhlasem také
                analytické a marketingové cookies.{' '}
                <button
                  type="button"
                  onClick={() => onLegal('cookies')}
                  className="font-600 text-forest underline underline-offset-2 hover:text-wood"
                >
                  Více informací
                </button>
                .
              </p>

              <AnimatePresence>
                {settings && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 space-y-2.5 border-t border-forest/10 pt-4">
                      {[
                        { key: 'necessary', label: 'Nezbytné', note: 'Vždy aktivní', locked: true },
                        { key: 'analytics', label: 'Analytické', note: 'Měření návštěvnosti' },
                        { key: 'marketing', label: 'Marketingové', note: 'Cílení nabídek' },
                      ].map((c) => (
                        <label
                          key={c.key}
                          className={`flex items-center justify-between gap-3 rounded-xl bg-forest-50/60 px-4 py-2.5 ${
                            c.locked ? 'opacity-70' : 'cursor-pointer'
                          }`}
                        >
                          <span className="font-body text-sm">
                            <span className="font-600 text-espresso">{c.label}</span>
                            <span className="ml-2 text-espresso/55">{c.note}</span>
                          </span>
                          <input
                            type="checkbox"
                            disabled={c.locked}
                            checked={prefs[c.key]}
                            onChange={(e) =>
                              setPrefs((p) => ({ ...p, [c.key]: e.target.checked }))
                            }
                            className="h-5 w-5 accent-forest"
                          />
                        </label>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button type="button" onClick={acceptAll} className="btn-primary !px-5 !py-2.5 text-sm">
                  Přijmout vše
                </button>
                <button type="button" onClick={rejectAll} className="btn-outline !px-5 !py-2.5 text-sm">
                  Odmítnout vše
                </button>
                {settings ? (
                  <button
                    type="button"
                    onClick={saveSelection}
                    className="btn !px-5 !py-2.5 text-sm text-forest hover:bg-forest/5"
                  >
                    Uložit výběr
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSettings(true)}
                    className="btn !px-5 !py-2.5 text-sm text-forest hover:bg-forest/5"
                  >
                    Nastavení
                  </button>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={rejectAll}
              aria-label="Zavřít a odmítnout volitelné cookies"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-espresso/40 transition-colors hover:bg-forest/10 hover:text-forest"
            >
              <X size={18} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
