import { appById } from '../apps/catalogue'

export function AppScreen({
  appId,
  lowkey,
  onBack,
}: {
  appId: string
  lowkey: boolean
  onBack: () => void
}) {
  const app = appById(appId)
  return (
    <div className={`flex h-full flex-col ${lowkey ? 'text-ph' : 'text-paper'}`}>
      <button type="button" onClick={onBack} className="self-start px-4 py-3 text-sm">
        Back
      </button>
      <div className="px-4">
        <h2 className={`text-3xl ${lowkey ? 'font-pixel' : 'font-serif'}`}>{app?.name ?? 'App'}</h2>
        <p className={`mt-3 text-sm leading-relaxed ${lowkey ? 'text-ph-dim' : 'text-hairline'}`}>
          Simulated screen. Nothing here leaves this browser.
        </p>
      </div>
    </div>
  )
}
