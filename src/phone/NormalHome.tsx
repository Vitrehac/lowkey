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
    <div className="flex min-h-0 flex-1 flex-col text-ink">
      <div className="scroll-quiet min-h-0 flex-1 overflow-y-auto pb-5">
        <p className="px-4 pt-3 font-sans text-2xl leading-[1.1] tabular-nums">{formatClock(now)}</p>
        <p className="mt-1 px-4 text-sm">{formatDay(now)}</p>

        <div className="mt-4 px-4">
          <p className="text-sm">Simulated notifications</p>
          <ul className="mt-2 border-y border-hairline">
            {NOTIFICATIONS.map((note) => (
              <li key={note.appId} className="border-b border-hairline last:border-b-0">
                <button
                  type="button"
                  onClick={() => onOpen(note.appId)}
                  className="w-full py-2 text-left"
                >
                  <span className="block text-sm font-medium">{note.title}</span>
                  <span className="block text-sm">{note.body}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-y-4 px-2">
          {CATALOGUE.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => onOpen(app.id)}
              className="flex flex-col items-center gap-1 px-1 text-center"
            >
              <AppGlyph name={app.icon} size={16} />
              <span className="text-[13px] leading-tight">{app.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
