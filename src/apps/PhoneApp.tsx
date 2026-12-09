import { useState } from 'react'
import { useDial } from '../phone/nokia/dial'
import { useLowkey } from '../store/useLowkey'
import { useSandbox } from '../store/sandbox'
import { AppBody, AppHeader, phoneTone } from './ScreenShell'

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']

export function PhoneApp({ lowkey, onBack }: { lowkey: boolean; onBack: () => void }) {
  const { now } = useLowkey()
  const { call, startCall, hangUp } = useSandbox()
  const dial = useDial()
  const tone = phoneTone(lowkey)
  const [localDigits, setLocalDigits] = useState('')
  const digits = lowkey ? dial.digits : localDigits

  return (
    <AppBody lowkey={lowkey}>
      <AppHeader title="Phone" lowkey={lowkey} onBack={onBack} />
      {call ? (
        <div className="flex flex-1 flex-col items-center justify-center px-6">
          <p className={`text-[16px] leading-5 ${tone.muted}`}>No phone network.</p>
          <p className="mt-4 text-2xl tabular-nums">{call.number}</p>
          <p className="mt-2 text-sm">{formatCall(now - call.startedAt)}</p>
          <button type="button" onClick={hangUp} className={`mt-8 px-4 py-2 text-sm ${tone.solid}`}>
            Hang up
          </button>
        </div>
      ) : lowkey ? (
        <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
          <p className={`text-[24px] leading-[28px] ${digits ? '' : tone.muted}`}>{digits || 'Number'}</p>
          <button
            type="button"
            onClick={dial.backspace}
            className={`mt-4 px-3 py-1 text-[16px] leading-5 ${tone.muted}`}
          >
            Clear
          </button>
          <p className={`mt-4 text-[16px] leading-5 ${tone.muted}`}>No phone network.</p>
        </div>
      ) : (
        <div className="flex flex-1 flex-col px-6 pt-6">
          <p className={`min-h-8 text-center text-2xl ${digits ? '' : tone.muted}`}>
            {digits || 'Number'}
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {KEYS.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setLocalDigits((prev) => prev + key)}
                className={`border py-3 text-lg ${tone.line}`}
              >
                {key}
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => setLocalDigits((prev) => prev.slice(0, -1))}
              className={`flex-1 border py-2 text-sm ${tone.line}`}
            >
              Delete
            </button>
            <button
              type="button"
              disabled={!digits.trim()}
              onClick={() => startCall(digits)}
              className={`flex-1 py-2 text-sm disabled:opacity-40 ${tone.solid}`}
            >
              Call
            </button>
          </div>
          <p className={`mt-3 text-center text-[12px] ${tone.muted}`}>No phone network.</p>
        </div>
      )}
    </AppBody>
  )
}

function formatCall(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000))
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}
