import { useRef, useState } from 'react'
import { EMERGENCY_HOLD_MS } from './hold'

export function EmergencyHold({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const startRef = useRef<number | null>(null)
  const frameRef = useRef(0)
  const doneRef = useRef(false)

  function begin() {
    doneRef.current = false
    setProgress(0)
    startRef.current = performance.now()
    window.cancelAnimationFrame(frameRef.current)
    frameRef.current = window.requestAnimationFrame(frame)
  }

  function stop() {
    window.cancelAnimationFrame(frameRef.current)
    startRef.current = null
    if (!doneRef.current) setProgress(0)
  }

  function frame(now: number) {
    if (startRef.current == null) return
    const next = Math.min(1, (now - startRef.current) / EMERGENCY_HOLD_MS)
    setProgress(next)
    if (next >= 1) {
      doneRef.current = true
      startRef.current = null
      onComplete()
      return
    }
    frameRef.current = window.requestAnimationFrame(frame)
  }

  const radius = 11
  const circumference = 2 * Math.PI * radius

  return (
    <button
      type="button"
      className="mt-5 flex w-full touch-none items-center gap-3 border border-ph-faint px-3 py-3 text-left text-sm text-ph"
      onPointerDown={(event) => {
        if (event.button !== 0) return
        begin()
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onKeyDown={(event) => {
        if (event.key !== ' ' && event.key !== 'Enter') return
        if (event.repeat) return
        event.preventDefault()
        begin()
      }}
      onKeyUp={(event) => {
        if (event.key !== ' ' && event.key !== 'Enter') return
        stop()
      }}
      onBlur={stop}
      onContextMenu={(event) => event.preventDefault()}
    >
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
        <circle cx="16" cy="16" r={radius} fill="none" stroke="currentColor" strokeWidth="2" className="text-ph-faint" />
        <circle
          cx="16"
          cy="16"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
          transform="rotate(-90 16 16)"
          className="text-ph"
        />
      </svg>
      <span>
        <span className="block">Emergency exit</span>
        <span className="block text-ph-dim">Press and hold</span>
      </span>
    </button>
  )
}
