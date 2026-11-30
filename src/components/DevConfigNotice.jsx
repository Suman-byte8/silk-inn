import { useState } from 'react'
import { getMissingConfig } from '../utils/contact'

/** Development-only reminder of placeholder business details in siteConfig.js. Never rendered in production. */
export default function DevConfigNotice() {
  const [open, setOpen] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const missing = getMissingConfig()
  if (!import.meta.env.DEV || dismissed || !missing.length) return null

  return (
    <div className="fixed bottom-5 left-5 z-[70] max-w-xs font-sans text-xs">
      {open ? (
        <div className="rounded-md border border-gold/40 bg-charcoal p-4 text-ivory/85 shadow-xl">
          <p className="font-semibold text-gold-light">Placeholders in src/config/siteConfig.js</p>
          <ul className="mt-2 list-disc space-y-1 pl-4">
            {missing.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <div className="mt-3 flex gap-4">
            <button type="button" className="underline" onClick={() => setOpen(false)}>
              Collapse
            </button>
            <button type="button" className="underline" onClick={() => setDismissed(true)}>
              Hide until reload
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-full border border-gold/40 bg-charcoal px-4 py-2 text-ivory/85 shadow-lg"
        >
          ⚠ {missing.length} config placeholders (dev only)
        </button>
      )}
    </div>
  )
}
