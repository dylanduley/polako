import { useEffect, useState } from 'react'

/** State that survives reloads. Storage can be blocked or empty, so every access is guarded. */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* private mode or quota: progress simply won't persist */
    }
  }, [key, value])

  return [value, setValue] as const
}
