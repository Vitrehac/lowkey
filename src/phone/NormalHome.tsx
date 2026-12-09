import { CATALOGUE } from '../apps/catalogue'
import { AppGlyph } from '../apps/icons'
import type { CatalogueApp } from '../types'

const DOCK_IDS = ['phone', 'messages', 'maps', 'camera'] as const

const NOTIFICATIONS = [
  { appId: 'instagram', title: 'Instagram', body: 'mara shared a story · 2m', tile: '#E1306C' },
  { appId: 'youtube', title: 'YouTube', body: 'Night bus · Now playing suggestions', tile: '#FF0033' },
  { appId: 'chatgpt', title: 'ChatGPT', body: 'Your reply is ready', tile: '#10A37F' },
]

const BADGES: Record<string, number> = {
  instagram: 12,
  tiktok: 9,
  youtube: 6,
  chatgpt: 4,
  claude: 3,
}

const TILE: Record<string, { bg: string; dark?: boolean }> = {
  phone: { bg: 'linear-gradient(180deg, #64d26a 0%, #2fb14a 100%)' },
  messages: { bg: 'linear-gradient(180deg, #5ef06a 0%, #34c759 100%)' },
  contacts: { bg: 'linear-gradient(180deg, #8e8e93 0%, #636366 100%)' },
  maps: { bg: 'linear-gradient(160deg, #64d2ff 0%, #30d158 55%, #ffd60a 100%)' },
  camera: { bg: 'linear-gradient(180deg, #d1d1d6 0%, #8e8e93 100%)', dark: true },
  music: { bg: 'linear-gradient(160deg, #ff375f 0%, #ff2d55 45%, #bf5af2 100%)' },
  calendar: { bg: 'linear-gradient(180deg, #ffffff 12%, #ffffff 38%, #ff3b30 38%, #ff3b30 100%)', dark: true },
  notes: { bg: 'linear-gradient(180deg, #ffd60a 0%, #ffcc00 100%)', dark: true },
  instagram: { bg: 'radial-gradient(circle at 30% 30%, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5)' },
  tiktok: { bg: 'linear-gradient(135deg, #25f4ee 0%, #000 42%, #fe2c55 100%)' },
  youtube: { bg: 'linear-gradient(180deg, #ff453a 0%, #ff0033 100%)' },
  chatgpt: { bg: 'linear-gradient(180deg, #1a1a1a 0%, #10a37f 160%)' },
  claude: { bg: 'linear-gradient(160deg, #d4a27f 0%, #c4704b 100%)' },
  gemini: { bg: 'linear-gradient(135deg, #4c8bf5 0%, #9b72f0 50%, #f472b6 100%)' },
  perplexity: { bg: 'linear-gradient(180deg, #22d3ee 0%, #0e7490 100%)' },
  copilot: { bg: 'linear-gradient(135deg, #111111 0%, #3b82f6 120%)' },
  feed: { bg: 'linear-gradient(180deg, #ff9f0a 0%, #ff6b00 100%)' },
}

export function NormalHome({
  now: _now,
  onOpen,
}: {
  now: number
  onOpen: (appId: string) => void
}) {
  const dock = DOCK_IDS.map((id) => CATALOGUE.find((app) => app.id === id)!).filter(Boolean)
  const grid = CATALOGUE.filter((app) => !DOCK_IDS.includes(app.id as (typeof DOCK_IDS)[number]))

  return (
    <div className="ios-home relative flex min-h-0 flex-1 flex-col">
      <div className="ios-wallpaper pointer-events-none absolute inset-x-0 -top-11 bottom-0" aria-hidden="true" />

      <div className="relative z-10 flex min-h-0 flex-1 flex-col px-3 pt-1 pb-7">
        <ul className="mb-2 flex flex-col gap-1.5 px-0.5">
          {NOTIFICATIONS.map((note) => (
            <li key={note.appId}>
              <button
                type="button"
                onClick={() => onOpen(note.appId)}
                className="ios-banner flex w-full items-center gap-2.5 px-2.5 py-2 text-left"
              >
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center text-white shadow-sm"
                  style={{ background: note.tile, borderRadius: '22%' }}
                >
                  <AppGlyph name={iconFor(note.appId)} size={15} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-[12px] font-semibold text-white/95">{note.title}</span>
                    <span className="text-[10px] text-white/55">now</span>
                  </span>
                  <span className="block truncate text-[12px] text-white/80">{note.body}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="scroll-quiet min-h-0 flex-1 overflow-y-auto pt-1">
          <div className="grid grid-cols-4 gap-x-2 gap-y-3 px-1">
            {grid.map((app) => (
              <AppTile key={app.id} app={app} onOpen={onOpen} />
            ))}
          </div>
        </div>

        <div className="mt-2 flex flex-col items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-[6px] w-[6px] rounded-full bg-white" />
            <span className="h-[6px] w-[6px] rounded-full bg-white/35" />
            <span className="h-[6px] w-[6px] rounded-full bg-white/35" />
          </div>

          <div className="ios-dock flex w-full items-center justify-around px-3 py-2.5">
            {dock.map((app) => (
              <AppTile key={app.id} app={app} onOpen={onOpen} dock />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function AppTile({
  app,
  onOpen,
  dock = false,
}: {
  app: CatalogueApp
  onOpen: (appId: string) => void
  dock?: boolean
}) {
  const badge = BADGES[app.id]
  const tile = TILE[app.id] ?? { bg: '#333' }
  const dark = tile.dark

  return (
    <button
      type="button"
      onClick={() => onOpen(app.id)}
      className="flex flex-col items-center gap-1 text-center"
      aria-label={badge ? `${app.name}, ${badge} notifications` : app.name}
    >
      <span className="relative">
        <span
          className={`ios-icon grid place-items-center shadow-[0_1px_2px_rgba(0,0,0,0.25)] ${
            dark ? 'text-[#1c1c1e]' : 'text-white'
          }`}
          style={{ background: tile.bg }}
        >
          <AppGlyph name={app.icon} size={dock ? 24 : 22} />
        </span>
        {badge ? (
          <span className="absolute -top-1 -right-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#ff3b30] px-1 text-[11px] leading-none font-semibold text-white shadow-sm">
            {badge}
          </span>
        ) : null}
      </span>
      {dock ? null : (
        <span className="max-w-[72px] truncate text-[11px] leading-tight font-medium text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)]">
          {app.name}
        </span>
      )}
    </button>
  )
}

function iconFor(id: string) {
  return CATALOGUE.find((app) => app.id === id)?.icon ?? 'Phone'
}
