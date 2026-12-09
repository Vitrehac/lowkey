import { appById } from '../apps/catalogue'
import { EmergencyHold } from '../lockdown/EmergencyHold'
import type { Session } from '../types'
import { formatBigCountdown, formatClock, remainingMs } from '../store/time'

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
      <div className="px-5 pt-4">
        <p className="font-pixel text-[28px] leading-none">{formatClock(now, true)}</p>
        <p className="mt-4 font-pixel text-[56px] leading-none">{formatBigCountdown(left)}</p>
        <p className="mt-3 text-sm text-ph-dim">Time left in this Lowkey session</p>
      </div>
      <div className="scroll-quiet mt-4 min-h-0 flex-1 overflow-y-auto px-3 pb-3">
        <ul>
          {session.allowed.map((id) => (
            <MenuRow key={id} id={id} onOpen={onOpen} />
          ))}
          {session.hidden.length > 0 && (
            <li>
              <button
                type="button"
                onClick={onOther}
                className="w-full border-b border-ph-faint px-2 py-3 text-left font-pixel text-[15px]"
              >
                Other apps
              </button>
            </li>
          )}
        </ul>
        {session.blocked.length > 0 && (
          <div className="mt-4">
            <p className="px-2 text-sm text-ph-dim">Blocked</p>
            <ul>
              {session.blocked.map((id) => (
                <MenuRow key={id} id={id} onOpen={onOpen} dim />
              ))}
            </ul>
          </div>
        )}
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
        className={`w-full border-b border-ph-faint px-2 py-3 text-left font-pixel text-[15px] ${dim ? 'text-ph-dim' : 'text-ph'}`}
      >
        {app?.name ?? id}
      </button>
    </li>
  )
}
