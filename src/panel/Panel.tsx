import { useState } from 'react'
import { useSandbox } from '../store/sandbox'
import { DURATION_PRESETS, formatLength, remainingMs } from '../store/time'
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
      <div className="flex items-center">
        <p className="bg-lcd px-2 py-1 font-pixel text-[16px] leading-[20px] text-lcd-ink">lowkey</p>
      </div>

      <h2 className="mt-4 text-[24px] leading-[30px] font-medium text-balance">
        Today, <span className="font-mono tabular-nums">{todayLabel(history, now)}</span>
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
                className={`border px-3 py-1.5 font-mono tabular-nums ${selected ? 'border-ink bg-lcd text-lcd-ink' : 'border-ink'}`}
              >
                {preset.label}
              </button>
            )
          })}
        </div>
        {running && (
          <p className="mt-2 max-w-[38ch] leading-relaxed">
            This session keeps its end time. A new length applies the next time you start.
          </p>
        )}
        <div className="mt-4 flex items-center gap-4">
          <button
            type="button"
            onClick={start}
            disabled={running}
            className="border border-ink bg-lcd px-4 py-2 font-medium text-lcd-ink disabled:opacity-40"
          >
            Start Lowkey
          </button>
          {running && session && (
            <p>
              {'Back in '}
              <span className="font-mono tabular-nums">{formatLength(remainingMs(session.endAt, now))}</span>.
            </p>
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
                  className="border border-ink bg-ink px-3 py-1.5 text-paper"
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
