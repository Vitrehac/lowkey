export type AppChoice = 'allowed' | 'hidden' | 'blocked'

export type Session = {
  id: string
  startAt: number
  endAt: number
  allowed: string[]
  hidden: string[]
  blocked: string[]
}

export type HistoryItem = {
  id: string
  date: string
  lengthMs: number
  endedBy: 'timer' | 'emergency'
}

export type SavedState = {
  version: number
  choices: Record<string, AppChoice>
  durationMs: number
  history: HistoryItem[]
  session: Session | null
  onboardingDone: boolean
}

export type Completion = {
  lengthMs: number
  endedBy: 'timer' | 'emergency'
}

export type Screen =
  | { name: 'home' }
  | { name: 'other' }
  | { name: 'app'; appId: string }
  | { name: 'notNow'; appId: string }
  | { name: 'intervention' }
  | { name: 'emergency' }
  | { name: 'completion' }

export type Category =
  | 'Essential'
  | 'Productivity'
  | 'Social'
  | 'Video'
  | 'AI assistants'
  | 'Other'

export type CatalogueApp = {
  id: string
  name: string
  icon: string
  category: Category
  defaultState: AppChoice
}
