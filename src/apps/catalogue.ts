import type { CatalogueApp } from '../types'

export const AI_APP_IDS = ['chatgpt', 'claude', 'gemini', 'perplexity', 'copilot'] as const

export const CATALOGUE: CatalogueApp[] = [
  { id: 'phone', name: 'Phone', icon: 'Phone', category: 'Essential', defaultState: 'allowed' },
  { id: 'messages', name: 'Messages', icon: 'MessageCircle', category: 'Essential', defaultState: 'allowed' },
  { id: 'contacts', name: 'Contacts', icon: 'Contact', category: 'Essential', defaultState: 'allowed' },
  { id: 'maps', name: 'Maps', icon: 'Map', category: 'Essential', defaultState: 'allowed' },
  { id: 'camera', name: 'Camera', icon: 'Camera', category: 'Essential', defaultState: 'allowed' },
  { id: 'music', name: 'Music', icon: 'Music', category: 'Essential', defaultState: 'allowed' },
  { id: 'calendar', name: 'Calendar', icon: 'CalendarDays', category: 'Essential', defaultState: 'allowed' },
  { id: 'notes', name: 'Notes', icon: 'NotebookPen', category: 'Productivity', defaultState: 'allowed' },
  { id: 'instagram', name: 'Instagram', icon: 'Image', category: 'Social', defaultState: 'blocked' },
  { id: 'tiktok', name: 'TikTok', icon: 'Clapperboard', category: 'Social', defaultState: 'blocked' },
  { id: 'youtube', name: 'YouTube', icon: 'CirclePlay', category: 'Video', defaultState: 'blocked' },
  { id: 'chatgpt', name: 'ChatGPT', icon: 'Bot', category: 'AI assistants', defaultState: 'blocked' },
  { id: 'claude', name: 'Claude', icon: 'Sparkles', category: 'AI assistants', defaultState: 'blocked' },
  { id: 'gemini', name: 'Gemini', icon: 'Gem', category: 'AI assistants', defaultState: 'blocked' },
  { id: 'perplexity', name: 'Perplexity', icon: 'Search', category: 'AI assistants', defaultState: 'blocked' },
  { id: 'copilot', name: 'Copilot', icon: 'Orbit', category: 'AI assistants', defaultState: 'blocked' },
  { id: 'feed', name: 'Feed', icon: 'Rss', category: 'Other', defaultState: 'allowed' },
]

export const CATEGORIES = [
  'Essential',
  'Productivity',
  'Social',
  'Video',
  'AI assistants',
  'Other',
] as const

export function appById(id: string) {
  return CATALOGUE.find((app) => app.id === id)
}
