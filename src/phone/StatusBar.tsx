import { formatClock } from '../store/time'

const BATTERY = 76

export function StatusBar({ now }: { now: number }) {
  return (
    <div className="flex h-8 shrink-0 items-center justify-between px-3 text-[12px] text-paper">
      <time className="font-mono tabular-nums" dateTime={new Date(now).toISOString()}>
        {formatClock(now)}
      </time>
      <span className="flex items-center gap-1 font-mono text-[#A7AAA2] tabular-nums" aria-hidden="true">
        <span>{BATTERY}%</span>
        <span className="inline-flex h-2.5 w-5 items-center border border-current p-px">
          <span className="block h-full bg-current" style={{ width: `${BATTERY}%` }} />
        </span>
      </span>
    </div>
  )
}
