import { useState } from 'react'
import { AI_APP_IDS, CATALOGUE, CATEGORIES } from '../apps/catalogue'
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
    <section className="mt-8">
      <h2 className="font-serif text-2xl">Apps</h2>
      <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-quiet">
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
        <span className="text-quiet">Category</span>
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
        <p className="mt-4 text-sm text-quiet">No apps match.</p>
      ) : (
        <ul className="mt-3">
          {apps.map((app) => (
            <li key={app.id} className="border-b border-hairline py-2">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm">{app.name}</span>
                <span className="text-[12px] text-quiet">{app.category}</span>
              </div>
              <div className="mt-1 flex gap-1" role="group" aria-label={`${app.name} access`}>
                {CHOICES.map((choice) => {
                  const selected = choices[app.id] === choice.id
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setChoice(app.id, choice.id)}
                      className={`px-2 py-1 text-[12px] ${selected ? 'bg-ink text-paper' : 'text-quiet'}`}
                    >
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
