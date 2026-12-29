import { useState, type FormEvent } from 'react'

interface SourceFormProps {
  disabled: boolean
  onAdd: (title: string) => Promise<void>
}

export function SourceForm({ disabled, onAdd }: SourceFormProps) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [sending, setSending] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()

    if (title.trim() === '') {
      setError('Введите название источника')
      return
    }

    setSending(true)
    setError(null)
    try {
      await onAdd(title.trim())
      setTitle('')
    } catch (reason) {
      // Введённый текст остаётся в поле, чтобы отправку можно было повторить.
      setError(`Не удалось добавить: ${(reason as Error).message}`)
    } finally {
      setSending(false)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label htmlFor="title">Новый источник</label>
      <div className="row">
        <input
          id="title"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value)
            setError(null)
          }}
          placeholder="Например, Документация NestJS"
          aria-invalid={error !== null}
          aria-describedby="title-error"
        />
        <button type="submit" disabled={disabled || sending}>
          {sending ? 'Добавляем…' : 'Добавить'}
        </button>
      </div>
      <p id="title-error" className="error" role="alert">
        {error}
      </p>
    </form>
  )
}
