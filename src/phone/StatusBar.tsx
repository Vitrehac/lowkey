import { formatClock } from '../store/time'

const BATTERY = 76

export function StatusBar({ now, lowkey }: { now: number; lowkey: boolean }) {
  return (
    <div className={`relative flex h-9 shrink-0 items-center justify-between px-4 text-sm ${lowkey ? 'text-ph' : 'text-home-text'}`}>
      <span
        className={`pointer-events-none absolute left-1/2 top-2 h-1.5 w-1.5 -translate-x-1/2 rounded-full ${lowkey ? 'bg-ph-dim' : 'bg-home-muted'}`}
        aria-hidden="true"
      />
      <time className="tabular-nums" dateTime={new Date(now).toISOString()}>{formatClock(now)}</time>
      <span className={`flex items-center gap-1 tabular-nums ${lowkey ? 'text-ph-dim' : 'text-home-muted'}`} aria-hidden="true">
        <span>{BATTERY}%</span>
        <span className="inline-flex h-2.5 w-5 items-center rounded-[2px] border border-current p-px">
          <span className="block h-full bg-current" style={{ width: `${BATTERY}%` }} />
        </span>
      </span>
    </div>
  )
}
