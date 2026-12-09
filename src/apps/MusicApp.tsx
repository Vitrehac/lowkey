import { useEffect, useRef } from 'react'
import { useLowkey } from '../store/useLowkey'
import { useSandbox } from '../store/sandbox'
import { TRACKS } from './examples'
import { AppBody, AppHeader, phoneTone } from './ScreenShell'

export function MusicApp({ lowkey, onBack }: { lowkey: boolean; onBack: () => void }) {
  const { now } = useLowkey()
  const { music, playTrack, togglePlay, park, setTone } = useSandbox()
  const tone = phoneTone(lowkey)
  const track = TRACKS.find((item) => item.id === music.trackId) ?? TRACKS[0]
  const position =
    music.playing && music.startedAt != null
      ? music.offsetMs + (now - music.startedAt)
      : music.offsetMs
  const clamped = track ? Math.min(track.durationMs, Math.max(0, position)) : 0
  const ratio = track ? clamped / track.durationMs : 0
  const audioRef = useRef<AudioContext | null>(null)

  useEffect(() => {
    if (!track) return
    if (music.playing && position >= track.durationMs) park(track.durationMs)
  }, [music.playing, park, position, track])

  useEffect(() => {
    const want = music.playing && music.tone
    if (!want) {
      stopTone(audioRef)
      return
    }
    startTone(audioRef)
    return () => stopTone(audioRef)
  }, [music.playing, music.tone, music.trackId])

  if (!track) return null

  return (
    <AppBody lowkey={lowkey}>
      <AppHeader title="Music" lowkey={lowkey} onBack={onBack} />
      <div className="px-4 pt-4">
        <p className="font-serif text-2xl">{track.title}</p>
        <p className={`mt-1 text-sm ${tone.muted}`}>{track.artist}</p>
        <div className={`mt-4 h-1 ${lowkey ? 'bg-ph-faint' : 'bg-sage-deep'}`}>
          <div className={`h-full ${lowkey ? 'bg-ph' : 'bg-paper'}`} style={{ width: `${ratio * 100}%` }} />
        </div>
        <p className={`mt-2 text-sm ${tone.muted}`}>
          {formatTrack(clamped)} / {formatTrack(track.durationMs)}
        </p>
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={() => togglePlay(track.durationMs)} className={`px-4 py-2 text-sm ${tone.solid}`}>
            {music.playing ? 'Pause' : 'Play'}
          </button>
        </div>
        <label className={`mt-4 flex items-center gap-2 text-sm ${tone.muted}`}>
          <input
            type="checkbox"
            checked={music.tone}
            onChange={(event) => setTone(event.target.checked)}
          />
          Quiet tone
        </label>
        <ul className="mt-5">
          {TRACKS.map((item) => (
            <li key={item.id} className={`border-b ${tone.line}`}>
              <button type="button" onClick={() => playTrack(item.id)} className="w-full py-2 text-left text-sm">
                {item.title}
                <span className={`block ${tone.muted}`}>{item.artist}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </AppBody>
  )
}

function formatTrack(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000))
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

function startTone(slot: { current: AudioContext | null }) {
  if (slot.current) return
  let ctx: AudioContext
  try {
    ctx = new AudioContext()
  } catch {
    return
  }
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.value = 196
  gain.gain.value = 0.012
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start()
  slot.current = ctx
  void ctx.resume()
}

function stopTone(slot: { current: AudioContext | null }) {
  const ctx = slot.current
  if (!ctx) return
  slot.current = null
  void ctx.close()
}
