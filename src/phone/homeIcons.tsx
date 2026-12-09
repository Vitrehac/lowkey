/** Filled home-screen marks. The name under the tile is the app that opens. */

const tile = 'h-full w-full'

export function HomeIcon({ id }: { id: string }) {
  switch (id) {
    case 'phone':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <rect width="60" height="60" fill="#30D158" />
          <path
            fill="#fff"
            d="M40.2 33.6c-1.3-.6-2.8-.2-3.6.8l-1.1 1.4a14.8 14.8 0 0 1-7.3-7.3l1.4-1.1c1-.8 1.4-2.3.8-3.6l-2.3-4.6c-.7-1.3-2.2-1.9-3.5-1.5l-2.2.7c-1.3.4-2.2 1.7-2 3.1.7 6.4 3.4 12.2 7.6 16.4s10 6.9 16.4 7.6c1.4.2 2.7-.7 3.1-2l.7-2.2c.4-1.3-.2-2.8-1.5-3.5l-4.6-2.3z"
          />
        </svg>
      )
    case 'messages':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <rect width="60" height="60" fill="#30D158" />
          <path
            fill="#fff"
            d="M30 14c-9.4 0-17 6.6-17 14.8 0 4.7 2.5 8.9 6.4 11.7-.3 2.2-1.1 4.3-2.2 6.1 2.6-.5 5-.8 7.2-2.2 1.8.6 3.7.9 5.6.9 9.4 0 17-6.6 17-14.8S39.4 14 30 14z"
          />
        </svg>
      )
    case 'maps':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <rect width="60" height="60" fill="#F2F2F7" />
          <path fill="#34C759" d="M0 38h60v22H0z" />
          <path fill="#FFD60A" d="M0 28h60v10H0z" />
          <path fill="#0A84FF" d="M22 0h10v60H22z" />
          <path fill="#FF3B30" d="M30 16c-4.2 0-7.5 3.2-7.5 7.2 0 5.4 7.5 13.3 7.5 13.3s7.5-7.9 7.5-13.3C37.5 19.2 34.2 16 30 16zm0 9.6a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8z" />
        </svg>
      )
    case 'camera':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <rect width="60" height="60" fill="#C7C7CC" />
          <circle cx="30" cy="32" r="12" fill="#1C1C1E" />
          <circle cx="30" cy="32" r="7" fill="#3A3A3C" />
          <circle cx="27.5" cy="29.5" r="2.2" fill="#8E8E93" />
          <rect x="24" y="12" width="12" height="5" rx="2" fill="#8E8E93" />
        </svg>
      )
    case 'calendar':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <rect width="60" height="60" fill="#fff" />
          <rect width="60" height="16" fill="#FF3B30" />
          <text x="30" y="46" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="26" fontWeight="700" fill="#1C1C1E">
            9
          </text>
        </svg>
      )
    case 'music':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <defs>
            <linearGradient id="musicg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FC5C7D" />
              <stop offset="1" stopColor="#6A82FB" />
            </linearGradient>
          </defs>
          <rect width="60" height="60" fill="url(#musicg)" />
          <path fill="#fff" d="M38 14v20.2a6.2 6.2 0 1 1-3.2-5.4V19.2l-12 2.6v15.2a6.2 6.2 0 1 1-3.2-5.4V18.4L38 14z" />
        </svg>
      )
    case 'contacts':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <rect width="60" height="60" fill="#8E8E93" />
          <circle cx="30" cy="24" r="8" fill="#fff" />
          <path fill="#fff" d="M14 48c2.2-8 8.4-12 16-12s13.8 4 16 12v2H14v-2z" />
        </svg>
      )
    case 'notes':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <rect width="60" height="60" fill="#FFCC00" />
          <path stroke="#fff" strokeWidth="3" strokeLinecap="round" d="M16 22h28M16 32h28M16 42h18" />
        </svg>
      )
    case 'instagram':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <defs>
            <radialGradient id="igg" cx="30%" cy="110%" r="120%">
              <stop offset="0" stopColor="#f9ce34" />
              <stop offset="0.4" stopColor="#ee2a7b" />
              <stop offset="1" stopColor="#6228d7" />
            </radialGradient>
          </defs>
          <rect width="60" height="60" fill="url(#igg)" />
          <rect x="16" y="16" width="28" height="28" rx="8" fill="none" stroke="#fff" strokeWidth="3" />
          <circle cx="30" cy="30" r="7" fill="none" stroke="#fff" strokeWidth="3" />
          <circle cx="39" cy="21" r="2" fill="#fff" />
        </svg>
      )
    case 'tiktok':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <rect width="60" height="60" fill="#111" />
          <path fill="#25F4EE" d="M34 14c1.6 3.4 4.2 5.6 7.6 6.2v4.2c-2.6-.1-5-.9-7.2-2.2v11.6c0 6.2-4.6 10.6-10.4 10.6-2.4 0-4.6-.8-6.4-2.2 1.6 1.6 3.8 2.6 6.4 2.6 5.8 0 10.4-4.4 10.4-10.6V22.2c2.2 1.3 4.6 2.1 7.2 2.2v-4.2C37.8 19.6 35.2 17.4 34 14z" />
          <path fill="#FE2C55" d="M32.4 15.2c1.6 3.4 4.2 5.6 7.6 6.2v4.2c-2.6-.1-5-.9-7.2-2.2v11.6c0 6.2-4.6 10.6-10.4 10.6-3.4 0-6.4-1.6-8.3-4.1 1.8 2.4 4.6 4 7.9 4 5.8 0 10.4-4.4 10.4-10.5V23.4c2.2 1.3 4.6 2.1 7.2 2.2v-4.2c-3.4-.6-6-2.8-7.2-6.2z" />
          <path fill="#fff" d="M33.2 14.6c1.6 3.4 4.2 5.6 7.6 6.2v4.2c-2.6-.1-5-.9-7.2-2.2v11.6c0 6.2-4.6 10.6-10.4 10.6S13 40.6 13 34.4c0-5.4 4-9.8 9.2-10.5v4.4c-2.6.6-4.6 2.9-4.6 5.7 0 3.2 2.6 5.8 5.8 5.8s5.8-2.6 5.8-5.8V14.6h4z" />
        </svg>
      )
    case 'youtube':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <rect width="60" height="60" fill="#FF0033" />
          <path fill="#fff" d="M26 22l14 8-14 8V22z" />
        </svg>
      )
    case 'chatgpt':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <rect width="60" height="60" fill="#10A37F" />
          <path
            fill="#fff"
            d="M30 16.5c1.6 0 3 .5 4.2 1.3a6.2 6.2 0 0 1 5.6 1.1 6.1 6.1 0 0 1 2.2 5.4 6.2 6.2 0 0 1 1.4 6.6 6.1 6.1 0 0 1-3.4 4.6 6.2 6.2 0 0 1-2.2 5.4 6.1 6.1 0 0 1-5.6 1.1A6.2 6.2 0 0 1 30 43.5a6.2 6.2 0 0 1-4.2-1.3 6.1 6.1 0 0 1-5.6-1.1 6.2 6.2 0 0 1-2.2-5.4 6.2 6.2 0 0 1-1.4-6.6 6.1 6.1 0 0 1 3.4-4.6 6.2 6.2 0 0 1 2.2-5.4 6.1 6.1 0 0 1 5.6-1.1A6.2 6.2 0 0 1 30 16.5z"
          />
          <circle cx="30" cy="30" r="4.2" fill="#10A37F" />
        </svg>
      )
    case 'claude':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <rect width="60" height="60" fill="#CC785C" />
          <path fill="#fff" d="M30 14l2.2 8.2L40 20l-5.2 6.4L42 32l-8.6-.6L30 40l-3.4-8.6L18 32l7.2-5.6L20 20l7.8 2.2L30 14z" />
        </svg>
      )
    case 'gemini':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <rect width="60" height="60" fill="#fff" />
          <path fill="#4B7BFF" d="M30 12c1.2 8 4.8 14 12 18-7.2 4-10.8 10-12 18-1.2-8-4.8-14-12-18 7.2-4 10.8-10 12-18z" />
        </svg>
      )
    case 'perplexity':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <rect width="60" height="60" fill="#20808D" />
          <path fill="#fff" d="M30 14l12 8v16l-12 8-12-8V22l12-8zm0 7.2L22.5 26v8L30 38.8 37.5 34v-8L30 21.2z" />
        </svg>
      )
    case 'copilot':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <rect width="60" height="60" fill="#111" />
          <path fill="#fff" d="M22 38c0-8 5-14 12-16 2 6-1 10-4 13 4 0 8-2 10-6 1 8-4 17-14 17-2 0-4-.4-4-8z" />
        </svg>
      )
    case 'feed':
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <rect width="60" height="60" fill="#FF9F0A" />
          <circle cx="20" cy="40" r="3.2" fill="#fff" />
          <path fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" d="M20 28a12 12 0 0 1 12 12M20 20a20 20 0 0 1 20 20" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 60 60" className={tile} aria-hidden="true">
          <rect width="60" height="60" fill="#3A3A3C" />
        </svg>
      )
  }
}
