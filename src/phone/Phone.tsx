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
      <div className="flex h-full flex-col">
        <StatusBar now={store.now} />
        <DayStack />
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
