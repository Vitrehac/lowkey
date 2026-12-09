import { lazy, Suspense, useState } from 'react'

const KeypadViewer = lazy(() => import('./KeypadViewer'))

export function KeypadConcept() {
  const [open, setOpen] = useState(false)

  return (
    <section className="border border-ink/20" style={{ background: '#1a1c18' }}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left"
      >
        <span>
          <span className="font-mono text-[11px] tracking-wide text-lcd-mid uppercase">
            Stretch / concept
          </span>
          <span className="mt-1 block text-[15px] font-medium text-lcd">Keypad concept</span>
        </span>
        <span className="font-mono text-[13px] text-lcd-mid" aria-hidden>
          {open ? '-' : '+'}
        </span>
      </button>

      {open && (
        <div className="border-t border-plastic">
          <Suspense
            fallback={
              <div className="flex h-64 items-center justify-center text-[13px] text-lcd">
                Loading viewer...
              </div>
            }
          >
            <KeypadViewer />
          </Suspense>
          <p className="px-4 py-3 text-[12px] leading-relaxed text-lcd-mid">
            Physical T9 clamp for a phone - modeled in Autodesk Inventor, viewed here as a .glb.
            Orbit with the mouse when the model is loaded.
          </p>
        </div>
      )}
    </section>
  )
}
