import { CATALOGUE } from '../apps/catalogue'
import type { AppChoice, Completion, HistoryItem, SavedState, Session } from '../types'
import { DEFAULT_DURATION_MS, DURATION_PRESETS } from './time'

export const STORAGE_KEY = 'lowkey'
export const STORAGE_VERSION = 1

const CHOICES: readonly AppChoice[] = ['allowed', 'hidden', 'blocked']
const PRESET_MS = new Set<number>(DURATION_PRESETS.map((preset) => preset.ms))

export function defaultState(): SavedState {
  const choices: Record<string, AppChoice> = {}
  for (const app of CATALOGUE) choices[app.id] = app.defaultState
  return {
    version: STORAGE_VERSION,
    choices,
    durationMs: DEFAULT_DURATION_MS,
    history: [],
    session: null,
    onboardingDone: false,
  }
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

function isHistoryItem(value: unknown): value is HistoryItem {
  if (!value || typeof value !== 'object') return false
  const item = value as Record<string, unknown>
  return (
    typeof item.id === 'string' &&
    item.id.length > 0 &&
    typeof item.date === 'string' &&
    typeof item.lengthMs === 'number' &&
    Number.isFinite(item.lengthMs) &&
    item.lengthMs >= 0 &&
    (item.endedBy === 'timer' || item.endedBy === 'emergency')
  )
}

function isSession(value: unknown): value is Session {
  if (!value || typeof value !== 'object') return false
  const session = value as Record<string, unknown>
  return (
    typeof session.id === 'string' &&
    session.id.length > 0 &&
    typeof session.startAt === 'number' &&
    Number.isFinite(session.startAt) &&
    typeof session.endAt === 'number' &&
    Number.isFinite(session.endAt) &&
    isStringArray(session.allowed) &&
    isStringArray(session.hidden) &&
    isStringArray(session.blocked)
  )
}

export function isSavedState(value: unknown): value is SavedState {
  if (!value || typeof value !== 'object') return false
  const state = value as Record<string, unknown>
  if (state.version !== STORAGE_VERSION) return false
  if (!state.choices || typeof state.choices !== 'object' || Array.isArray(state.choices)) {
    return false
  }
  const choices = state.choices as Record<string, unknown>
  const ids = CATALOGUE.map((app) => app.id)
  if (Object.keys(choices).length !== ids.length) return false
  for (const id of ids) {
    if (!CHOICES.includes(choices[id] as AppChoice)) return false
  }
  if (typeof state.durationMs !== 'number' || !PRESET_MS.has(state.durationMs)) return false
  if (!Array.isArray(state.history) || !state.history.every(isHistoryItem)) return false
  if (state.session !== null && !isSession(state.session)) return false
  if (typeof state.onboardingDone !== 'boolean') return false
  return true
}

export function loadState(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState()
    const parsed: unknown = JSON.parse(raw)
    if (!isSavedState(parsed)) return defaultState()
    return parsed
  } catch {
    return defaultState()
  }
}

export function saveState(state: SavedState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function makeId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function buildSession(state: SavedState, now = Date.now()): Session {
  const allowed: string[] = []
  const hidden: string[] = []
  const blocked: string[] = []
  for (const app of CATALOGUE) {
    const choice = state.choices[app.id] ?? app.defaultState
    if (choice === 'hidden') hidden.push(app.id)
    else if (choice === 'blocked') blocked.push(app.id)
    else allowed.push(app.id)
  }
  return {
    id: makeId(),
    startAt: now,
    endAt: now + state.durationMs,
    allowed,
    hidden,
    blocked,
  }
}

export function endSession(
  state: SavedState,
  endedBy: 'timer' | 'emergency',
  now = Date.now(),
) {
  const session = state.session
  if (!session) return { state, completion: null as Completion | null }
  if (state.history.some((item) => item.id === session.id)) {
    return {
      state: { ...state, session: null },
      completion: null as Completion | null,
    }
  }
  const lengthMs =
    endedBy === 'timer'
      ? Math.max(0, session.endAt - session.startAt)
      : Math.max(0, now - session.startAt)
  const completion: Completion = { lengthMs, endedBy }
  const item: HistoryItem = {
    id: session.id,
    date: new Date(now).toISOString(),
    lengthMs,
    endedBy,
  }
  return {
    state: {
      ...state,
      session: null,
      history: [item, ...state.history],
    },
    completion,
  }
}
