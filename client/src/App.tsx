import { useEffect, useState } from 'react'
import { createSource, fetchSources, type Source } from './api/sources'
import { SourceForm } from './components/SourceForm'
import { SourceList } from './components/SourceList'

type Status = 'loading' | 'ready' | 'error'

export default function App() {
  const [sources, setSources] = useState<Source[]>([])
  const [status, setStatus] = useState<Status>('loading')
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    fetchSources(controller.signal)
      .then((loaded) => {
        setSources(loaded)
        setStatus('ready')
      })
      .catch((reason: Error) => {
        if (controller.signal.aborted) return
        setLoadError(reason.message)
        setStatus('error')
      })

    return () => controller.abort()
  }, [])

  async function handleAdd(title: string) {
    const created = await createSource(title)
    setSources((current) => [...current, created])
  }

  return (
    <main className="page">
      <h1>Полка источников</h1>
      <p className="note">Книги, статьи и документация для учёбы</p>

      {/* До загрузки списка отправка закрыта: иначе ответ GET затёр бы новую запись. */}
      <SourceForm disabled={status !== 'ready'} onAdd={handleAdd} />

      {status === 'loading' && <p className="note">Загружаем список…</p>}
      {status === 'error' && (
        <p className="error" role="alert">
          Не удалось загрузить список: {loadError}. Обновите страницу, чтобы
          повторить.
        </p>
      )}
      {status === 'ready' && (
        <SourceList
          sources={sources}
          emptyText="Пока пусто. Добавьте первый источник."
        />
      )}
    </main>
  )
}
