import { useState } from 'react'
import { useSandbox } from '../store/sandbox'
import { AppBody, AppHeader, phoneTone } from './ScreenShell'

export function MessagesApp({ lowkey, onBack }: { lowkey: boolean; onBack: () => void }) {
  const { threads, activeThreadId, setActiveThread, sendMessage } = useSandbox()
  const tone = phoneTone(lowkey)
  const thread = threads.find((item) => item.id === activeThreadId) ?? null
  const [draft, setDraft] = useState('')

  return (
    <AppBody lowkey={lowkey}>
      <AppHeader title="Messages" lowkey={lowkey} onBack={thread ? () => setActiveThread(null) : onBack} />
      {thread ? (
        <>
          <div className="scroll-quiet min-h-0 flex-1 overflow-y-auto px-4 pt-3">
            <p className={`text-sm ${tone.muted}`}>{thread.name}</p>
            <ul className="mt-3 space-y-3">
              {thread.lines.map((line) => (
                <li key={line.id} className={line.from === 'you' ? 'text-right' : 'text-left'}>
                  <span className={`inline-block max-w-[85%] border px-2 py-1 text-sm ${tone.line}`}>
                    {line.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <form
            className="px-4 pb-4"
            onSubmit={(event) => {
              event.preventDefault()
              sendMessage(thread.id, draft)
              setDraft('')
            }}
          >
            <p className={`mb-2 text-[12px] ${tone.muted}`}>Nothing was sent. This stays on the screen.</p>
            <div className="flex gap-2">
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                aria-label="Message"
                className={`min-w-0 flex-1 border-b py-1 text-sm ${tone.line}`}
              />
              <button type="submit" disabled={!draft.trim()} className={`px-3 py-1 text-sm disabled:opacity-40 ${tone.solid}`}>
                Send
              </button>
            </div>
          </form>
        </>
      ) : (
        <ul className="mt-3 px-3">
          {threads.map((item) => (
            <li key={item.id} className={`border-b ${tone.line}`}>
              <button type="button" onClick={() => setActiveThread(item.id)} className="w-full py-3 text-left">
                <span className="block text-sm">{item.name}</span>
                <span className={`block text-sm ${tone.muted}`}>
                  {item.lines[item.lines.length - 1]?.text}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </AppBody>
  )
}
