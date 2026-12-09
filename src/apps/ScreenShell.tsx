import type { ReactNode } from 'react'

export function phoneTone(lowkey: boolean) {
  if (lowkey) {
    return {
      text: 'text-ph',
      muted: 'text-ph-dim',
      line: 'border-ph-faint',
      solid: 'bg-ph text-ph-bg',
    }
  }
  return {
    text: 'text-paper',
    muted: 'text-hairline',
    line: 'border-sage-deep',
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
      <button type="button" onClick={onBack} className={`text-sm ${tone.muted}`}>
        Back
      </button>
      <h2 className={lowkey ? 'font-pixel text-[15px]' : 'font-serif text-xl'}>{title}</h2>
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
  return (
    <div className={`flex min-h-0 flex-1 flex-col ${tone.text}`}>
      {children}
    </div>
  )
}
