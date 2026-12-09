const EXAMPLE = [
  { name: 'ChatGPT', length: '2 h 15 min' },
  { name: 'Instagram', length: '1 h 40 min' },
  { name: 'YouTube', length: '55 min' },
]

export function YourDay() {
  return (
    <section className="mt-4">
      <p>Example data, not measured from this computer.</p>
      <ul className="mt-2">
        {EXAMPLE.map((row) => (
          <li key={row.name} className="flex justify-between gap-4 py-1">
            <span>{row.name}</span>
            <span className="font-mono tabular-nums">{row.length}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
