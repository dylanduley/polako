/**
 * Spaced repetition (SM-2) plus a tiny scheduler for picking the next card.
 * Pure functions only; persistence lives in the UI layer.
 */

export const DAY_MS = 24 * 60 * 60 * 1000

export interface CardState {
  ease: number // >= 1.3
  interval: number // days
  reps: number // consecutive successful reviews
  due: number // epoch ms
}

/** 0-5 as in SM-2: <3 is a failure. */
export type Quality = 0 | 1 | 2 | 3 | 4 | 5

export function newCard(now: number): CardState {
  return { ease: 2.5, interval: 0, reps: 0, due: now }
}

export function review(card: CardState, quality: Quality, now: number): CardState {
  let { ease, interval, reps } = card

  if (quality < 3) {
    reps = 0
    interval = 1
  } else {
    interval = reps === 0 ? 1 : reps === 1 ? 6 : Math.round(interval * ease)
    reps += 1
  }

  const q = 5 - quality
  ease = Math.max(1.3, ease + 0.1 - q * (0.08 + q * 0.02))

  return { ease, interval, reps, due: now + interval * DAY_MS }
}

export type Deck = Record<string, CardState>

/**
 * Earliest-due card first; otherwise a random unseen card; otherwise null
 * (everything is scheduled for the future).
 */
export function pickNext(
  deck: Deck,
  keys: readonly string[],
  now: number,
  rand: () => number = Math.random,
): string | null {
  let best: string | null = null
  let bestDue = Infinity
  const unseen: string[] = []

  for (const key of keys) {
    const card = deck[key]
    if (!card) {
      unseen.push(key)
    } else if (card.due <= now && card.due < bestDue) {
      best = key
      bestDue = card.due
    }
  }

  if (best) return best
  if (unseen.length) return unseen[Math.floor(rand() * unseen.length)]
  return null
}
