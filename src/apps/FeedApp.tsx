import { useRef, useState, type UIEvent } from 'react'
import { AppBody, AppHeader, phoneTone } from './ScreenShell'

export const SCROLL_LIMIT_MS = 20_000
export const SCROLL_IDLE_MS = 2_000

const LINES = [
  'A photo of a bus window in the rain.',
  'Someone asks what you are doing tonight.',
  'A clip of a kitchen, eight seconds, no sound here.',
  'A thread about leaving your phone in the other room.',
  'An ad for a lamp you do not need.',
  'A recipe that starts with butter.',
  'A photo of a dog on a tram.',
  'A poll: tea, or the walk home.',
]

export function FeedApp({ lowkey, onBack }: { lowkey: boolean; onBack: () => void }) {
  const tone = phoneTone(lowkey)
  const [count, setCount] = useState(14)
  const [covered, setCovered] = useState(false)
  const accRef = useRef(0)
  const lastRef = useRef<number | null>(null)

  function onScroll(event: UIEvent<HTMLDivElement>) {
    const el = event.currentTarget
    if (el.scrollHeight - el.scrollTop - el.clientHeight < 120) {
      setCount((prev) => prev + 8)
    }
    if (covered) return
    const at = performance.now()
    const last = lastRef.current
    if (last != null) {
      const gap = at - last
      if (gap > SCROLL_IDLE_MS) accRef.current = 0
      else accRef.current += gap
    }
    lastRef.current = at
    if (accRef.current >= SCROLL_LIMIT_MS) setCovered(true)
  }

  return (
    <AppBody lowkey={lowkey}>
      <div className="relative flex min-h-0 flex-1 flex-col">
        <AppHeader title="Feed" lowkey={lowkey} onBack={onBack} />
        <div className="scroll-quiet min-h-0 flex-1 overflow-y-auto px-4 pb-4" onScroll={onScroll}>
          <ul>
            {Array.from({ length: count }, (_, index) => (
              <li key={index} className={`border-b py-4 ${tone.line}`}>
                <p className={`text-[12px] ${tone.muted}`}>Post {index + 1}</p>
                <p className="mt-1 text-sm">{LINES[index % LINES.length]}</p>
              </li>
            ))}
          </ul>
        </div>
        {covered && (
          <div className={`absolute inset-0 flex flex-col justify-center px-5 ${lowkey ? 'bg-ph-bg' : 'bg-ink'}`}>
            <p className={`text-2xl leading-snug ${lowkey ? 'font-pixel' : ''}`}>
              You've been scrolling for a while. Want to go back?
            </p>
            <button type="button" onClick={onBack} className={`mt-6 self-start px-4 py-2 text-sm ${tone.solid}`}>
              Go back
            </button>
          </div>
        )}
      </div>
    </AppBody>
  )
}
