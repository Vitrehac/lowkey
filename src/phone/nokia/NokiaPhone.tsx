import { useEffect, useRef, useState, type ReactNode } from 'react'
import { appById } from '../../apps/catalogue'
import { AppScreen } from '../../apps/AppScreen'
import { InterventionNote } from '../../interventions/InterventionNote'
import { EmergencyConfirm } from '../../lockdown/EmergencyConfirm'
import { EmergencyHold } from '../../lockdown/EmergencyHold'
import { NotNow } from '../../lockdown/NotNow'
import { useSandbox } from '../../store/sandbox'
import { formatLowkeyLeft, formatNokiaClock, formatNokiaDate, remainingMs } from '../../store/time'
import { useLowkey } from '../../store/useLowkey'
import { DialContext } from './dial'
import { PixelIcon } from './icons'
import { PhoneFrame } from '../PhoneFrame'

type Nav =
  | { kind: 'home' }
  | { kind: 'menu'; index: number }
  | { kind: 'blocked'; index: number }

function wrap(index: number, length: number, delta: number) {
  if (length <= 0) return 0
  return (index + delta + length) % length
}

function useReducedMotion() {
  const [reduce, setReduce] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduce(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])
  return reduce
}

export function NokiaPhone() {
  const store = useLowkey()
  const sandbox = useSandbox()
  const session = store.session
  const reduce = useReducedMotion()
  const [nav, setNav] = useState<Nav>({ kind: 'home' })
  const [digits, setDigits] = useState('')
  // Boot on first paint: NokiaPhone only mounts when a session exists.
  const [booting, setBooting] = useState(() => !reduce)
  const origin = useRef<'home' | 'menu' | 'blocked'>('home')
  const menuIndex = useRef(0)
  const blockedIndex = useRef(0)
  const api = useRef({
    move: (_delta: number) => {},
    select: () => {},
    back: () => {},
    append: (_key: string) => {},
    backspace: () => {},
    phoneOpen: false,
  })

  useEffect(() => {
    if (!session?.id) return
    setNav({ kind: 'home' })
    setDigits('')
    if (reduce) {
      setBooting(false)
      return
    }
    // Restart the timer on Strict Mode remount so boot cannot stick forever.
    setBooting(true)
    const timer = window.setTimeout(() => setBooting(false), 1200)
    return () => window.clearTimeout(timer)
  }, [session?.id, reduce])

  const allowed = session?.allowed ?? []
  const blocked = session?.blocked ?? []
  const phoneOpen = store.screen.name === 'app' && store.screen.appId === 'phone' && sandbox.call === null

  api.current.phoneOpen = phoneOpen
  api.current.append = (key) => {
    if (!phoneOpen) return
    setDigits((prev) => (prev + key).slice(0, 16))
  }
  api.current.backspace = () => {
    if (!phoneOpen) return
    setDigits((prev) => prev.slice(0, -1))
  }
  api.current.move = (delta) => {
    if (!session || booting || store.screen.name !== 'home') return
    if (nav.kind === 'home') {
      if (allowed.length === 0) return
      setNav({ kind: 'menu', index: 0 })
      menuIndex.current = 0
      return
    }
    if (nav.kind === 'menu') {
      const index = wrap(nav.index, allowed.length, delta)
      menuIndex.current = index
      setNav({ kind: 'menu', index })
      return
    }
    const index = wrap(nav.index, blocked.length, delta)
    blockedIndex.current = index
    setNav({ kind: 'blocked', index })
  }
  api.current.select = () => {
    if (!session || booting) return
    if (store.screen.name === 'app' && store.screen.appId === 'phone') {
      if (!sandbox.call && digits.trim()) sandbox.startCall(digits)
      return
    }
    if (store.screen.name !== 'home') return
    if (nav.kind === 'home') {
      menuIndex.current = 0
      setNav({ kind: 'menu', index: 0 })
      return
    }
    if (nav.kind === 'menu') {
      const id = allowed[nav.index]
      if (!id) return
      origin.current = 'menu'
      menuIndex.current = nav.index
      store.openApp(id)
      return
    }
    const id = blocked[nav.index]
    if (!id) return
    origin.current = 'blocked'
    blockedIndex.current = nav.index
    store.openApp(id)
  }
  api.current.back = () => {
    if (!session || booting) return
    if (store.screen.name === 'emergency') {
      store.goHome()
      return
    }
    if (store.screen.name === 'intervention' || store.screen.name === 'notNow') {
      store.goHome()
      return
    }
    if (store.screen.name === 'app') {
      if (store.screen.appId === 'phone') sandbox.hangUp()
      store.goHome()
      if (origin.current === 'menu') setNav({ kind: 'menu', index: menuIndex.current })
      else if (origin.current === 'blocked') setNav({ kind: 'blocked', index: blockedIndex.current })
      else setNav({ kind: 'home' })
      setDigits('')
      return
    }
    if (nav.kind !== 'home') setNav({ kind: 'home' })
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target
      if (target instanceof HTMLElement) {
        if (target.closest('input, textarea, select, [contenteditable="true"]')) return
        if (target.closest('aside')) return
        if ((event.key === 'Enter' || event.key === ' ') && target.closest('button')) return
      }
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        event.preventDefault()
        api.current.move(-1)
        return
      }
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        event.preventDefault()
        api.current.move(1)
        return
      }
      if (event.key === 'Enter') {
        event.preventDefault()
        api.current.select()
        return
      }
      if (event.key === 'Escape') {
        event.preventDefault()
        api.current.back()
        return
      }
      if (event.key === 'Backspace') {
        if (!api.current.phoneOpen) return
        event.preventDefault()
        api.current.backspace()
        return
      }
      if (/^[0-9*#]$/.test(event.key)) {
        if (!api.current.phoneOpen) return
        event.preventDefault()
        api.current.append(event.key)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (!session) return null

  function openAllowed(id: string, from: 'home' | 'menu') {
    if (session?.hidden.includes(id)) return
    origin.current = from
    store.openApp(id)
  }

  function openMenu() {
    menuIndex.current = 0
    setNav({ kind: 'menu', index: 0 })
  }

  function openBlocked() {
    blockedIndex.current = 0
    setNav({ kind: 'blocked', index: 0 })
  }

  let screen: ReactNode
  if (store.screen.name === 'emergency') {
    screen = <EmergencyConfirm onKeep={store.goHome} onEnd={() => store.end('emergency')} />
  } else if (store.screen.name === 'intervention') {
    screen = <InterventionNote onDone={store.goHome} />
  } else if (store.screen.name === 'notNow') {
    screen = (
      <NotNow appId={store.screen.appId} endAt={session.endAt} now={store.now} onBack={store.goHome} />
    )
  } else if (store.screen.name === 'app') {
    screen = <AppScreen appId={store.screen.appId} lowkey onBack={() => api.current.back()} />
  } else if (nav.kind === 'menu') {
    screen = (
      <MenuPage
        ids={allowed}
        index={nav.index}
        onSelect={() => api.current.select()}
        onBack={() => api.current.back()}
      />
    )
  } else if (nav.kind === 'blocked') {
    screen = (
      <BlockedPage
        ids={blocked}
        index={nav.index}
        onSelect={() => api.current.select()}
        onBack={() => api.current.back()}
      />
    )
  } else {
    screen = (
      <Standby
        now={store.now}
        endAt={session.endAt}
        onNotNow={openBlocked}
        onMenu={openMenu}
        onNames={() => openAllowed('contacts', 'home')}
      />
    )
  }

  return (
    <DialContext.Provider value={{ digits, backspace: () => api.current.backspace() }}>
      <PhoneFrame
        lowkey
        keypad={
          <Keypad
            onUp={() => api.current.move(-1)}
            onDown={() => api.current.move(1)}
            onLeft={() => api.current.move(-1)}
            onRight={() => api.current.move(1)}
            onSelect={() => api.current.select()}
            onCall={() => {
              if (store.screen.name === 'app' && store.screen.appId === 'phone') {
                api.current.select()
                return
              }
              if (store.screen.name === 'home' && nav.kind === 'home') {
                setDigits('')
                openAllowed('phone', 'home')
              }
            }}
            onEnd={() => api.current.back()}
            onDigit={(key) => api.current.append(key)}
          />
        }
        emergency={<EmergencyHold onComplete={store.showEmergency} />}
      >
        <LcdShell>
          {screen}
          {booting && <Boot />}
        </LcdShell>
      </PhoneFrame>
    </DialContext.Provider>
  )
}

function LcdShell({ children }: { children: ReactNode }) {
  return (
    <div className="lcd relative h-full overflow-hidden">
      <div className="relative z-[1] flex h-full min-h-0 flex-col">{children}</div>
      <div className="lcd-grid pointer-events-none absolute inset-0 z-[2]" />
      <div className="lcd-glow pointer-events-none absolute inset-0 z-[3]" />
    </div>
  )
}

function Boot() {
  return (
    <div className="lcd-boot absolute inset-0 z-[4] overflow-hidden">
      <div className="lcd-scan absolute right-0 left-0 h-1 bg-lcd-ink" />
      <p className="lcd-boot-word absolute inset-0 grid place-items-center text-[24px] leading-[28px]">lowkey</p>
    </div>
  )
}

function SignalBars() {
  const heights = [6, 10, 14, 18]
  return (
    <span className="flex items-end gap-[2px]" aria-hidden="true">
      {heights.map((height, index) => (
        <span
          key={height}
          className={index < 3 ? 'bg-lcd-ink' : 'bg-lcd-mid'}
          style={{ width: 4, height }}
        />
      ))}
    </span>
  )
}

function BatteryBars() {
  const levels = [8, 11, 14, 17]
  return (
    <span className="relative flex items-end gap-[2px] border border-lcd-ink px-[2px] pt-1 pb-[2px]" aria-hidden="true">
      <span className="absolute -top-1 left-1/2 h-1 w-2 -translate-x-1/2 bg-lcd-ink" />
      {levels.map((height, index) => (
        <span
          key={height}
          className={index < 3 ? 'bg-lcd-ink' : 'bg-lcd-mid'}
          style={{ width: 4, height }}
        />
      ))}
    </span>
  )
}

function Standby({
  now,
  endAt,
  onNotNow,
  onMenu,
  onNames,
}: {
  now: number
  endAt: number
  onNotNow: () => void
  onMenu: () => void
  onNames: () => void
}) {
  return (
    <div className="flex h-full min-h-0 flex-col px-2 pt-2">
      <div className="flex items-start justify-between">
        <SignalBars />
        <BatteryBars />
      </div>
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <p className="text-[32px] leading-[40px]">{formatNokiaClock(now)}</p>
        <p className="mt-2 text-[16px] leading-[20px] text-lcd-mid">{formatNokiaDate(now)}</p>
        <p className="mt-3 text-[16px] leading-[20px] whitespace-nowrap">
          LOWKEY {formatLowkeyLeft(remainingMs(endAt, now))}
        </p>
      </div>
      <Softkeys
        left={{ label: 'Not now', onClick: onNotNow }}
        center={{ label: 'Menu', onClick: onMenu }}
        right={{ label: 'Names', onClick: onNames }}
      />
    </div>
  )
}

function MenuPage({
  ids,
  index,
  onSelect,
  onBack,
}: {
  ids: string[]
  index: number
  onSelect: () => void
  onBack: () => void
}) {
  const id = ids[index]
  const name = id ? (appById(id)?.name ?? id) : 'None'
  const counter = ids.length > 0 ? `${index + 1}/${ids.length}` : '0/0'
  return (
    <div className="flex h-full min-h-0 flex-col">
      <TitleBar title="Menu" counter={counter} />
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-3 text-center">
        {id ? <PixelIcon id={id} size={64} /> : null}
        <p className="text-[16px] leading-[20px]">{name}</p>
      </div>
      <Softkeys
        left={id ? { label: 'Select', onClick: onSelect } : undefined}
        right={{ label: 'Back', onClick: onBack }}
      />
    </div>
  )
}

function BlockedPage({
  ids,
  index,
  onSelect,
  onBack,
}: {
  ids: string[]
  index: number
  onSelect: () => void
  onBack: () => void
}) {
  const id = ids[index]
  const name = id ? (appById(id)?.name ?? id) : 'None'
  const counter = ids.length > 0 ? `${index + 1}/${ids.length}` : '0/0'
  return (
    <div className="flex h-full min-h-0 flex-col">
      <TitleBar title="Not now" counter={counter} />
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-3 text-center text-lcd-mid">
        <PixelIcon id="lock" size={48} />
        <p className="text-[16px] leading-[20px]">{name}</p>
      </div>
      <Softkeys
        left={id ? { label: 'Open', onClick: onSelect } : undefined}
        right={{ label: 'Back', onClick: onBack }}
      />
    </div>
  )
}

function TitleBar({ title, counter }: { title: string; counter: string }) {
  return (
    <div className="flex items-center justify-between bg-lcd-ink px-2 text-[16px] leading-[24px] text-lcd">
      <span>{title}</span>
      <span>{counter}</span>
    </div>
  )
}

function Softkeys({
  left,
  center,
  right,
}: {
  left?: { label: string; onClick: () => void }
  center?: { label: string; onClick: () => void }
  right?: { label: string; onClick: () => void }
}) {
  return (
    <div className="grid shrink-0 grid-cols-3 border-t border-lcd-ink">
      <Softkey item={left} align="text-left" />
      <Softkey item={center} align="text-center" />
      <Softkey item={right} align="text-right" />
    </div>
  )
}

function Softkey({
  item,
  align,
}: {
  item?: { label: string; onClick: () => void }
  align: string
}) {
  if (!item) return <span />
  return (
    <button type="button" onClick={item.onClick} className={`px-2 py-1 text-[16px] leading-[20px] ${align}`}>
      {item.label}
    </button>
  )
}

function Keypad({
  onUp,
  onDown,
  onLeft,
  onRight,
  onSelect,
  onCall,
  onEnd,
  onDigit,
}: {
  onUp: () => void
  onDown: () => void
  onLeft: () => void
  onRight: () => void
  onSelect: () => void
  onCall: () => void
  onEnd: () => void
  onDigit: (key: string) => void
}) {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']
  return (
    <div className="font-pixel mt-2 text-[#F2F0E9]">
      <div className="mx-auto grid w-[168px] grid-cols-3 gap-1">
        <span />
        <Key label="Up" onClick={onUp}>
          <Arrow dir="up" />
        </Key>
        <span />
        <Key label="Left" onClick={onLeft}>
          <Arrow dir="left" />
        </Key>
        <Key label="Select" onClick={onSelect}>
          OK
        </Key>
        <Key label="Right" onClick={onRight}>
          <Arrow dir="right" />
        </Key>
        <span />
        <Key label="Down" onClick={onDown}>
          <Arrow dir="down" />
        </Key>
        <span />
      </div>
      <div className="mt-1.5 grid grid-cols-2 gap-1.5">
        <Key label="Call" onClick={onCall} tone="call">
          Call
        </Key>
        <Key label="End" onClick={onEnd}>
          End
        </Key>
      </div>
      <div className="mt-1.5 grid grid-cols-3 gap-1">
        {keys.map((key) => (
          <Key key={key} label={key} onClick={() => onDigit(key)}>
            {key}
          </Key>
        ))}
      </div>
    </div>
  )
}

function Key({
  children,
  onClick,
  label,
  tone,
}: {
  children: ReactNode
  onClick: () => void
  label: string
  tone?: 'call'
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`flex h-8 items-center justify-center border border-ink bg-key text-[16px] leading-[20px] active:bg-ink ${tone === 'call' ? 'text-lcd' : 'text-paper'}`}
    >
      {children}
    </button>
  )
}

function Arrow({ dir }: { dir: 'up' | 'down' | 'left' | 'right' }) {
  const turn = { up: 0, right: 90, down: 180, left: 270 }[dir]
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      aria-hidden="true"
      shapeRendering="crispEdges"
      style={{ transform: `rotate(${turn}deg)` }}
    >
      <rect x="7" y="1" width="2" height="2" fill="currentColor" />
      <rect x="5" y="3" width="6" height="2" fill="currentColor" />
      <rect x="3" y="5" width="10" height="2" fill="currentColor" />
      <rect x="1" y="7" width="14" height="2" fill="currentColor" />
      <rect x="6" y="9" width="4" height="6" fill="currentColor" />
    </svg>
  )
}
