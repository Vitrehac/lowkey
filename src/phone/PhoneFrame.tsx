import type { ReactNode } from 'react'

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <section aria-label="Phone" className="relative shrink-0" style={{ width: 340, height: 700 }}>
      <div className="absolute inset-0 rounded-[32px] bg-graphite shadow-[0_18px_40px_rgba(28,25,22,0.22)]" />
      <div className="absolute inset-[3px] rounded-[29px] bg-bezel" />
      <div className="absolute inset-[8px] overflow-hidden rounded-[26px]">{children}</div>
    </section>
  )
}
