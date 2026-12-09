import { AppScreen } from '../apps/AppScreen'
import { Completion } from '../lockdown/Completion'
import { useLowkey } from '../store/useLowkey'
import { NokiaPhone } from './nokia/NokiaPhone'
import { NormalHome } from './NormalHome'
import { Onboarding } from './Onboarding'
import { PhoneFrame } from './PhoneFrame'
import { StatusBar } from './StatusBar'

export function Phone() {
  const store = useLowkey()
  if (store.session) return <NokiaPhone />

  return (
    <PhoneFrame>
      <div className="relative flex h-full flex-col">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20">
          <div className="pointer-events-auto">
            <StatusBar now={store.now} />
          </div>
        </div>
        <div className="flex min-h-0 flex-1 flex-col pt-11">
          <DayStack />
        </div>
      </div>
    </PhoneFrame>
  )
}

function DayStack() {
  const store = useLowkey()
  if (store.screen.name === 'completion' && store.completion) {
    return <Completion completion={store.completion} onDone={store.dismissCompletion} />
  }
  if (!store.onboardingDone) return <Onboarding onDone={store.finishOnboarding} />
  if (store.screen.name === 'app') {
    return <AppScreen appId={store.screen.appId} lowkey={false} onBack={store.goHome} />
  }
  return <NormalHome now={store.now} onOpen={store.openApp} />
}
