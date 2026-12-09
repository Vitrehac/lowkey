import { appById } from '../apps/catalogue'
import { formatCountdown, remainingMs } from '../store/time'

export function NotNow({
  appId,
  endAt,
  now,
  onBack,
}: {
  appId: string
  endAt: number
  now: number
  onBack: () => void
}) {
  const name = appById(appId)?.name ?? 'That app'
  const left = formatCountdown(remainingMs(endAt, now))
  return (
    <div className="flex min-h-0 flex-1 flex-col px-5 py-4 text-ph">
      <button type="button" onClick={onBack} className="self-start text-sm text-ph-dim">
        Back
      </button>
      <div className="flex flex-1 flex-col justify-center">
        <p className="text-sm text-ph-dim">{name}</p>
        <p className="mt-3 font-pixel text-[22px] leading-snug">
          Not now. Lowkey ends in {left}
        </p>
      </div>
    </div>
  )
}
