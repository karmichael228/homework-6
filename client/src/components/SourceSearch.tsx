interface SourceSearchProps {
  query: string
  onChange: (query: string) => void
  found: number
  total: number
}

export function SourceSearch({ query, onChange, found, total }: SourceSearchProps) {
  return (
    <div className="search">
      <label htmlFor="search">Поиск по списку</label>
      <div className="row">
        <input
          id="search"
          type="search"
          value={query}
          onChange={(event) => onChange(event.target.value)}
        />
        <output htmlFor="search">
          {found} из {total}
        </output>
      </div>
    </div>
  )
}
