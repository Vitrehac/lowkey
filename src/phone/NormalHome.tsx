/**
 * Normal mode home = the real iPhone photo (visual only).
 * App functions still live in src/apps/* via AppScreen — opened by hotspots + banners.
 */

const HOME_PHOTO = '/iphone-home.png'

/**
 * Invisible hit targets over the photo, roughly aligned to icon/dock positions.
 * Opening calls store.openApp → Phone DayStack → AppScreen (Messages, Phone, …).
 */
const HOTSPOTS: { appId: string; label: string; top: string; left: string; width: string; height: string }[] = [
  // Top rows (partially under banners — still tappable at edges)
  { appId: 'calendar', label: 'Calendar', top: '14%', left: '28%', width: '20%', height: '10%' },
  { appId: 'camera', label: 'Camera', top: '14%', left: '74%', width: '20%', height: '10%' },
  { appId: 'maps', label: 'Maps', top: '27%', left: '51%', width: '20%', height: '10%' },
  { appId: 'notes', label: 'Notes', top: '40%', left: '28%', width: '20%', height: '10%' },
  { appId: 'feed', label: 'News / Feed', top: '40%', left: '74%', width: '20%', height: '10%' },
  { appId: 'contacts', label: 'Contacts', top: '53%', left: '5%', width: '20%', height: '10%' },
  { appId: 'music', label: 'Music (grid)', top: '66%', left: '28%', width: '20%', height: '10%' },
  // Dock — Phone, Safari→Maps, Messages, Music
  { appId: 'phone', label: 'Phone', top: '85%', left: '6%', width: '20%', height: '11%' },
  { appId: 'maps', label: 'Safari / Maps', top: '85%', left: '29%', width: '20%', height: '11%' },
  { appId: 'messages', label: 'Messages', top: '85%', left: '52%', width: '20%', height: '11%' },
  { appId: 'music', label: 'Music', top: '85%', left: '75%', width: '20%', height: '11%' },
]

/** Notification banners → social + AI AppScreens that aren't on the stock photo. */
const BANNERS = [
  { appId: 'instagram', title: 'Instagram', body: 'mara shared a story · 2m' },
  { appId: 'youtube', title: 'YouTube', body: 'Night bus · Now playing suggestions' },
  { appId: 'chatgpt', title: 'ChatGPT', body: 'Your reply is ready' },
]

/** Compact chips for remaining catalogue apps (TikTok + other assistants). */
const CHIPS = [
  { appId: 'tiktok', label: 'TikTok' },
  { appId: 'claude', label: 'Claude' },
  { appId: 'gemini', label: 'Gemini' },
  { appId: 'perplexity', label: 'Perplexity' },
  { appId: 'copilot', label: 'Copilot' },
]

export function NormalHome({
  now: _now,
  onOpen,
}: {
  now: number
  onOpen: (appId: string) => void
}) {
  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <img
        src={HOME_PHOTO}
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-x-0 -top-11 bottom-0 h-[calc(100%+2.75rem)] w-full object-cover object-center select-none"
      />

      <div className="absolute inset-x-0 -top-11 bottom-0 z-10">
        {HOTSPOTS.map((spot) => (
          <button
            key={`${spot.appId}-${spot.label}-${spot.left}`}
            type="button"
            aria-label={spot.label}
            onClick={() => onOpen(spot.appId)}
            className="absolute cursor-pointer bg-transparent"
            style={{
              top: spot.top,
              left: spot.left,
              width: spot.width,
              height: spot.height,
            }}
          />
        ))}
      </div>

      {/* Content only as tall as banners/chips — must not cover dock hotspots */}
      <div className="pointer-events-none relative z-20 px-3 pt-1">
        <ul className="flex flex-col gap-1.5">
          {BANNERS.map((note) => (
            <li key={note.appId} className="pointer-events-auto">
              <button
                type="button"
                onClick={() => onOpen(note.appId)}
                className="ios-banner flex w-full items-center gap-2.5 px-2.5 py-2 text-left"
              >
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

        <div className="pointer-events-auto mt-2 flex flex-wrap gap-1.5">
          {CHIPS.map((chip) => (
            <button
              key={chip.appId}
              type="button"
              onClick={() => onOpen(chip.appId)}
              className="rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md"
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
