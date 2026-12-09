import { useState } from 'react'

const HOME_PHOTO = '/iphone-home.png'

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
    <div className="relative flex min-h-0 flex-1 flex-col">
      <img
        src={HOME_PHOTO}
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-x-0 -top-11 bottom-0 h-[calc(100%+2.75rem)] w-full object-cover object-center opacity-90 select-none"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-x-0 -top-11 bottom-0 bg-black/50" aria-hidden="true" />

      <div className="relative z-10 flex h-full flex-col justify-between px-6 pt-4 pb-10 text-white">
        <div>
          <p className="text-[12px] font-medium tracking-wide text-white/60">
            {step + 1}/4
          </p>
          {screen.title ? (
            <h1 className="mt-5 text-[34px] leading-[38px] font-semibold tracking-tight">
              {screen.title}
            </h1>
          ) : null}
          <p
            className={`text-[22px] leading-[28px] font-medium text-white/95 ${
              screen.title ? 'mt-3' : 'mt-6'
            }`}
          >
            {screen.body}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (last) onDone()
            else setStep((current) => current + 1)
          }}
          className="self-stretch rounded-2xl bg-white px-4 py-3.5 text-[16px] leading-5 font-semibold text-[#1c1c1e]"
        >
          {screen.action}
        </button>
      </div>
    </div>
  )
}
