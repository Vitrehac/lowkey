import { useState } from 'react'
import { useLowkey } from '../store/useLowkey'
import { useSandbox } from '../store/sandbox'
import { AppBody, AppHeader, phoneTone } from './ScreenShell'

const PEOPLE = [
  { id: 'mara', name: 'Mara Kovac', number: '555 014 228', note: 'Sister' },
  { id: 'sam', name: 'Sam Adeyemi', number: '555 018 441', note: 'Work' },
  { id: 'jo', name: 'Jo Park', number: '555 010 903', note: 'Neighbor' },
]

export function ContactsApp({ lowkey, onBack }: { lowkey: boolean; onBack: () => void }) {
  const { openApp } = useLowkey()
  const { setActiveThread, startCall } = useSandbox()
  const tone = phoneTone(lowkey)
  const [personId, setPersonId] = useState<string | null>(null)
  const person = PEOPLE.find((item) => item.id === personId) ?? null

  return (
    <AppBody lowkey={lowkey}>
      <AppHeader
        title="Contacts"
        lowkey={lowkey}
        onBack={person ? () => setPersonId(null) : onBack}
      />
      {person ? (
        <div className="px-4 pt-6">
          <p className="font-serif text-3xl">{person.name}</p>
          <p className="mt-2 text-sm">{person.number}</p>
          <p className={`mt-1 text-sm ${tone.muted}`}>{person.note}</p>
          <div className="mt-6 flex gap-2">
            <button
              type="button"
              className={`px-3 py-2 text-sm ${tone.solid}`}
              onClick={() => {
                startCall(person.number)
                openApp('phone')
              }}
            >
              Call
            </button>
            <button
              type="button"
              className={`border px-3 py-2 text-sm ${tone.line}`}
              onClick={() => {
                setActiveThread(person.id)
                openApp('messages')
              }}
            >
              Message
            </button>
          </div>
        </div>
      ) : (
        <ul className="mt-3 px-3">
          {PEOPLE.map((item) => (
            <li key={item.id} className={`border-b ${tone.line}`}>
              <button type="button" onClick={() => setPersonId(item.id)} className="w-full py-3 text-left">
                <span className="block text-sm">{item.name}</span>
                <span className={`block text-sm ${tone.muted}`}>{item.note}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </AppBody>
  )
}
