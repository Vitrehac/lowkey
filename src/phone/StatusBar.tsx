import { formatClock } from '../store/time'

const BATTERY = 76

export function StatusBar({ now, light = true }: { now: number; light?: boolean }) {
  const color = light ? 'text-white' : 'text-ink'

  return (
    <div
      className={`relative z-20 flex h-11 shrink-0 items-end justify-between px-5 pb-1.5 text-[12px] font-semibold tracking-tight ${color}`}
    >
      <time className="tabular-nums" dateTime={new Date(now).toISOString()}>
        {formatClock(now)}
      </time>
      <span className="flex items-center gap-[5px]" aria-hidden="true">
        <CellularBars />
        <WifiMark />
        <BatteryMark level={BATTERY} />
      </span>
    </div>
  )
}

function CellularBars() {
  return (
    <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
      <rect x="0" y="7.5" width="3" height="3.5" rx="0.6" />
      <rect x="4.5" y="5.5" width="3" height="5.5" rx="0.6" />
      <rect x="9" y="3" width="3" height="8" rx="0.6" />
      <rect x="13.5" y="0" width="3" height="11" rx="0.6" />
    </svg>
  )
}

function WifiMark() {
  return (
    <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor">
      <path d="M7.5 9.6a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z" />
      <path
        d="M4.1 7.55a4.8 4.8 0 0 1 6.8 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M1.55 5a8.2 8.2 0 0 1 11.9 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M-0.2 2.4a11.4 11.4 0 0 1 15.4 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function BatteryMark({ level }: { level: number }) {
  return (
    <span className="inline-flex items-center gap-[2px]">
      <span className="relative inline-flex h-[11px] w-[22px] items-center rounded-[3px] border border-current p-[1.5px]">
        <span
          className="block h-full rounded-[1.5px] bg-current"
          style={{ width: `${level}%` }}
        />
      </span>
      <span className="block h-[4px] w-[1.5px] rounded-r-[1px] bg-current opacity-40" />
    </span>
  )
}
