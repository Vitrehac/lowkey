import type { ReactNode } from 'react'

export function phoneTone(lowkey: boolean) {
  if (lowkey) {
    return {
      text: 'text-lcd-ink',
      muted: 'text-lcd-mid',
      line: 'border-lcd-ink',
      solid: 'bg-lcd-ink text-lcd',
    }
  }
  return {
    text: 'text-paper',
    muted: 'text-[#A7AAA2]',
    line: 'border-[#3A3C38]',
    solid: 'bg-paper text-ink',
  }
}

export function AppHeader({
  title,
  lowkey,
  onBack,
}: {
  title: string
  lowkey: boolean
  onBack: () => void
}) {
  const tone = phoneTone(lowkey)
  return (
    <div className={`flex items-center gap-3 px-3 pt-2 ${tone.text}`}>
      <button type="button" onClick={onBack} className={`text-[16px] leading-5 ${tone.muted}`}>
        Back
      </button>
      <h2 className={lowkey ? 'text-[16px] leading-5' : 'text-[14px] font-medium'}>{title}</h2>
    </div>
  )
}

export function AppBody({
  lowkey,
  children,
}: {
  lowkey: boolean
  children: ReactNode
}) {
  const tone = phoneTone(lowkey)
  return <div className={`flex min-h-0 flex-1 flex-col ${tone.text}`}>{children}</div>
}
