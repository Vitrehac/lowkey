import { useState } from 'react'
import { useSandbox } from '../store/sandbox'
import { AppBody, AppHeader, phoneTone } from './ScreenShell'

export function NotesApp({ lowkey, onBack }: { lowkey: boolean; onBack: () => void }) {
  const { notes, addNote } = useSandbox()
  const tone = phoneTone(lowkey)
  const [text, setText] = useState('')

  return (
    <AppBody lowkey={lowkey}>
      <AppHeader title="Notes" lowkey={lowkey} onBack={onBack} />
      <div className="scroll-quiet min-h-0 flex-1 overflow-y-auto px-4 pt-3 pb-4">
        <ul>
          {notes.map((note) => (
            <li key={note.id} className={`border-b py-3 text-sm ${tone.line}`}>
              {note.text}
            </li>
          ))}
        </ul>
        <form
          className="mt-4"
          onSubmit={(event) => {
            event.preventDefault()
            addNote(text)
            setText('')
          }}
        >
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            aria-label="Note"
            rows={3}
            className={`w-full border px-2 py-1 text-sm ${tone.line}`}
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className={`mt-2 px-3 py-1 text-sm disabled:opacity-40 ${tone.solid}`}
          >
            Add note
          </button>
        </form>
      </div>
    </AppBody>
  )
}
