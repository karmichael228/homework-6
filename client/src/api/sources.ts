export interface Source {
  id: number
  title: string
  createdAt: string
}

const SOURCES_URL = '/api/sources'

// fetch не отклоняет промис на 4xx/5xx, поэтому статус проверяется явно.
async function readJson<T>(response: Response): Promise<T> {
  if (response.ok) return response.json() as Promise<T>

  if (response.status === 400) {
    const body = (await response.json()) as { message: string }
    throw new Error(body.message)
  }
  throw new Error(`Сервер недоступен или вернул ошибку (HTTP ${response.status})`)
}

export async function fetchSources(signal: AbortSignal): Promise<Source[]> {
  return readJson(await fetch(SOURCES_URL, { signal }))
}

export async function createSource(title: string): Promise<Source> {
  return readJson(
    await fetch(SOURCES_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    }),
  )
}
