import { useState } from 'react'

const STEPS = [
  { title: 'lowkey', body: 'A basic phone, for a set time.', action: 'Next' },
  { title: '', body: 'Calls, messages, and maps stay.', action: 'Next' },
  { title: '', body: 'Social apps, feeds, and AI assistants wait.', action: 'Next' },
  {
    title: '',
    body: 'You pick the length. Hold for 5 seconds if you need to leave early.',
    action: 'Open the phone',
  },
]

export function Onboarding({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0)
  const screen = STEPS[step]
  const last = step === STEPS.length - 1

  return (
    <div className="flex h-full flex-col justify-between px-5 py-6 text-paper">
      <div>
        <p className="font-mono text-[12px] leading-4 text-[#A7AAA2]">
          {step + 1}/4
        </p>
        {screen.title ? (
          <h1 className="mt-4 text-[32px] leading-[36px] font-medium">{screen.title}</h1>
        ) : null}
        <p className={`text-[22px] leading-[28px] ${screen.title ? 'mt-3' : 'mt-4'}`}>{screen.body}</p>
      </div>
      <button
        type="button"
        onClick={() => {
          if (last) onDone()
          else setStep((current) => current + 1)
        }}
        className="self-start bg-lcd px-4 py-3 text-[16px] leading-5 font-medium text-lcd-ink"
      >
        {screen.action}
      </button>
    </div>
  )
}
