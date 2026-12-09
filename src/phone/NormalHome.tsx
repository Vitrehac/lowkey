import { CATALOGUE } from '../apps/catalogue'
import type { CatalogueApp } from '../types'
import { IosAppIcon } from './iosIcons'

const DOCK_IDS = ['phone', 'messages', 'maps', 'camera'] as const

const NOTIFICATIONS = [
  { appId: 'instagram', title: 'Instagram', body: 'mara shared a story · 2m' },
  { appId: 'youtube', title: 'YouTube', body: 'Night bus · Now playing suggestions' },
  { appId: 'chatgpt', title: 'ChatGPT', body: 'Your reply is ready' },
]

const BADGES: Record<string, number> = {
  instagram: 12,
  tiktok: 9,
  youtube: 6,
  chatgpt: 4,
  claude: 3,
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
                <span className="shrink-0 shadow-sm" style={{ borderRadius: '22%', overflow: 'hidden' }}>
                  <IosAppIcon appId={note.appId} size={32} />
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

  return (
    <button
      type="button"
      onClick={() => onOpen(app.id)}
      className="flex flex-col items-center gap-1 text-center"
      aria-label={badge ? `${app.name}, ${badge} notifications` : app.name}
    >
      <span className="relative">
        <span className="ios-icon shadow-[0_1px_2px_rgba(0,0,0,0.25)]">
          <IosAppIcon appId={app.id} size={54} />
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
