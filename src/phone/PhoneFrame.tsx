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
        className="handset phone-modern relative shrink-0 bg-ink"
        style={{ width: 390, height: 700, borderRadius: 28 }}
      >
        <div className="absolute inset-[10px] overflow-hidden bg-[#141613]" style={{ borderRadius: 18 }}>
          {children}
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
