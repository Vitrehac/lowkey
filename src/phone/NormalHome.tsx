import { CATALOGUE } from '../apps/catalogue'
import { AppGlyph } from '../apps/icons'
import { formatClock, formatDay } from '../store/time'

const NOTIFICATIONS = [
  { appId: 'instagram', title: 'Instagram', body: 'New story from Mara' },
  { appId: 'youtube', title: 'YouTube', body: 'Night bus is ready to play' },
  { appId: 'chatgpt', title: 'ChatGPT', body: 'A reply is waiting' },
]

export function NormalHome({
  now,
  onOpen,
}: {
  now: number
  onOpen: (appId: string) => void
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col text-paper">
      <div className="scroll-quiet min-h-0 flex-1 overflow-y-auto pb-5">
        <p className="px-5 pt-3 font-serif text-5xl leading-none">{formatClock(now)}</p>
        <p className="mt-2 px-5 text-sm text-hairline">{formatDay(now)}</p>

        <div className="mt-5 px-4">
          <p className="px-1 text-[12px] text-hairline">Simulated notifications</p>
          <ul className="mt-2 border-y border-sage-deep">
            {NOTIFICATIONS.map((note) => (
              <li key={note.appId} className="border-b border-sage-deep last:border-b-0">
                <button
                  type="button"
                  onClick={() => onOpen(note.appId)}
                  className="w-full px-1 py-2.5 text-left"
                >
                  <span className="block text-sm">{note.title}</span>
                  <span className="block text-sm text-hairline">{note.body}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 grid grid-cols-4 gap-y-4 px-2">
          {CATALOGUE.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => onOpen(app.id)}
              className="flex flex-col items-center gap-1 px-1 text-center"
            >
              <AppGlyph name={app.icon} size={22} />
              <span className="text-[11px] leading-tight text-paper">{app.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
