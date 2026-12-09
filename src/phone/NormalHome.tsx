import { HomeIcon } from './homeIcons'

const DOCK = ['phone', 'messages', 'maps', 'music'] as const

const GRID: { id: string; name: string; badge?: number }[] = [
  { id: 'calendar', name: 'Calendar' },
  { id: 'camera', name: 'Camera' },
  { id: 'contacts', name: 'Contacts' },
  { id: 'notes', name: 'Notes' },
  { id: 'instagram', name: 'Instagram', badge: 3 },
  { id: 'tiktok', name: 'TikTok', badge: 12 },
  { id: 'youtube', name: 'YouTube', badge: 6 },
  { id: 'chatgpt', name: 'ChatGPT', badge: 4 },
  { id: 'claude', name: 'Claude', badge: 2 },
  { id: 'gemini', name: 'Gemini' },
  { id: 'perplexity', name: 'Perplexity' },
  { id: 'copilot', name: 'Copilot' },
  { id: 'feed', name: 'Feed', badge: 9 },
]

const BANNERS = [
  { appId: 'instagram', title: 'Instagram', body: 'mara shared a story' },
  { appId: 'chatgpt', title: 'ChatGPT', body: 'Your reply is ready' },
]

export function NormalHome({
  now: _now,
  onOpen,
}: {
  now: number
  onOpen: (appId: string) => void
}) {
  return (
    <div className="ios-wallpaper flex min-h-0 flex-1 flex-col px-3 pt-1 pb-2">
      <ul className="flex shrink-0 flex-col gap-1.5">
        {BANNERS.map((note) => (
          <li key={note.appId}>
            <button
              type="button"
              onClick={() => onOpen(note.appId)}
              className="ios-banner flex w-full items-center gap-2 px-2 py-1.5 text-left"
            >
              <span className="ios-icon h-7 w-7 shrink-0">
                <HomeIcon id={note.appId} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[12px] font-semibold text-white">{note.title}</span>
                <span className="block truncate text-[11px] text-white/80">{note.body}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-3 grid min-h-0 flex-1 grid-cols-4 content-start gap-x-2 gap-y-3 overflow-y-auto">
        {GRID.map((app) => (
          <AppButton key={app.id} id={app.id} name={app.name} badge={app.badge} onOpen={onOpen} />
        ))}
      </div>

      <div className="ios-dock mt-2 grid shrink-0 grid-cols-4 px-2 py-2.5">
        {DOCK.map((id) => (
          <AppButton
            key={id}
            id={id}
            name={id === 'phone' ? 'Phone' : id === 'messages' ? 'Messages' : id === 'maps' ? 'Maps' : 'Music'}
            onOpen={onOpen}
            dock
          />
        ))}
      </div>
    </div>
  )
}

function AppButton({
  id,
  name,
  badge,
  onOpen,
  dock = false,
}: {
  id: string
  name: string
  badge?: number
  onOpen: (appId: string) => void
  dock?: boolean
}) {
  return (
    <button type="button" aria-label={name} onClick={() => onOpen(id)} className="flex flex-col items-center gap-1">
      <span className="relative">
        <span className="ios-icon block h-[52px] w-[52px] shadow-[0_2px_6px_rgba(0,0,0,0.28)]">
          <HomeIcon id={id} />
        </span>
        {badge ? (
          <span className="absolute -top-1 -right-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#FF3B30] px-1 text-[10px] font-semibold text-white">
            {badge}
          </span>
        ) : null}
      </span>
      {dock ? null : (
        <span className="max-w-[68px] truncate text-[10px] font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
          {name}
        </span>
      )}
    </button>
  )
}
