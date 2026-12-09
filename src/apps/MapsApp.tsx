import { useState } from 'react'
import { PLACES } from './examples'
import { AppBody, AppHeader, phoneTone } from './ScreenShell'

export function MapsApp({ lowkey, onBack }: { lowkey: boolean; onBack: () => void }) {
  const tone = phoneTone(lowkey)
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(PLACES[0]?.id ?? '')
  const matches = PLACES.filter((place) =>
    `${place.name} ${place.detail}`.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const selected = matches.find((place) => place.id === selectedId) ?? matches[0] ?? null

  return (
    <AppBody lowkey={lowkey}>
      <AppHeader title="Maps" lowkey={lowkey} onBack={onBack} />
      <div className="scroll-quiet min-h-0 flex-1 overflow-y-auto px-4 pt-3 pb-4">
        <p className={`text-[12px] ${tone.muted}`}>Example places. Not live GPS.</p>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search places"
          placeholder="Search places"
          className={`mt-3 w-full border-b py-1 text-sm ${tone.line}`}
        />
        {selected ? (
          <div className={`relative mt-4 h-40 border ${tone.line}`}>
            <span className="absolute top-4 left-6 h-px w-16 bg-current" />
            <span className="absolute top-10 left-10 h-px w-24 bg-current opacity-60" />
            <span className="absolute top-16 left-4 h-16 w-px bg-current opacity-60" />
            <span className="absolute top-1/2 left-1/3 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current" />
            <p className="absolute right-2 bottom-2 text-sm">
              {selected.name}
              <span className={`block ${tone.muted}`}>{selected.detail}</span>
            </p>
          </div>
        ) : (
          <p className={`mt-4 text-sm ${tone.muted}`}>No places match.</p>
        )}
        <ul className="mt-3">
          {matches.map((place) => (
            <li key={place.id} className={`border-b ${tone.line}`}>
              <button
                type="button"
                onClick={() => setSelectedId(place.id)}
                className="w-full py-2 text-left text-sm"
                aria-pressed={selected?.id === place.id}
              >
                {place.name}
                <span className={`block ${tone.muted}`}>{place.detail}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </AppBody>
  )
}
