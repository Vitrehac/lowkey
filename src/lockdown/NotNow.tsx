import { appById } from '../apps/catalogue'
import { PixelIcon } from '../phone/nokia/icons'
import { formatLowkeyLeft, remainingMs } from '../store/time'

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
  const left = formatLowkeyLeft(remainingMs(endAt, now))
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-1 flex-col items-center justify-center px-3 text-center">
        <PixelIcon id="lock" size={48} />
        <p className="mt-3 text-[24px] leading-[28px]">Not now.</p>
        <p className="mt-3 text-[16px] leading-[20px]">
          {name} can wait. Your friends are here.
        </p>
        <p className="mt-3 text-[16px] leading-[20px]">LOWKEY {left}</p>
      </div>
      <div className="grid grid-cols-3 border-t border-lcd-ink">
        <span />
        <span />
        <button type="button" onClick={onBack} className="px-2 py-1 text-right text-[16px] leading-[20px]">
          Back
        </button>
      </div>
    </div>
  )
}
