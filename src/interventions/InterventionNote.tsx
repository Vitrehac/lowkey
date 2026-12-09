export function InterventionNote({ onDone }: { onDone: () => void }) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-1 flex-col justify-center px-3">
        <p className="text-[16px] leading-[20px]">You've opened blocked apps a few times.</p>
        <p className="mt-3 text-[16px] leading-[20px] text-lcd-mid">They can wait. Lowkey is still running.</p>
      </div>
      <div className="grid grid-cols-3 border-t border-lcd-ink">
        <button type="button" onClick={onDone} className="px-2 py-1 text-left text-[16px] leading-[20px]">
          Okay
        </button>
        <span />
        <span />
      </div>
    </div>
  )
}
