import { formatHistoryDate, formatLength } from '../store/time'
import { useLowkey } from '../store/useLowkey'

export function HistoryList() {
  const { history } = useLowkey()
  const total = history.reduce((sum, item) => sum + item.lengthMs, 0)
  const countLabel = history.length === 1 ? '1 session' : `${history.length} sessions`

  return (
    <section className="mt-4">
      <h2 className="font-serif text-base leading-normal">History</h2>
      <p className="font-serif text-base leading-normal">
        <span className="tabular-nums">{countLabel}</span>
        <span>, </span>
        <span className="tabular-nums">{formatLength(total)} total</span>
      </p>
      {history.length === 0 ? (
        <p className="font-serif text-base leading-normal">No sessions yet.</p>
      ) : (
        <ul className="scroll-quiet max-h-24 overflow-y-auto">
          {history.map((item) => (
            <li key={item.id} className="truncate font-serif text-base leading-normal whitespace-nowrap">
              <span className="tabular-nums">{formatHistoryDate(item.date)}</span>
              <span>, </span>
              <span className="tabular-nums">{formatLength(item.lengthMs)}</span>
              <span>, {item.endedBy === 'timer' ? 'timer' : 'emergency'}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
