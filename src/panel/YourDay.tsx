const EXAMPLE = [
  { name: 'ChatGPT', length: '2 h 15 min' },
  { name: 'Instagram', length: '1 h 40 min' },
  { name: 'YouTube', length: '55 min' },
]

export function YourDay() {
  return (
    <section className="mt-8">
      <h2 className="font-serif text-2xl">Your day</h2>
      <p className="mt-2 text-sm text-quiet">Example data, not measured from this computer.</p>
      <ul className="mt-3">
        {EXAMPLE.map((row) => (
          <li key={row.name} className="flex justify-between gap-4 border-b border-hairline py-2 text-sm">
            <span>{row.name}</span>
            <span>{row.length}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
