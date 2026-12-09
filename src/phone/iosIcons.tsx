import { useId, type ReactNode } from 'react'

/** Filled iOS-style app tiles — not Lucide outlines. */

type IconProps = { size?: number }

function Frame({ size = 54, children }: { size?: number; children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 54 54"
      aria-hidden="true"
      style={{ display: 'block', borderRadius: '22%', overflow: 'hidden' }}
    >
      {children}
    </svg>
  )
}

function PhoneIcon({ size }: IconProps) {
  const id = useId()
  return (
    <Frame size={size}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#64d26a" />
          <stop offset="100%" stopColor="#2fb14a" />
        </linearGradient>
      </defs>
      <rect width="54" height="54" fill={`url(#${id})`} />
      <path
        fill="#fff"
        d="M18.2 12.4c1.1-1.1 2.9-1.1 4 0l3.2 3.2c.9.9.9 2.4 0 3.3l-1.6 1.6c-.3.3-.3.8 0 1.1l5.6 5.6c.3.3.8.3 1.1 0l1.6-1.6c.9-.9 2.4-.9 3.3 0l3.2 3.2c1.1 1.1 1.1 2.9 0 4l-1.5 1.5c-1.1 1.1-2.7 1.5-4.2 1.1-3.7-1.1-8.1-3.9-12-7.8-3.9-3.9-6.7-8.3-7.8-12-.4-1.5 0-3.1 1.1-4.2l1.5-1.5z"
      />
    </Frame>
  )
}

function MessagesIcon({ size }: IconProps) {
  const id = useId()
  return (
    <Frame size={size}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5ef06a" />
          <stop offset="100%" stopColor="#34c759" />
        </linearGradient>
      </defs>
      <rect width="54" height="54" fill={`url(#${id})`} />
      <path
        fill="#fff"
        d="M27 11c-8.3 0-15 5.4-15 12.1 0 3.9 2.2 7.4 5.7 9.7l-1.4 6.1 6.5-3.4c1.3.3 2.7.5 4.2.5 8.3 0 15-5.4 15-12.1S35.3 11 27 11z"
      />
    </Frame>
  )
}

function ContactsIcon({ size }: IconProps) {
  const id = useId()
  return (
    <Frame size={size}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8e8e93" />
          <stop offset="100%" stopColor="#636366" />
        </linearGradient>
      </defs>
      <rect width="54" height="54" fill={`url(#${id})`} />
      <circle cx="27" cy="20" r="8" fill="#fff" />
      <path fill="#fff" d="M10 46c0-9.4 7.6-14 17-14s17 4.6 17 14v2H10v-2z" />
    </Frame>
  )
}

function MapsIcon({ size }: IconProps) {
  return (
    <Frame size={size}>
      <rect width="54" height="54" fill="#f2f2f7" />
      <path fill="#34c759" d="M0 34 L28 20 L54 30 L54 54 L0 54 Z" opacity="0.85" />
      <path fill="#64d2ff" d="M0 0 L0 38 L22 24 L54 34 L54 0 Z" opacity="0.55" />
      <path fill="#ffd60a" d="M18 40 L40 28 L54 34 L54 54 L18 54 Z" opacity="0.7" />
      <path
        fill="#007aff"
        stroke="#fff"
        strokeWidth="1.5"
        d="M27 12c-4.4 0-8 3.4-8 7.6 0 5.6 8 14.4 8 14.4s8-8.8 8-14.4c0-4.2-3.6-7.6-8-7.6zm0 10.4a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6z"
      />
      <rect x="34" y="14" width="14" height="12" rx="2" fill="#fff" stroke="#1c1c1e" strokeWidth="0.8" />
      <text
        x="41"
        y="23"
        textAnchor="middle"
        fontSize="8"
        fontWeight="700"
        fill="#1c1c1e"
        fontFamily="system-ui,sans-serif"
      >
        101
      </text>
    </Frame>
  )
}

function CameraIcon({ size }: IconProps) {
  const g = useId()
  const lens = useId()
  return (
    <Frame size={size}>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d1d1d6" />
          <stop offset="100%" stopColor="#8e8e93" />
        </linearGradient>
        <linearGradient id={lens} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4a4a4e" />
          <stop offset="100%" stopColor="#1c1c1e" />
        </linearGradient>
      </defs>
      <rect width="54" height="54" fill={`url(#${g})`} />
      <rect x="9" y="16" width="36" height="26" rx="5" fill="#3a3a3c" />
      <rect x="20" y="12" width="10" height="5" rx="1.5" fill="#3a3a3c" />
      <circle cx="27" cy="29" r="9" fill={`url(#${lens})`} />
      <circle cx="27" cy="29" r="5.5" fill="#5ac8fa" opacity="0.35" />
      <circle cx="27" cy="29" r="3.2" fill="#1c1c1e" />
      <circle cx="39" cy="21" r="2" fill="#ffd60a" />
    </Frame>
  )
}

function MusicIcon({ size }: IconProps) {
  const id = useId()
  return (
    <Frame size={size}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff375f" />
          <stop offset="45%" stopColor="#ff2d55" />
          <stop offset="100%" stopColor="#bf5af2" />
        </linearGradient>
      </defs>
      <rect width="54" height="54" fill={`url(#${id})`} />
      <path
        fill="#fff"
        d="M34 12v18.2a7 7 0 1 1-3.2-5.8V18.5l-12 2.4v13.8a7 7 0 1 1-3.2-5.8V16.2c0-1.3.9-2.4 2.1-2.7l14-2.8c1.5-.3 2.9.8 2.9 2.3z"
      />
    </Frame>
  )
}

function CalendarIcon({ size }: IconProps) {
  const day = new Date().getDate()
  const weekday = new Date().toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()
  return (
    <Frame size={size}>
      <rect width="54" height="54" fill="#fff" />
      <rect width="54" height="14" fill="#ff3b30" />
      <text
        x="27"
        y="10.5"
        textAnchor="middle"
        fontSize="8"
        fontWeight="700"
        fill="#fff"
        fontFamily="system-ui,-apple-system,sans-serif"
        letterSpacing="0.5"
      >
        {weekday}
      </text>
      <text
        x="27"
        y="40"
        textAnchor="middle"
        fontSize="26"
        fontWeight="600"
        fill="#1c1c1e"
        fontFamily="system-ui,-apple-system,sans-serif"
      >
        {day}
      </text>
    </Frame>
  )
}

function NotesIcon({ size }: IconProps) {
  const id = useId()
  return (
    <Frame size={size}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd60a" />
          <stop offset="100%" stopColor="#ffcc00" />
        </linearGradient>
      </defs>
      <rect width="54" height="54" fill={`url(#${id})`} />
      <rect x="8" y="8" width="38" height="38" rx="3" fill="#fffef5" />
      <rect x="8" y="8" width="38" height="8" fill="#f5f0dc" />
      <rect x="14" y="22" width="26" height="1.6" rx="0.8" fill="#d4c9a8" />
      <rect x="14" y="28" width="26" height="1.6" rx="0.8" fill="#d4c9a8" />
      <rect x="14" y="34" width="26" height="1.6" rx="0.8" fill="#d4c9a8" />
      <rect x="14" y="40" width="26" height="1.6" rx="0.8" fill="#d4c9a8" />
    </Frame>
  )
}

function InstagramIcon({ size }: IconProps) {
  const id = useId()
  return (
    <Frame size={size}>
      <defs>
        <radialGradient id={id} cx="30%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#feda75" />
          <stop offset="35%" stopColor="#fa7e1e" />
          <stop offset="55%" stopColor="#d62976" />
          <stop offset="75%" stopColor="#962fbf" />
          <stop offset="100%" stopColor="#4f5bd5" />
        </radialGradient>
      </defs>
      <rect width="54" height="54" fill={`url(#${id})`} />
      <rect x="13" y="13" width="28" height="28" rx="8" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="27" cy="27" r="7" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="36.5" cy="17.5" r="2.2" fill="#fff" />
    </Frame>
  )
}

function TikTokIcon({ size }: IconProps) {
  const note =
    'M30 12c1.2 3.4 3.6 5.8 7.2 6.8v5.2c-2.4-.2-4.6-1-6.4-2.2v10.6c0 5.4-4.4 9.8-9.8 9.8S11 37.8 11 32.4s4.4-9.8 9.8-9.8c.6 0 1.2.1 1.8.2v5.4c-.5-.2-1.1-.3-1.8-.3-2.6 0-4.6 2.1-4.6 4.6s2.1 4.6 4.6 4.6 4.6-2.1 4.6-4.6V12h4.6z'
  return (
    <Frame size={size}>
      <rect width="54" height="54" fill="#010101" />
      <path fill="#25f4ee" transform="translate(-1.4,1.2)" d={note} />
      <path fill="#fe2c55" transform="translate(1.4,-1.2)" d={note} />
      <path fill="#fff" d={note} />
    </Frame>
  )
}

function YouTubeIcon({ size }: IconProps) {
  return (
    <Frame size={size}>
      <rect width="54" height="54" fill="#fff" />
      <rect x="8" y="16" width="38" height="24" rx="6" fill="#ff0033" />
      <path fill="#fff" d="M24 22.5v13l12-6.5-12-6.5z" />
    </Frame>
  )
}

function ChatGptIcon({ size }: IconProps) {
  return (
    <Frame size={size}>
      <rect width="54" height="54" fill="#10a37f" />
      <g fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M27 10.5c3.2 0 6 1.7 7.5 4.3 2.8.4 5 2.7 5 5.6 0 1.4-.5 2.7-1.4 3.7.6 1.2.9 2.5.9 3.9 0 3.8-2.6 7-6.1 7.8-1.5 2.6-4.3 4.3-7.5 4.3-3.2 0-6-1.7-7.5-4.3-3.5-.8-6.1-4-6.1-7.8 0-1.4.3-2.7.9-3.9-.9-1-1.4-2.3-1.4-3.7 0-2.9 2.2-5.2 5-5.6C21 12.2 23.8 10.5 27 10.5z" />
        <path d="M22 24.5c1.2-2 3.4-3.2 5.8-3 2.2.2 4.1 1.4 5.1 3.2M19.8 30.2c.4 2.3 2 4.2 4.2 5.1M34.2 30.2c-.4 2.3-2 4.2-4.2 5.1" />
      </g>
      <circle cx="27" cy="27" r="3.2" fill="#fff" />
    </Frame>
  )
}

function ClaudeIcon({ size }: IconProps) {
  const id = useId()
  return (
    <Frame size={size}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d4a27f" />
          <stop offset="100%" stopColor="#c4704b" />
        </linearGradient>
      </defs>
      <rect width="54" height="54" fill={`url(#${id})`} />
      <g fill="#fff">
        <rect x="25.2" y="11" width="3.6" height="32" rx="1.8" />
        <rect x="25.2" y="11" width="3.6" height="32" rx="1.8" transform="rotate(60 27 27)" />
        <rect x="25.2" y="11" width="3.6" height="32" rx="1.8" transform="rotate(120 27 27)" />
      </g>
    </Frame>
  )
}

function GeminiIcon({ size }: IconProps) {
  const id = useId()
  return (
    <Frame size={size}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4c8bf5" />
          <stop offset="50%" stopColor="#9b72f0" />
          <stop offset="100%" stopColor="#f472b6" />
        </linearGradient>
      </defs>
      <rect width="54" height="54" fill={`url(#${id})`} />
      <path
        fill="#fff"
        d="M27 8c1.5 8.5 8.5 15.5 17 17-8.5 1.5-15.5 8.5-17 17-1.5-8.5-8.5-15.5-17-17 8.5-1.5 15.5-8.5 17-17z"
      />
    </Frame>
  )
}

function PerplexityIcon({ size }: IconProps) {
  const id = useId()
  return (
    <Frame size={size}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#0e7490" />
        </linearGradient>
      </defs>
      <rect width="54" height="54" fill={`url(#${id})`} />
      <path fill="#fff" d="M18 12h6.5v11.5L34 12h7.2L28.8 27.5 42 42h-7.5L24.5 30.2V42H18V12z" />
    </Frame>
  )
}

function CopilotIcon({ size }: IconProps) {
  const id = useId()
  return (
    <Frame size={size}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#111111" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <rect width="54" height="54" fill={`url(#${id})`} />
      <ellipse cx="20" cy="27" rx="10" ry="13" fill="#7dd3fc" opacity="0.95" />
      <ellipse cx="34" cy="27" rx="10" ry="13" fill="#60a5fa" opacity="0.95" />
      <ellipse cx="27" cy="27" rx="6" ry="9" fill="#fff" opacity="0.9" />
    </Frame>
  )
}

function FeedIcon({ size }: IconProps) {
  const id = useId()
  return (
    <Frame size={size}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff9f0a" />
          <stop offset="100%" stopColor="#ff6b00" />
        </linearGradient>
      </defs>
      <rect width="54" height="54" fill={`url(#${id})`} />
      <circle cx="17" cy="37" r="5" fill="#fff" />
      <path
        fill="none"
        stroke="#fff"
        strokeWidth="3.2"
        strokeLinecap="round"
        d="M14 22c8 0 14.5 6.5 14.5 14.5M14 13c13.3 0 24 10.7 24 24"
      />
    </Frame>
  )
}

const ICONS: Record<string, (props: IconProps) => ReactNode> = {
  phone: PhoneIcon,
  messages: MessagesIcon,
  contacts: ContactsIcon,
  maps: MapsIcon,
  camera: CameraIcon,
  music: MusicIcon,
  calendar: CalendarIcon,
  notes: NotesIcon,
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
  youtube: YouTubeIcon,
  chatgpt: ChatGptIcon,
  claude: ClaudeIcon,
  gemini: GeminiIcon,
  perplexity: PerplexityIcon,
  copilot: CopilotIcon,
  feed: FeedIcon,
}

export function IosAppIcon({ appId, size = 54 }: { appId: string; size?: number }) {
  const Icon = ICONS[appId] ?? PhoneIcon
  return <Icon size={size} />
}
