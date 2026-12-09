import { useState } from 'react'
import { appById } from './catalogue'
import { ASSISTANTS } from './examples'
import { AppBody, AppHeader, phoneTone } from './ScreenShell'

export function AssistantApp({
  appId,
  lowkey,
  onBack,
}: {
  appId: string
  lowkey: boolean
  onBack: () => void
}) {
  const tone = phoneTone(lowkey)
  const name = appById(appId)?.name ?? 'Assistant'
  const chats = ASSISTANTS[appId]?.chats ?? []
  const [open, setOpen] = useState<number | null>(null)
  const chat = open == null ? null : chats[open]

  return (
    <AppBody lowkey={lowkey}>
      <AppHeader
        title={name}
        lowkey={lowkey}
        onBack={chat ? () => setOpen(null) : onBack}
      />
      <div className="scroll-quiet min-h-0 flex-1 overflow-y-auto px-4 pt-3 pb-4">
        <p className={`text-[12px] ${tone.muted}`}>Example chats. No model is running.</p>
        {chat ? (
          <ul className="mt-4 space-y-3">
            {chat.lines.map((line) => (
              <li key={line.id} className={line.from === 'you' ? 'text-right' : 'text-left'}>
                <span className={`inline-block max-w-[90%] border px-2 py-1 text-sm ${tone.line}`}>
                  {line.text}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="mt-3">
            {chats.map((item, index) => (
              <li key={item.title} className={`border-b ${tone.line}`}>
                <button type="button" onClick={() => setOpen(index)} className="w-full py-3 text-left text-sm">
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AppBody>
  )
}
