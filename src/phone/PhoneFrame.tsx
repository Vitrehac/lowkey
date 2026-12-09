import type { ReactNode } from 'react'

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <section aria-label="Phone" className="handset relative shrink-0 rounded-[32px] bg-graphite" style={{ width: 390, height: 700 }}>
      <div className="absolute inset-3 overflow-hidden rounded-[20px]">{children}</div>
    </section>
  )
}
