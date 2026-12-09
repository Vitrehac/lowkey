import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { appById } from '../apps/catalogue'
import { AppScreen } from '../apps/AppScreen'
import { InterventionNote } from '../interventions/InterventionNote'
import { Completion } from '../lockdown/Completion'
import { EmergencyConfirm } from '../lockdown/EmergencyConfirm'
import { NotNow } from '../lockdown/NotNow'
import { useLowkey } from '../store/useLowkey'
import { LowkeyHome } from './LowkeyHome'
import { NormalHome } from './NormalHome'
import { PhoneFrame } from './PhoneFrame'
import { StatusBar } from './StatusBar'

export function Phone() {
  const store = useLowkey()
  const reduce = useReducedMotion()
  const lowkey = store.session !== null
  const ease = [0, 0, 0.2, 1] as const

  return (
    <PhoneFrame>
      <motion.div
        className={`flex h-full flex-col ${lowkey ? '' : 'home-ui'}`}
        initial={false}
        animate={{ backgroundColor: lowkey ? '#14180F' : '#121417' }}
        transition={{ duration: lowkey ? 0.45 : 0, ease }}
      >
        <StatusBar now={store.now} lowkey={lowkey} />
        <div className="relative min-h-0 flex-1">
        <AnimatePresence initial={false}>
          <motion.div
            key={lowkey ? 'lowkey' : 'day'}
            className={`absolute inset-0 flex flex-col ${lowkey ? 'lcd-ui' : ''}`}
            initial={lowkey ? { opacity: 0, y: reduce ? 0 : 8 } : { opacity: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: lowkey ? 0.45 : 0, ease }}
          >
            {lowkey && store.session ? (
              <LowkeyStack />
            ) : (
              <DayStack />
            )}
          </motion.div>
        </AnimatePresence>
        </div>
      </motion.div>
    </PhoneFrame>
  )
}

function DayStack() {
  const { screen, completion, now, openApp, goHome, dismissCompletion } = useLowkey()
  if (screen.name === 'completion' && completion) {
    return <Completion completion={completion} onDone={dismissCompletion} />
  }
  if (screen.name === 'app') {
    return <AppScreen appId={screen.appId} lowkey={false} onBack={goHome} />
  }
  return <NormalHome now={now} onOpen={openApp} />
}

function LowkeyStack() {
  const store = useLowkey()
  const session = store.session
  if (!session) return null

  if (store.screen.name === 'emergency') {
    return <EmergencyConfirm onKeep={store.goHome} onEnd={() => store.end('emergency')} />
  }
  if (store.screen.name === 'intervention') {
    return <InterventionNote onDone={store.goHome} />
  }
  if (store.screen.name === 'notNow') {
    return (
      <NotNow
        appId={store.screen.appId}
        endAt={session.endAt}
        now={store.now}
        onBack={store.goHome}
      />
    )
  }
  if (store.screen.name === 'app') {
    return <AppScreen appId={store.screen.appId} lowkey onBack={store.goHome} />
  }
  if (store.screen.name === 'other') {
    return (
      <OtherApps
        ids={session.hidden}
        onOpen={store.openApp}
        onBack={store.goHome}
      />
    )
  }
  return (
    <LowkeyHome
      session={session}
      now={store.now}
      onOpen={store.openApp}
      onOther={store.goOther}
      onEmergency={store.showEmergency}
    />
  )
}

function OtherApps({
  ids,
  onOpen,
  onBack,
}: {
  ids: string[]
  onOpen: (appId: string) => void
  onBack: () => void
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col px-3 py-4 text-ph">
      <button type="button" onClick={onBack} className="self-start px-2 text-sm text-ph-dim">
        Back
      </button>
      <p className="mt-4 px-2 font-pixel text-[18px]">Other apps</p>
      {ids.length === 0 ? (
        <p className="mt-4 px-2 text-sm text-ph-dim">Nothing is hidden.</p>
      ) : (
        <ul className="mt-3">
          {ids.map((id) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => onOpen(id)}
                className="w-full border-b border-ph-faint px-2 py-3 text-left font-pixel text-[15px]"
              >
                {appById(id)?.name ?? id}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
