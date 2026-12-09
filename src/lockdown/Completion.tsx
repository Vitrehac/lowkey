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
    <div className="flex min-h-0 flex-1 flex-col justify-center px-6 text-paper">
      <p className="text-[24px] leading-[30px] font-medium" role="status">
        {line}
      </p>
      <p className="mt-3 text-[14px] leading-5">Apps are available again.</p>
      <button
        type="button"
        onClick={onDone}
        className="mt-6 self-start bg-lcd px-4 py-2 text-[14px] leading-5 font-medium text-lcd-ink"
      >
        Continue
      </button>
    </div>
  )
}
