import { Desktop } from './Desktop'
import { LowkeyProvider } from '../store/LowkeyContext'
import { SandboxProvider } from '../store/sandbox'

export function App() {
  return (
    <LowkeyProvider>
      <SandboxProvider>
        <Desktop />
      </SandboxProvider>
    </LowkeyProvider>
  )
}
