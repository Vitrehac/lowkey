import { SOCIAL } from './examples'
import { AppBody, AppHeader, phoneTone } from './ScreenShell'

export function SocialApp({
  appId,
  lowkey,
  onBack,
}: {
  appId: string
  lowkey: boolean
  onBack: () => void
}) {
  const screen = SOCIAL[appId]
  const tone = phoneTone(lowkey)
  const title = appId === 'instagram' ? 'Instagram' : appId === 'tiktok' ? 'TikTok' : 'YouTube'

  return (
    <AppBody lowkey={lowkey}>
      <AppHeader title={title} lowkey={lowkey} onBack={onBack} />
      <div className="scroll-quiet min-h-0 flex-1 overflow-y-auto px-4 pt-3 pb-4">
        <p className={`text-[12px] ${tone.muted}`}>{screen?.note}</p>
        <ul className="mt-3">
          {screen?.posts.map((post) => (
            <li key={post.user + post.text} className={`border-b py-3 ${tone.line}`}>
              <p className="text-sm">{post.user}</p>
              <p className={`mt-1 text-sm ${tone.muted}`}>{post.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </AppBody>
  )
}
