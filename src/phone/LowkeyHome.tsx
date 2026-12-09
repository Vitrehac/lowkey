import { appById } from '../apps/catalogue'
import { EmergencyHold } from '../lockdown/EmergencyHold'
import type { Session } from '../types'
import { formatClock, formatCountdown, remainingMs } from '../store/time'

export function LowkeyHome({
  session,
  now,
  onOpen,
  onOther,
  onEmergency,
}: {
  session: Session
  now: number
  onOpen: (appId: string) => void
  onOther: () => void
  onEmergency: () => void
}) {
  const left = remainingMs(session.endAt, now)
  return (
    <div className="flex min-h-0 flex-1 flex-col text-ph">
      <div className="px-4 pt-4">
        <p className="font-pixel text-2xl leading-[1.1] tabular-nums">{formatClock(now, true)}</p>
        <p className="mt-2 font-pixel text-2xl leading-[1.1] tabular-nums">{formatCountdown(left)}</p>
      </div>
      <div className="scroll-quiet mt-4 min-h-0 flex-1 overflow-y-auto px-4 pb-2">
        <ul className="flex flex-col gap-2">
          {session.allowed.map((id) => (
            <MenuRow key={id} id={id} onOpen={onOpen} />
          ))}
          {session.hidden.length > 0 && (
            <li>
              <button
                type="button"
                onClick={onOther}
                className="w-full px-2 py-1 text-left font-pixel text-base leading-[1.3]"
              >
                Other apps
              </button>
            </li>
          )}
        </ul>
        {session.blocked.length > 0 && (
          <div className="mt-4 flex flex-col gap-2">
            <p className="px-2 font-pixel text-base leading-[1.3] text-ph-dim">Blocked</p>
            <ul className="flex flex-col gap-2">
              {session.blocked.map((id) => (
                <MenuRow key={id} id={id} onOpen={onOpen} dim />
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="shrink-0 px-4 pt-2 pb-3">
        <EmergencyHold onComplete={onEmergency} />
      </div>
    </div>
  )
}

function MenuRow({
  id,
  onOpen,
  dim = false,
}: {
  id: string
  onOpen: (appId: string) => void
  dim?: boolean
}) {
  const app = appById(id)
  return (
    <li>
      <button
        type="button"
        onClick={() => onOpen(id)}
        className={`w-full px-2 py-1 text-left font-pixel text-base leading-[1.3] ${dim ? 'text-ph-dim' : 'text-ph'}`}
      >
        {app?.name ?? id}
      </button>
    </li>
  )
}
