import { formatHistoryDate, formatLength } from '../store/time'
import { useLowkey } from '../store/useLowkey'

export function HistoryList() {
  const { history } = useLowkey()
  const total = history.reduce((sum, item) => sum + item.lengthMs, 0)
  const countLabel = history.length === 1 ? '1 session' : `${history.length} sessions`

  return (
    <section className="mt-8">
      <h2 className="font-serif text-2xl">History</h2>
      <p className="mt-2 text-sm">
        {countLabel}
        <span className="text-quiet">, {formatLength(total)} total</span>
      </p>
      {history.length === 0 ? (
        <p className="mt-3 text-sm text-quiet">No sessions yet.</p>
      ) : (
        <ul className="mt-3">
          {history.map((item) => (
            <li key={item.id} className="border-b border-hairline py-2 text-sm">
              <span>{formatHistoryDate(item.date)}</span>
              <span className="text-quiet">, {formatLength(item.lengthMs)}</span>
              <span className="block text-quiet">
                {item.endedBy === 'timer' ? 'Ended by timer' : 'Ended by emergency'}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
