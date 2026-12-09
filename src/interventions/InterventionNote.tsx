export function InterventionNote({ onDone }: { onDone: () => void }) {
  return (
    <div className="flex h-full flex-col justify-center bg-ph-bg px-5 text-ph">
      <p className="font-pixel text-[22px] leading-snug">
        You've opened blocked apps a few times.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-ph-dim">
        They can wait. Lowkey is still running.
      </p>
      <button type="button" onClick={onDone} className="mt-8 self-start border border-ph px-4 py-2 text-sm">
        Okay
      </button>
    </div>
  )
}
