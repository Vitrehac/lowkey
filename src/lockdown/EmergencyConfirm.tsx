export function EmergencyConfirm({
  onKeep,
  onEnd,
}: {
  onKeep: () => void
  onEnd: () => void
}) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-1 flex-col justify-center px-3">
        <p className="text-[24px] leading-[28px]">End Lowkey now?</p>
        <p className="mt-3 text-[16px] leading-[20px] text-lcd-mid">The session stops. History records an emergency exit.</p>
      </div>
      <div className="grid grid-cols-2 border-t border-lcd-ink">
        <button type="button" onClick={onKeep} className="px-2 py-1 text-left text-[16px] leading-[20px]">
          Keep going
        </button>
        <button type="button" onClick={onEnd} className="px-2 py-1 text-right text-[16px] leading-[20px]">
          End Lowkey
        </button>
      </div>
    </div>
  )
}
