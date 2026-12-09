import type { ReactNode } from 'react'

export function PhoneFrame({
  lowkey = false,
  keypad,
  emergency,
  children,
}: {
  lowkey?: boolean
  keypad?: ReactNode
  emergency?: ReactNode
  children: ReactNode
}) {
  if (!lowkey) {
    return (
      <section
        aria-label="Phone"
        data-phone="modern"
        className="handset phone-modern relative shrink-0"
        style={{
          width: 348,
          height: 712,
          borderRadius: 44,
          padding: 10,
          background:
            'linear-gradient(145deg, #5a5c5e 0%, #2c2e30 18%, #1a1b1d 50%, #3a3c3e 82%, #6a6c6e 100%)',
          boxShadow:
            'inset 0 0 0 1px rgba(255,255,255,0.18), inset 0 0 0 2px rgba(0,0,0,0.35), 0 18px 40px rgba(0,0,0,0.28)',
        }}
      >
        <div
          className="relative h-full w-full overflow-hidden bg-black"
          style={{ borderRadius: 36 }}
        >
          <div
            className="iphone-notch pointer-events-none absolute top-0 left-1/2 z-30 -translate-x-1/2"
            aria-hidden="true"
          >
            <span className="iphone-notch-speaker" />
            <span className="iphone-notch-camera" />
          </div>
          <div className="absolute inset-0 z-10 flex flex-col">{children}</div>
          <div className="iphone-home-indicator pointer-events-none absolute bottom-1.5 left-1/2 z-30 -translate-x-1/2" aria-hidden="true" />
        </div>
      </section>
    )
  }

  return (
    <section
      aria-label="Phone"
      data-phone="lowkey"
      className="handset flex h-[700px] w-[336px] shrink-0 flex-col bg-plastic p-3"
      style={{ borderRadius: 22 }}
    >
      <div className="mb-2 flex justify-center gap-1" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <span key={index} className="h-[3px] w-[3px] bg-ink" />
        ))}
      </div>
      <div className="min-h-0 flex-1 overflow-hidden border border-lcd-ink">{children}</div>
      {emergency ? <div className="mt-2 shrink-0">{emergency}</div> : null}
      {keypad}
    </section>
  )
}
