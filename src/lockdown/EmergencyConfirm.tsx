export function EmergencyConfirm({
  onKeep,
  onEnd,
}: {
  onKeep: () => void
  onEnd: () => void
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col justify-center px-5 text-ph">
      <p className="font-pixel text-2xl leading-[1.1]">End Lowkey now?</p>
      <p className="mt-3 text-sm leading-relaxed text-ph-dim">
        The session stops. History records it as an emergency exit.
      </p>
      <div className="mt-8 flex flex-col items-start gap-3">
        <button type="button" onClick={onKeep} className="border border-ph px-4 py-2 text-sm">
          Keep going
        </button>
        <button type="button" onClick={onEnd} className="bg-lcd-select px-4 py-2 text-sm text-ph-bg">
          End Lowkey
        </button>
      </div>
    </div>
  )
}
