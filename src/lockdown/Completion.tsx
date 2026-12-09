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
      ? `You stayed lowkey for ${formatLength(completion.lengthMs)}`
      : `You ended Lowkey after ${formatLength(completion.lengthMs)}`
  return (
    <div className="flex min-h-0 flex-1 flex-col justify-center px-6 text-paper">
      <p className="font-serif text-[34px] leading-tight" role="status">
        {line}
      </p>
      <button
        type="button"
        onClick={onDone}
        className="mt-8 self-start bg-paper px-4 py-2 text-ink"
      >
        Continue
      </button>
    </div>
  )
}
