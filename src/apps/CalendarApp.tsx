import { useState } from 'react'
import { useSandbox } from '../store/sandbox'
import { AppBody, AppHeader, phoneTone } from './ScreenShell'

export function CalendarApp({ lowkey, onBack }: { lowkey: boolean; onBack: () => void }) {
  const { events, addEvent } = useSandbox()
  const tone = phoneTone(lowkey)
  const [title, setTitle] = useState('')

  return (
    <AppBody lowkey={lowkey}>
      <AppHeader title="Calendar" lowkey={lowkey} onBack={onBack} />
      <div className="scroll-quiet min-h-0 flex-1 overflow-y-auto px-4 pt-3 pb-4">
        <p className={`text-[12px] ${tone.muted}`}>Today, example events.</p>
        <ul className="mt-3">
          {events.map((event) => (
            <li key={event.id} className={`flex gap-3 border-b py-2 text-sm ${tone.line}`}>
              <span className={`w-16 shrink-0 ${tone.muted}`}>{event.time}</span>
              <span>{event.title}</span>
            </li>
          ))}
        </ul>
        <form
          className="mt-4 flex gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            addEvent(title)
            setTitle('')
          }}
        >
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            aria-label="Event title"
            placeholder="Add an event"
            className={`min-w-0 flex-1 border-b py-1 text-sm ${tone.line}`}
          />
          <button type="submit" disabled={!title.trim()} className={`px-3 py-1 text-sm disabled:opacity-40 ${tone.solid}`}>
            Add
          </button>
        </form>
      </div>
    </AppBody>
  )
}
