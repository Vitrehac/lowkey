import { Desktop } from './Desktop'
import { LowkeyProvider } from '../store/LowkeyContext'

export function App() {
  return (
    <LowkeyProvider>
      <Desktop />
    </LowkeyProvider>
  )
}
