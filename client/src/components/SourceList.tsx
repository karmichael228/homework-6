import type { Source } from '../api/sources'

interface SourceListProps {
  sources: Source[]
  emptyText: string
}

const dateFormat = new Intl.DateTimeFormat('ru-RU', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

export function SourceList({ sources, emptyText }: SourceListProps) {
  if (sources.length === 0) return <p className="note">{emptyText}</p>

  return (
    <ul className="list">
      {sources.map((source) => (
        <li key={source.id}>
          <span>{source.title}</span>
          <time dateTime={source.createdAt}>
            {dateFormat.format(new Date(source.createdAt))}
          </time>
        </li>
      ))}
    </ul>
  )
}
