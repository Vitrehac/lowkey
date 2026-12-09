import {
  Bot,
  CalendarDays,
  Camera,
  CirclePlay,
  Clapperboard,
  Contact,
  Gem,
  Image,
  Map,
  MessageCircle,
  Music,
  NotebookPen,
  Orbit,
  Phone,
  Rss,
  Search,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

export const iconMap = {
  Phone,
  MessageCircle,
  Contact,
  Map,
  Camera,
  Music,
  CalendarDays,
  NotebookPen,
  Rss,
  Image,
  Clapperboard,
  CirclePlay,
  Bot,
  Sparkles,
  Gem,
  Search,
  Orbit,
} satisfies Record<string, LucideIcon>

export function AppGlyph({
  name,
  size = 22,
}: {
  name: string
  size?: number
}) {
  const Icon = name in iconMap ? iconMap[name as keyof typeof iconMap] : Phone
  return <Icon size={size} strokeWidth={1.5} aria-hidden="true" />
}
