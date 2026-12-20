import { useEffect, useState } from 'react'

/** State that survives reloads. Storage can be blocked or empty, so every access is guarded. */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (!raw) return initial
      const saved: unknown = JSON.parse(raw)
      // Data saved by an older version may lack fields added since: fill them from the defaults.
      if (isPlainObject(initial) && isPlainObject(saved)) return { ...initial, ...saved } as T
      // A saved value of the wrong shape (an object where a list is expected, say) is ignored.
      if (Array.isArray(initial) !== Array.isArray(saved) || typeof saved !== typeof initial) return initial
      return saved as T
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

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
