import type { Completion as CompletionState } from '../types'
import { formatLength } from '../store/time'

export function Completion({
  completion,
  onDone,
}: {
  completion: CompletionState
  onDone: () => void
}) {
  const line =
    completion.endedBy === 'timer'
      ? `You stayed lowkey for ${formatLength(completion.lengthMs)}.`
      : `You ended Lowkey after ${formatLength(completion.lengthMs)}.`
  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div className="ios-wallpaper pointer-events-none absolute inset-x-0 -top-11 bottom-0 opacity-80" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 -top-11 bottom-0 bg-black/50" aria-hidden="true" />
      <div className="relative z-10 flex min-h-0 flex-1 flex-col justify-center px-6 pb-8 text-white">
        <p className="text-[24px] leading-[30px] font-semibold" role="status">
          {line}
        </p>
        <p className="mt-3 text-[14px] leading-5 text-white/75">Apps are available again.</p>
        <button
          type="button"
          onClick={onDone}
          className="mt-6 self-stretch rounded-2xl bg-white px-4 py-3.5 text-[16px] leading-5 font-semibold text-[#1c1c1e]"
        >
          Continue
        </button>
      </div>
    </div>
  )
}
