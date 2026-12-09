import { useSandbox } from '../store/sandbox'
import { AppBody, AppHeader, phoneTone } from './ScreenShell'

export function CameraApp({ lowkey, onBack }: { lowkey: boolean; onBack: () => void }) {
  const { photos, addPhoto } = useSandbox()
  const tone = phoneTone(lowkey)
  const latest = photos[photos.length - 1]

  return (
    <AppBody lowkey={lowkey}>
      <AppHeader title="Camera" lowkey={lowkey} onBack={onBack} />
      <div className="scroll-quiet min-h-0 flex-1 overflow-y-auto px-4 pt-3 pb-4">
        <p className={`text-[12px] ${tone.muted}`}>Simulated camera. Photos stay in this tab.</p>
        <div className="mt-3 h-44" style={{ background: latest?.tint ?? '#5C6B58' }} />
        <button type="button" onClick={addPhoto} className={`mt-4 px-4 py-2 text-sm ${tone.solid}`}>
          Shutter
        </button>
        {photos.length > 0 && (
          <ul className="mt-4 flex gap-2">
            {photos.map((photo, index) => (
              <li key={photo.id} className="h-12 w-12" style={{ background: photo.tint }} aria-label={`Photo ${index + 1}`} />
            ))}
          </ul>
        )}
      </div>
    </AppBody>
  )
}
