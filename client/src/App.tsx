import { useEffect, useState } from 'react'
import { createSource, fetchSources, type Source } from './api/sources'
import { SourceForm } from './components/SourceForm'
import { SourceList } from './components/SourceList'
import { SourceSearch } from './components/SourceSearch'

type Status = 'loading' | 'ready' | 'error'

export default function App() {
  const [sources, setSources] = useState<Source[]>([])
  const [status, setStatus] = useState<Status>('loading')
  const [loadError, setLoadError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [query, setQuery] = useState('')

  const needle = query.trim().toLowerCase()
  const visible = sources.filter((source) =>
    source.title.toLowerCase().includes(needle),
  )

  useEffect(() => {
    // В StrictMode эффект запускается дважды: ответ снятого эффекта пропускаем.
    let active = true

    fetchSources()
      .then((loaded) => {
        if (!active) return
        setSources(loaded)
        setStatus('ready')
      })
      .catch((reason: Error) => {
        if (!active) return
        setLoadError(reason.message)
        setStatus('error')
      })

    return () => {
      active = false
    }
  }, [attempt])

  function handleRetry() {
    setStatus('loading')
    setAttempt((current) => current + 1)
  }

  async function handleAdd(title: string) {
    const created = await createSource(title)
    setSources((current) => [...current, created])
    // Сброс поиска, чтобы новая запись не оказалась скрыта фильтром.
    setQuery('')
  }

  return (
    <main className="page">
      <h1>Полка источников</h1>
      <p className="note">Книги, статьи и документация для учёбы</p>

      {/* До загрузки списка отправка закрыта: иначе ответ GET затёр бы новую запись. */}
      <SourceForm disabled={status !== 'ready'} onAdd={handleAdd} />

      {status === 'loading' && <p className="note">Загружаем список…</p>}
      {status === 'error' && (
        <div className="load-error" role="alert">
          <p className="error">Не удалось загрузить список: {loadError}</p>
          <button type="button" onClick={handleRetry}>
            Повторить
          </button>
        </div>
      )}
      {status === 'ready' && (
        <>
          {sources.length > 0 && (
            <SourceSearch
              query={query}
              onChange={setQuery}
              found={visible.length}
              total={sources.length}
            />
          )}
          <SourceList
            sources={visible}
            emptyText={
              sources.length === 0
                ? 'Пока пусто. Добавьте первый источник.'
                : 'По этому запросу ничего не найдено.'
            }
          />
        </>
      )}
    </main>
  )
}
