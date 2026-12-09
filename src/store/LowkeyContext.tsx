import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { AI_APP_IDS } from '../apps/catalogue'
import type { AppChoice, Completion, SavedState, Screen } from '../types'
import {
  INTERVENTION_COOLDOWN_MS,
  INTERVENTION_TAP_COUNT,
  INTERVENTION_TAP_WINDOW_MS,
} from '../interventions/constants'
import {
  buildSession,
  defaultState,
  endSession,
  loadState,
  saveState,
} from './storage'

type Live = {
  saved: SavedState
  completion: Completion | null
  screen: Screen
}

type Store = {
  now: number
  choices: SavedState['choices']
  durationMs: number
  history: SavedState['history']
  session: SavedState['session']
  completion: Completion | null
  screen: Screen
  cooldownUntil: number
  setChoice: (id: string, choice: AppChoice) => void
  setBlockAi: (blocked: boolean) => void
  setDuration: (ms: number) => void
  start: () => void
  end: (endedBy: 'timer' | 'emergency') => void
  reset: () => void
  openApp: (appId: string) => void
  onboardingDone: boolean
  goHome: () => void
  goOther: () => void
  finishOnboarding: () => void
  dismissCompletion: () => void
  showEmergency: () => void
}

const LowkeyContext = createContext<Store | null>(null)

let booted: Live | null = null

function boot(): Live {
  if (booted) return booted
  const loaded = loadState()
  if (loaded.session && loaded.session.endAt <= Date.now()) {
    const result = endSession(loaded, 'timer')
    saveState(result.state)
    booted = {
      saved: result.state,
      completion: result.completion,
      screen: result.completion ? { name: 'completion' } : { name: 'home' },
    }
  } else {
    booted = { saved: loaded, completion: null, screen: { name: 'home' } }
  }
  return booted
}

export function LowkeyProvider({ children }: { children: ReactNode }) {
  const [live, setLive] = useState<Live>(boot)
  const [now, setNow] = useState(() => Date.now())
  const tapsRef = useRef<number[]>([])
  const cooldownRef = useRef(0)
  const [cooldownUntil, setCooldownUntil] = useState(0)

  useEffect(() => {
    saveState(live.saved)
  }, [live.saved])

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(id)
  }, [])

  const end = useCallback((endedBy: 'timer' | 'emergency') => {
    setLive((prev) => {
      const result = endSession(prev.saved, endedBy, Date.now())
      if (!result.completion) {
        if (prev.saved.session === null) return prev
        return { ...prev, saved: result.state }
      }
      return {
        saved: result.state,
        completion: result.completion,
        screen: { name: 'completion' },
      }
    })
    tapsRef.current = []
    cooldownRef.current = 0
    setCooldownUntil(0)
  }, [])

  const session = live.saved.session
  const expired = session !== null && session.endAt <= now

  useEffect(() => {
    if (!expired) return
    end('timer')
  }, [expired, end])

  const setChoice = useCallback((id: string, choice: AppChoice) => {
    setLive((prev) => ({
      ...prev,
      saved: {
        ...prev.saved,
        choices: { ...prev.saved.choices, [id]: choice },
      },
    }))
  }, [])

  const setBlockAi = useCallback((blocked: boolean) => {
    setLive((prev) => {
      const choices = { ...prev.saved.choices }
      for (const id of AI_APP_IDS) choices[id] = blocked ? 'blocked' : 'allowed'
      return { ...prev, saved: { ...prev.saved, choices } }
    })
  }, [])

  const setDuration = useCallback((ms: number) => {
    setLive((prev) => ({
      ...prev,
      saved: { ...prev.saved, durationMs: ms },
    }))
  }, [])

  const start = useCallback(() => {
    setLive((prev) => {
      if (prev.saved.session) return prev
      return {
        saved: { ...prev.saved, session: buildSession(prev.saved) },
        completion: null,
        screen: { name: 'home' },
      }
    })
    tapsRef.current = []
    cooldownRef.current = 0
    setCooldownUntil(0)
  }, [])

  const reset = useCallback(() => {
    const fresh = defaultState()
    saveState(fresh)
    tapsRef.current = []
    cooldownRef.current = 0
    setCooldownUntil(0)
    setLive({ saved: fresh, completion: null, screen: { name: 'home' } })
  }, [])

  const openApp = useCallback((appId: string) => {
    const active = live.saved.session
    if (!active || !active.blocked.includes(appId)) {
      setLive((prev) => ({ ...prev, screen: { name: 'app', appId } }))
      return
    }
    const at = Date.now()
    if (at >= cooldownRef.current) {
      const recent = tapsRef.current.filter((stamp) => at - stamp < INTERVENTION_TAP_WINDOW_MS)
      recent.push(at)
      if (recent.length >= INTERVENTION_TAP_COUNT) {
        tapsRef.current = []
        cooldownRef.current = at + INTERVENTION_COOLDOWN_MS
        setCooldownUntil(cooldownRef.current)
        setLive((prev) => ({ ...prev, screen: { name: 'intervention' } }))
        return
      }
      tapsRef.current = recent
    }
    setLive((prev) => ({ ...prev, screen: { name: 'notNow', appId } }))
  }, [live.saved.session])

  const goHome = useCallback(() => {
    setLive((prev) => ({ ...prev, screen: { name: 'home' } }))
  }, [])

  const goOther = useCallback(() => {
    setLive((prev) => ({ ...prev, screen: { name: 'other' } }))
  }, [])

  const finishOnboarding = useCallback(() => {
    setLive((prev) => {
      if (prev.saved.onboardingDone) return { ...prev, screen: { name: 'home' } }
      return {
        ...prev,
        saved: { ...prev.saved, onboardingDone: true },
        screen: { name: 'home' },
      }
    })
  }, [])

  const dismissCompletion = useCallback(() => {
    setLive((prev) => ({ ...prev, completion: null, screen: { name: 'home' } }))
  }, [])

  const showEmergency = useCallback(() => {
    setLive((prev) => {
      if (!prev.saved.session) return prev
      return { ...prev, screen: { name: 'emergency' } }
    })
  }, [])

  const value = useMemo<Store>(
    () => ({
      now,
      choices: live.saved.choices,
      durationMs: live.saved.durationMs,
      history: live.saved.history,
      session: live.saved.session,
      completion: live.completion,
      screen: live.screen,
      onboardingDone: live.saved.onboardingDone,
      cooldownUntil,
      setChoice,
      setBlockAi,
      setDuration,
      start,
      end,
      reset,
      openApp,
      goHome,
      goOther,
      finishOnboarding,
      dismissCompletion,
      showEmergency,
    }),
    [
      now,
      live,
      cooldownUntil,
      setChoice,
      setBlockAi,
      setDuration,
      start,
      end,
      reset,
      openApp,
      goHome,
      goOther,
      finishOnboarding,
      dismissCompletion,
      showEmergency,
    ],
  )

  return <LowkeyContext.Provider value={value}>{children}</LowkeyContext.Provider>
}

export function useLowkey() {
  const store = useContext(LowkeyContext)
  if (!store) throw new Error('useLowkey must be used inside LowkeyProvider')
  return store
}
