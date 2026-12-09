import { useState } from 'react'
import { useSandbox } from '../store/sandbox'
import { DURATION_PRESETS, formatCountdown, remainingMs } from '../store/time'
import { useLowkey } from '../store/useLowkey'
import { AppEditor } from './AppEditor'
import { HistoryList } from './HistoryList'
import { YourDay } from './YourDay'

export function Panel() {
  const {
    now,
    durationMs,
    session,
    setDuration,
    start,
    reset,
  } = useLowkey()
  const sandbox = useSandbox()
  const [confirming, setConfirming] = useState(false)
  const running = session !== null

  return (
    <aside className="flex w-full max-w-[420px] flex-col lg:max-h-[700px] lg:overflow-y-auto lg:pr-1">
      <h1 className="font-serif text-5xl leading-none">Lowkey</h1>
      <p className="mt-3 max-w-[34ch] text-[15px] text-quiet">
        PC simulation of the Lowkey Android app
      </p>
      <p className="mt-4 max-w-[40ch] text-sm leading-relaxed">
        Pick a duration and start. The handset keeps the session until the timer ends, or you use the emergency exit.
      </p>

      <h2 className="mt-8 font-serif text-2xl">Duration</h2>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Duration">
        {DURATION_PRESETS.map((preset) => {
          const selected = durationMs === preset.ms
          return (
            <button
              key={preset.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setDuration(preset.ms)}
              className={`px-3 py-1.5 text-sm ${selected ? 'bg-ink text-paper' : 'text-ink ring-1 ring-hairline'}`}
            >
              {preset.label}
            </button>
          )
        })}
      </div>
      {running && (
        <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-quiet">
          This session keeps its original end time. A new duration applies the next time you start.
        </p>
      )}

      <div className="mt-6 flex items-center gap-4">
        <button
          type="button"
          onClick={start}
          disabled={running}
          className="bg-sage-deep px-4 py-2 text-sm text-paper disabled:cursor-not-allowed disabled:opacity-40"
        >
          Start Lowkey
        </button>
        {running && session && (
          <p className="font-pixel text-sm text-sage-deep">
            {formatCountdown(remainingMs(session.endAt, now))}
          </p>
        )}
      </div>

      <AppEditor />
      <YourDay />
      <HistoryList />

      <div className="mt-8 border-t border-hairline pt-4">
        {confirming ? (
          <div>
            <p className="text-sm">Clear this demo and start over?</p>
            <div className="mt-3 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  reset()
                  sandbox.reset()
                  setConfirming(false)
                }}
                className="bg-ink px-3 py-1.5 text-sm text-paper"
              >
                Clear demo
              </button>
              <button type="button" onClick={() => setConfirming(false)} className="px-3 py-1.5 text-sm">
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirming(true)} className="text-sm text-quiet">
            Reset demo
          </button>
        )}
      </div>
    </aside>
  )
}
