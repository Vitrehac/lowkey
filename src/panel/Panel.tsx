import { useState } from 'react'
import { useSandbox } from '../store/sandbox'
import { DURATION_PRESETS, formatCountdown, formatLength, remainingMs } from '../store/time'
import { useLowkey } from '../store/useLowkey'
import type { HistoryItem } from '../types'
import { AppEditor } from './AppEditor'
import { HistoryList } from './HistoryList'
import { YourDay } from './YourDay'

export function Panel() {
  const { now, durationMs, session, history, setDuration, start, reset } = useLowkey()
  const sandbox = useSandbox()
  const [confirming, setConfirming] = useState(false)
  const running = session !== null

  return (
    <aside className="flex h-[700px] w-full max-w-[26.25rem] flex-col px-6 text-sm">
      <div className="flex items-center gap-2">
        <Mark />
        <p className="font-medium">Lowkey</p>
      </div>

      <h2 className="mt-4 font-serif text-2xl leading-[1.2] font-semibold tracking-[-0.01em] text-balance">
        Today, <span className="tabular-nums">{todayLabel(history, now)}</span>
      </h2>

      <YourDay />

      <div className="scroll-quiet mt-4 min-h-0 flex-1 overflow-y-auto">
        <AppEditor />
      </div>

      <div className="mt-4 shrink-0">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Duration">
          {DURATION_PRESETS.map((preset) => {
            const selected = durationMs === preset.ms
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setDuration(preset.ms)}
                className={`rounded-[4px] border px-3 py-1.5 tabular-nums transition-colors duration-150 ${selected ? 'border-ink' : 'border-hairline'}`}
              >
                {preset.label}
              </button>
            )
          })}
        </div>
        {running && (
          <p className="mt-2 max-w-[38ch] leading-relaxed">
            This session keeps its original end time. A new duration applies the next time you start.
          </p>
        )}
        <div className="mt-4 flex items-center gap-4">
          <button
            type="button"
            onClick={start}
            disabled={running}
            className="rounded-[4px] bg-sage px-4 py-2 font-medium text-paper transition-transform duration-150 ease-out active:enabled:scale-[0.96] disabled:opacity-40"
          >
            Start Lowkey
          </button>
          {running && session && (
            <p className="tabular-nums">{formatCountdown(remainingMs(session.endAt, now))}</p>
          )}
        </div>
        {running && <p className="mt-2 text-warning">Hold for 5 seconds to end the session.</p>}
        <HistoryList />
        <div className="mt-4">
          {confirming ? (
            <div>
              <p>Clear this demo and start over?</p>
              <div className="mt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    reset()
                    sandbox.reset()
                    setConfirming(false)
                  }}
                  className="rounded-[4px] bg-ink px-3 py-1.5 text-paper"
                >
                  Clear demo
                </button>
                <button type="button" onClick={() => setConfirming(false)} className="px-3 py-1.5">
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button type="button" onClick={() => setConfirming(true)}>
              Reset demo
            </button>
          )}
        </div>
        <p className="mt-4 text-[13px] leading-[1.4] font-medium">
          PC simulation of the Lowkey Android app
        </p>
      </div>
    </aside>
  )
}

function todayLabel(history: HistoryItem[], now: number) {
  const start = new Date(now)
  start.setHours(0, 0, 0, 0)
  const ms = history.reduce((sum, item) => {
    const time = new Date(item.date).getTime()
    if (Number.isNaN(time) || time < start.getTime()) return sum
    return sum + item.lengthMs
  }, 0)
  if (ms <= 0) return '0 min'
  return formatLength(ms)
}

function Mark() {
  return (
    <svg viewBox="0 0 256 256" width="20" height="20" aria-hidden="true" className="shrink-0">
      <path fill="currentColor" d="M36 62H86V144H220V194H36Z" />
    </svg>
  )
}
