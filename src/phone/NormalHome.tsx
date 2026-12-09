import { CATALOGUE } from '../apps/catalogue'
import { AppGlyph } from '../apps/icons'
import { formatClock, formatDay } from '../store/time'

const NOTIFICATIONS = [
  { appId: 'instagram', title: 'Instagram', body: 'New story from Mara', tile: '#8C4A62' },
  { appId: 'youtube', title: 'YouTube', body: 'Night bus is ready to play', tile: '#8C3A3A' },
  { appId: 'chatgpt', title: 'ChatGPT', body: 'A reply is waiting', tile: '#2F6B4A' },
]

const TILE: Record<string, string> = {
  phone: '#3E6B4F',
  messages: '#3D6B8C',
  contacts: '#6A5E4E',
  maps: '#3E6B52',
  camera: '#4A4A4A',
  music: '#8C3E4A',
  calendar: '#8C4A3A',
  notes: '#8C7340',
  instagram: '#8C4A62',
  tiktok: '#2C2C2C',
  youtube: '#8C3A3A',
  chatgpt: '#2F6B4A',
  claude: '#8C5A3A',
  gemini: '#3A5A8C',
  perplexity: '#2F6A6A',
  copilot: '#3A4A7A',
  feed: '#6A5A3A',
}

export function NormalHome({
  now,
  onOpen,
}: {
  now: number
  onOpen: (appId: string) => void
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col text-home-text">
      <div className="scroll-quiet min-h-0 flex-1 overflow-y-auto px-4 pb-4">
        <p className="pt-2 text-[28px] leading-none tabular-nums">{formatClock(now)}</p>
        <p className="mt-1 text-sm text-home-muted">{formatDay(now)}</p>

        <p className="mt-4 text-[12px] text-home-muted">Example notifications</p>
        <ul className="mt-2 flex flex-col gap-2">
          {NOTIFICATIONS.map((note) => (
            <li key={note.appId}>
              <button
                type="button"
                onClick={() => onOpen(note.appId)}
                className="flex w-full items-center gap-3 rounded-[12px] bg-home-card px-3 py-2 text-left"
              >
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-[8px] text-white"
                  style={{ background: note.tile }}
                >
                  <AppGlyph name={iconFor(note.appId)} size={16} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium">{note.title}</span>
                  <span className="block truncate text-sm text-home-muted">{note.body}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-5 grid grid-cols-4 gap-x-2 gap-y-4">
          {CATALOGUE.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => onOpen(app.id)}
              className="flex flex-col items-center gap-1 text-center"
            >
              <span
                className="grid h-11 w-11 place-items-center rounded-[12px] text-white"
                style={{ background: TILE[app.id] ?? '#4A4A4A' }}
              >
                <AppGlyph name={app.icon} size={18} />
              </span>
              <span className="text-[11px] leading-tight text-home-text">{app.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function iconFor(id: string) {
  return CATALOGUE.find((app) => app.id === id)?.icon ?? 'Phone'
}
