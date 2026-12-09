import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { makeId } from './storage'
import { formatClock } from './time'

type Line = { id: string; from: 'them' | 'you'; text: string }
type Thread = { id: string; name: string; lines: Line[] }
type Photo = { id: string; tint: string }
type Note = { id: string; text: string }
type CalEvent = { id: string; time: string; title: string }
type Call = { number: string; startedAt: number } | null

export type MusicState = {
  trackId: string
  playing: boolean
  offsetMs: number
  startedAt: number | null
  tone: boolean
}

const PHOTO_TINTS = ['#5C6B58', '#B8613A', '#3E4A3C', '#7E9468', '#C5D6A3']

function seedThreads(): Thread[] {
  return [
    {
      id: 'mara',
      name: 'Mara Kovac',
      lines: [{ id: 'm1', from: 'them', text: 'You still on for lunch?' }],
    },
    {
      id: 'sam',
      name: 'Sam Adeyemi',
      lines: [{ id: 's1', from: 'them', text: 'I left the notes on your desk.' }],
    },
    {
      id: 'jo',
      name: 'Jo Park',
      lines: [{ id: 'j1', from: 'them', text: 'Parcel is by the door.' }],
    },
  ]
}

function seedNotes(): Note[] {
  return [
    { id: 'n1', text: 'Buy milk on the way home.' },
    { id: 'n2', text: 'Ask Sam about the Thursday slot.' },
  ]
}

function seedEvents(): CalEvent[] {
  return [
    { id: 'e1', time: '9:00', title: 'Standup' },
    { id: 'e2', time: '12:30', title: 'Lunch with Mara' },
    { id: 'e3', time: '16:00', title: 'Pick up the parcel' },
  ]
}

function freshMusic(): MusicState {
  return { trackId: 'bus', playing: false, offsetMs: 0, startedAt: null, tone: false }
}

type Sandbox = {
  threads: Thread[]
  activeThreadId: string | null
  setActiveThread: (id: string | null) => void
  sendMessage: (threadId: string, text: string) => void
  photos: Photo[]
  addPhoto: () => void
  notes: Note[]
  addNote: (text: string) => void
  events: CalEvent[]
  addEvent: (title: string) => void
  call: Call
  startCall: (number: string) => void
  hangUp: () => void
  music: MusicState
  playTrack: (trackId: string) => void
  togglePlay: (durationMs: number) => void
  park: (ms: number) => void
  setTone: (on: boolean) => void
  reset: () => void
}

const SandboxContext = createContext<Sandbox | null>(null)

export function SandboxProvider({ children }: { children: ReactNode }) {
  const [threads, setThreads] = useState(seedThreads)
  const [activeThreadId, setActiveThread] = useState<string | null>(null)
  const [photos, setPhotos] = useState<Photo[]>([])
  const [notes, setNotes] = useState(seedNotes)
  const [events, setEvents] = useState(seedEvents)
  const [call, setCall] = useState<Call>(null)
  const [music, setMusic] = useState<MusicState>(freshMusic)

  const sendMessage = useCallback((threadId: string, text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId
          ? { ...thread, lines: [...thread.lines, { id: makeId(), from: 'you', text: trimmed }] }
          : thread,
      ),
    )
  }, [])

  const addPhoto = useCallback(() => {
    setPhotos((prev) => [
      ...prev,
      { id: makeId(), tint: PHOTO_TINTS[prev.length % PHOTO_TINTS.length] ?? '#5C6B58' },
    ])
  }, [])

  const addNote = useCallback((text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setNotes((prev) => [...prev, { id: makeId(), text: trimmed }])
  }, [])

  const addEvent = useCallback((title: string) => {
    const trimmed = title.trim()
    if (!trimmed) return
    setEvents((prev) => [
      ...prev,
      { id: makeId(), time: formatClock(Date.now()), title: trimmed },
    ])
  }, [])

  const startCall = useCallback((number: string) => {
    const trimmed = number.trim()
    if (!trimmed) return
    setCall({ number: trimmed, startedAt: Date.now() })
  }, [])

  const hangUp = useCallback(() => setCall(null), [])

  const playTrack = useCallback((trackId: string) => {
    setMusic((prev) => ({
      ...prev,
      trackId,
      playing: true,
      offsetMs: 0,
      startedAt: Date.now(),
    }))
  }, [])

  const togglePlay = useCallback((durationMs: number) => {
    setMusic((prev) => {
      if (prev.playing && prev.startedAt != null) {
        return {
          ...prev,
          playing: false,
          offsetMs: Math.min(durationMs, prev.offsetMs + (Date.now() - prev.startedAt)),
          startedAt: null,
        }
      }
      const atEnd = prev.offsetMs >= durationMs - 400
      return {
        ...prev,
        playing: true,
        offsetMs: atEnd ? 0 : prev.offsetMs,
        startedAt: Date.now(),
      }
    })
  }, [])

  const park = useCallback((ms: number) => {
    setMusic((prev) => {
      if (!prev.playing && prev.offsetMs === ms) return prev
      return { ...prev, playing: false, offsetMs: ms, startedAt: null }
    })
  }, [])

  const setTone = useCallback((on: boolean) => {
    setMusic((prev) => ({ ...prev, tone: on }))
  }, [])

  const reset = useCallback(() => {
    setThreads(seedThreads())
    setActiveThread(null)
    setPhotos([])
    setNotes(seedNotes())
    setEvents(seedEvents())
    setCall(null)
    setMusic(freshMusic())
  }, [])

  const value = useMemo<Sandbox>(
    () => ({
      threads,
      activeThreadId,
      setActiveThread,
      sendMessage,
      photos,
      addPhoto,
      notes,
      addNote,
      events,
      addEvent,
      call,
      startCall,
      hangUp,
      music,
      playTrack,
      togglePlay,
      park,
      setTone,
      reset,
    }),
    [
      threads,
      activeThreadId,
      sendMessage,
      photos,
      addPhoto,
      notes,
      addNote,
      events,
      addEvent,
      call,
      startCall,
      hangUp,
      music,
      playTrack,
      togglePlay,
      park,
      setTone,
      reset,
    ],
  )

  return <SandboxContext.Provider value={value}>{children}</SandboxContext.Provider>
}

export function useSandbox() {
  const sandbox = useContext(SandboxContext)
  if (!sandbox) throw new Error('useSandbox must be used inside SandboxProvider')
  return sandbox
}
