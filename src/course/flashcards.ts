import type { CardState } from '../engine/srs'
import { DAY_MS } from '../engine/srs'
import type { Entry } from '../data/vocab'
import { gloss, pick, type Gloss, type Text, type Unit } from './types'

/*
 * Anki-style flashcards. Cards come from every table in the course, from the
 * noun library, and from the learner's own cards. Each card can be studied in
 * one or both directions; each direction ("face") has its own schedule.
 */

export interface Flashcard {
  id: string
  deck: string
  front: Text
  back: Gloss
}

export type Direction = 'forward' | 'reverse' | 'both'
export type Rating = 'again' | 'hard' | 'good' | 'easy'

export interface FlashcardSettings {
  newPerDay: number
  direction: Direction
  /** Deck ids to study; empty means all. */
  decks: string[]
}

export const DEFAULT_FLASHCARD_SETTINGS: FlashcardSettings = { newPerDay: 15, direction: 'forward', decks: [] }

export interface CustomCard {
  id: string
  front: string
  back: string
}

export interface DailyCount {
  day: string
  newSeen: number
}

/** Units whose tables are not vocabulary (letters, grammar overviews). */
const SKIP_UNITS = new Set(['alphabet', 'cases'])

export const NOUN_DECK = 'nouns'
export const CUSTOM_DECK = 'mine'

export function buildCards(course: readonly Unit[], vocab: readonly Entry[], custom: readonly CustomCard[]): Flashcard[] {
  const cards: Flashcard[] = []
  const seen = new Set<string>()
  const add = (card: Flashcard) => {
    const key = pick(card.front, 'hr').toLowerCase()
    if (seen.has(key)) return
    seen.add(key)
    cards.push(card)
  }
  for (const unit of course) {
    if (SKIP_UNITS.has(unit.id)) continue
    for (const lesson of unit.lessons) {
      for (const step of lesson.steps) {
        if (step.kind !== 'teach' || !step.table) continue
        for (const [front, back] of step.table.rows) {
          add({ id: `c:${pick(front, 'hr')}`, deck: unit.id, front, back })
        }
      }
    }
  }
  for (const e of vocab) {
    const front: Text = { hr: e.hr.lemma, bs: e.bs?.lemma, sr: e.sr?.lemma }
    add({ id: `n:${e.id}`, deck: NOUN_DECK, front, back: e.gloss })
  }
  for (const c of custom) {
    add({ id: `u:${c.id}`, deck: CUSTOM_DECK, front: c.front, back: c.back })
  }
  return cards
}

/** One side of a card to study: forward shows the language, reverse shows the meaning. */
export interface Face {
  key: string
  card: Flashcard
  reverse: boolean
}

export function faces(cards: readonly Flashcard[], direction: Direction): Face[] {
  const out: Face[] = []
  for (const card of cards) {
    if (direction !== 'reverse') out.push({ key: card.id, card, reverse: false })
    if (direction !== 'forward') out.push({ key: `${card.id}|r`, card, reverse: true })
  }
  return out
}

export interface QueueInfo {
  due: Face[]
  fresh: Face[]
  newLeft: number
}

/** Due reviews (most overdue first) plus today's allowance of new cards, in course order. */
export function buildQueue(
  all: readonly Face[],
  states: Record<string, CardState>,
  settings: FlashcardSettings,
  daily: DailyCount,
  today: string,
  now: number,
): QueueInfo {
  const inDeck = (f: Face) => settings.decks.length === 0 || settings.decks.includes(f.card.deck)
  const chosen = all.filter(inDeck)
  const due = chosen.filter((f) => states[f.key] && states[f.key].due <= now).sort((a, b) => states[a.key].due - states[b.key].due)
  const seenToday = daily.day === today ? daily.newSeen : 0
  const newLeft = Math.max(0, settings.newPerDay - seenToday)
  const fresh = chosen.filter((f) => !states[f.key]).slice(0, newLeft)
  return { due, fresh, newLeft }
}

const MINUTE = 60 * 1000
export const AGAIN_DELAY = 10 * MINUTE

/** Anki-like grading on top of SM-2. */
export function grade(state: CardState | undefined, rating: Rating, now: number): CardState {
  const ease = state?.ease ?? 2.5
  const reps = state?.reps ?? 0
  const interval = state?.interval ?? 0

  if (rating === 'again') {
    return { ease: Math.max(1.3, ease - 0.2), interval: 0, reps: 0, due: now + AGAIN_DELAY }
  }
  let days: number
  let nextEase = ease
  if (rating === 'hard') {
    days = reps === 0 ? 0.5 : Math.max(1, Math.round(interval * 1.2))
    nextEase = Math.max(1.3, ease - 0.15)
  } else if (rating === 'good') {
    days = reps === 0 ? 1 : reps === 1 ? 3 : Math.round(interval * ease)
  } else {
    days = reps === 0 ? 4 : Math.round(Math.max(interval, 1) * ease * 1.3)
    nextEase = ease + 0.15
  }
  return { ease: nextEase, interval: days, reps: reps + 1, due: now + days * DAY_MS }
}

export function formatInterval(ms: number): string {
  const minutes = Math.round(ms / MINUTE)
  if (minutes < 60) return `${Math.max(1, minutes)}m`
  const days = ms / DAY_MS
  if (days < 1) return `${Math.round(minutes / 60)}h`
  if (days < 30) return `${Math.round(days)}d`
  if (days < 365) return `${Math.round(days / 30)}mo`
  return `${(days / 365).toFixed(1)}y`
}

/** "Learned" once a card has been reviewed successfully with an interval of three weeks or more. */
export function isMature(state: CardState | undefined): boolean {
  return !!state && state.interval >= 21
}

export function backText(card: Flashcard, variant: 'hr' | 'bs' | 'sr'): string {
  return gloss(card.back, variant)
}
