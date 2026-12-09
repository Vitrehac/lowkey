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
    <div className="flex min-h-0 flex-1 flex-col justify-center px-6 text-ink">
      <p className="font-serif text-2xl leading-[1.2] font-semibold" role="status">
        {line}
      </p>
      <p className="mt-3 text-sm">Apps are available again.</p>
      <button
        type="button"
        onClick={onDone}
        className="mt-6 self-start rounded-[4px] bg-ink px-4 py-2 text-sm text-paper"
      >
        Continue
      </button>
    </div>
  )
}
