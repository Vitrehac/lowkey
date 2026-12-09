export type ChatLine = { id: string; from: 'them' | 'you'; text: string }

export type Place = { id: string; name: string; detail: string }

export const PLACES: Place[] = [
  { id: 'home', name: 'Home', detail: '14 Linden St' },
  { id: 'library', name: 'Library', detail: '2 Market' },
  { id: 'park', name: 'River path', detail: 'Park gate' },
  { id: 'cafe', name: 'North door cafe', detail: '8 Station Rd' },
]

export const TRACKS = [
  { id: 'bus', title: 'Morning bus', artist: 'The Local', durationMs: 75_000 },
  { id: 'kitchen', title: 'Kitchen radio', artist: 'Half Quiet', durationMs: 90_000 },
]

export const ASSISTANTS: Record<
  string,
  { chats: { title: string; lines: ChatLine[] }[] }
> = {
  chatgpt: {
    chats: [
      {
        title: 'Train times',
        lines: [
          { id: 'c1', from: 'you', text: 'When is the last direct train?' },
          { id: 'c2', from: 'them', text: 'The 18:12 is the last direct one.' },
        ],
      },
      {
        title: 'A short note',
        lines: [
          { id: 'c3', from: 'you', text: 'Make this kinder: I cannot come.' },
          { id: 'c4', from: 'them', text: 'I cannot come tonight. I will write tomorrow.' },
        ],
      },
    ],
  },
  claude: {
    chats: [
      {
        title: 'Opening line',
        lines: [
          { id: 'k1', from: 'you', text: 'Give me one plain sentence about the rain.' },
          { id: 'k2', from: 'them', text: 'The rain kept the bus windows fogged the whole way.' },
        ],
      },
    ],
  },
  gemini: {
    chats: [
      {
        title: 'Caption',
        lines: [
          { id: 'g1', from: 'you', text: 'Caption a photo of a dog on a tram.' },
          { id: 'g2', from: 'them', text: 'Seat by the window, ears up, next stop is home.' },
        ],
      },
    ],
  },
  perplexity: {
    chats: [
      {
        title: 'Library hours',
        lines: [
          { id: 'p1', from: 'you', text: 'Is the library open Sunday?' },
          { id: 'p2', from: 'them', text: 'Example answer: Sundays 12 to 4. Nothing was searched.' },
        ],
      },
    ],
  },
  copilot: {
    chats: [
      {
        title: 'A tiny function',
        lines: [
          { id: 'o1', from: 'you', text: 'How do I clamp a number between 0 and 1?' },
          { id: 'o2', from: 'them', text: 'Use Math.min(1, Math.max(0, value)).' },
        ],
      },
    ],
  },
}

export const SOCIAL: Record<string, { note: string; posts: { user: string; text: string }[] }> = {
  instagram: {
    note: 'Example feed. Nothing is loaded from Instagram.',
    posts: [
      { user: 'mara', text: 'Lunch was the good bread.' },
      { user: 'jo', text: 'River path, late light.' },
      { user: 'sam', text: 'Desk, again.' },
    ],
  },
  tiktok: {
    note: 'Example frames. No video is streaming.',
    posts: [
      { user: 'nightbus', text: 'A still of a bus window.' },
      { user: 'halfquiet', text: 'A still of a kitchen tap.' },
    ],
  },
  youtube: {
    note: 'Example list. Nothing is streaming.',
    posts: [
      { user: 'City rail', text: 'Night bus, 4 min' },
      { user: 'Desk notes', text: 'A calmer inbox, 12 min' },
      { user: 'River path', text: 'Walking home, 8 min' },
    ],
  },
}
