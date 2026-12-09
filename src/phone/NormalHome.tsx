import { CATALOGUE } from '../apps/catalogue'
import { AppGlyph } from '../apps/icons'
import { formatClock, formatDay } from '../store/time'

const NOTIFICATIONS = [
  { appId: 'instagram', title: 'Instagram', body: 'New story from Mara', tile: '#E1306C' },
  { appId: 'youtube', title: 'YouTube', body: 'Night bus is ready to play', tile: '#FF0033' },
  { appId: 'chatgpt', title: 'ChatGPT', body: 'A reply is waiting', tile: '#10A37F' },
]

const BADGES: Record<string, number> = {
  instagram: 12,
  tiktok: 9,
  youtube: 6,
  chatgpt: 4,
  claude: 3,
}

const TILE: Record<string, string> = {
  phone: '#F2F0E9',
  messages: '#1F8A4C',
  contacts: '#8D6E63',
  maps: '#2E7D32',
  camera: '#546E7A',
  music: '#C62828',
  calendar: '#F9A825',
  notes: '#6D4C41',
  instagram: '#E1306C',
  tiktok: '#111111',
  youtube: '#FF0033',
  chatgpt: '#10A37F',
  claude: '#C4704B',
  gemini: '#1A73E8',
  perplexity: '#1F6F78',
  copilot: '#111111',
  feed: '#5C6BC0',
}

const DARK_ICON = new Set(['phone'])

export function NormalHome({
  now,
  onOpen,
}: {
  now: number
  onOpen: (appId: string) => void
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col text-paper">
      <div className="scroll-quiet min-h-0 flex-1 overflow-y-auto px-3 pt-2 pb-4">
        <p className="text-[32px] leading-none">{formatClock(now)}</p>
        <p className="mt-1 text-[13px] text-[#A7AAA2]">{formatDay(now)}</p>

        <ul className="mt-4 flex flex-col gap-1.5">
          {NOTIFICATIONS.map((note) => (
            <li key={note.appId}>
              <button
                type="button"
                onClick={() => onOpen(note.appId)}
                className="flex w-full items-center gap-2 border border-[#3A3C38] bg-[#22241F] px-2 py-2 text-left"
              >
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center text-white"
                  style={{ background: note.tile, borderRadius: 4 }}
                >
                  <AppGlyph name={iconFor(note.appId)} size={16} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-medium">{note.title}</span>
                  <span className="block truncate text-[13px] text-[#A7AAA2]">{note.body}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-4 grid grid-cols-4 gap-x-2 gap-y-3">
          {CATALOGUE.map((app) => {
            const badge = BADGES[app.id]
            const dark = DARK_ICON.has(app.id)
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => onOpen(app.id)}
                className="flex flex-col items-center gap-1 text-center"
                aria-label={badge ? `${app.name}, ${badge} notifications` : app.name}
              >
                <span className="relative">
                  <span
                    className={`grid h-12 w-12 place-items-center border border-[#3A3C38] ${dark ? 'text-ink' : 'text-white'}`}
                    style={{ background: TILE[app.id] ?? '#333', borderRadius: 4 }}
                  >
                    <AppGlyph name={app.icon} size={20} />
                  </span>
                  {badge ? (
                    <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center bg-[#C4321A] px-1 font-mono text-[10px] leading-4 text-white">
                      {badge}
                    </span>
                  ) : null}
                </span>
                <span className="text-[11px] leading-tight text-paper">{app.name}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function iconFor(id: string) {
  return CATALOGUE.find((app) => app.id === id)?.icon ?? 'Phone'
}
