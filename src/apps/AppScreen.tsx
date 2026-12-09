import { AssistantApp } from './AssistantApp'
import { CalendarApp } from './CalendarApp'
import { CameraApp } from './CameraApp'
import { ContactsApp } from './ContactsApp'
import { FeedApp } from './FeedApp'
import { MapsApp } from './MapsApp'
import { MessagesApp } from './MessagesApp'
import { MusicApp } from './MusicApp'
import { NotesApp } from './NotesApp'
import { PhoneApp } from './PhoneApp'
import { SocialApp } from './SocialApp'

export function AppScreen({
  appId,
  lowkey,
  onBack,
}: {
  appId: string
  lowkey: boolean
  onBack: () => void
}) {
  const props = { lowkey, onBack }
  switch (appId) {
    case 'messages':
      return <MessagesApp {...props} />
    case 'phone':
      return <PhoneApp {...props} />
    case 'contacts':
      return <ContactsApp {...props} />
    case 'maps':
      return <MapsApp {...props} />
    case 'camera':
      return <CameraApp {...props} />
    case 'music':
      return <MusicApp {...props} />
    case 'calendar':
      return <CalendarApp {...props} />
    case 'notes':
      return <NotesApp {...props} />
    case 'feed':
      return <FeedApp {...props} />
    case 'instagram':
    case 'tiktok':
    case 'youtube':
      return <SocialApp appId={appId} {...props} />
    case 'chatgpt':
    case 'claude':
    case 'gemini':
    case 'perplexity':
    case 'copilot':
      return <AssistantApp appId={appId} {...props} />
    default:
      return null
  }
}
