import { Check, Minus, Square } from 'lucide-react'
import { useState } from 'react'
import { AI_APP_IDS, CATALOGUE, CATEGORIES } from '../apps/catalogue'
import { AppGlyph } from '../apps/icons'
import type { AppChoice, Category } from '../types'
import { useLowkey } from '../store/useLowkey'

const CHOICES: { id: AppChoice; label: string }[] = [
  { id: 'allowed', label: 'Allowed' },
  { id: 'hidden', label: 'Hidden' },
  { id: 'blocked', label: 'Blocked' },
]

export function AppEditor() {
  const { choices, session, setChoice, setBlockAi } = useLowkey()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<'All' | Category>('All')
  const aiBlocked = AI_APP_IDS.every((id) => choices[id] === 'blocked')
  const needle = query.trim().toLowerCase()
  const apps = CATALOGUE.filter((app) => {
    const matchesName = app.name.toLowerCase().includes(needle)
    const matchesCategory = category === 'All' || app.category === category
    return matchesName && matchesCategory
  })

  return (
    <section>
      <p className="max-w-[40ch] leading-relaxed">
        {session
          ? 'A session is running. These choices apply the next time you start.'
          : 'These choices apply the next time you start.'}
      </p>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label="Search apps"
        placeholder="Search apps"
        className="mt-4 w-full border-b border-hairline py-1 text-sm"
      />
      <label className="mt-3 flex items-center gap-2 text-sm">
        <span>Category</span>
        <select
          value={category}
          aria-label="Category"
          onChange={(event) => setCategory(event.target.value as 'All' | Category)}
          className="border border-hairline bg-paper px-2 py-1"
        >
          <option value="All">All</option>
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label className="mt-3 flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={aiBlocked}
          onChange={(event) => setBlockAi(event.target.checked)}
        />
        Block all AI
      </label>
      {apps.length === 0 ? (
        <p className="mt-4">No apps match.</p>
      ) : (
        <ul className="mt-3">
          {apps.map((app) => (
            <li key={app.id} className="border-b border-hairline py-2">
              <div className="flex items-center gap-2">
                <AppGlyph name={app.icon} size={16} />
                <span>{app.name}</span>
                <span className="ml-auto">{app.category}</span>
              </div>
              <div className="mt-2 flex gap-2" role="group" aria-label={`${app.name} access`}>
                {CHOICES.map((choice) => {
                  const selected = choices[app.id] === choice.id
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setChoice(app.id, choice.id)}
                      className={`inline-flex items-center gap-1 transition-colors duration-150 ${selected ? 'font-medium' : 'font-normal'}`}
                    >
                      {selected && choice.id === 'allowed' && (
                        <Check size={16} strokeWidth={1.5} className="text-sage" aria-hidden="true" />
                      )}
                      {selected && choice.id === 'hidden' && (
                        <Minus size={16} strokeWidth={1.5} aria-hidden="true" />
                      )}
                      {selected && choice.id === 'blocked' && (
                        <Square size={16} strokeWidth={1.5} className="text-hairline" aria-hidden="true" />
                      )}
                      {choice.label}
                    </button>
                  )
                })}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
