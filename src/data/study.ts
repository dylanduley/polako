import { practicableCases, type Case, type Num } from '../engine/declension'
import type { Deck } from '../engine/srs'
import { TOPICS, VOCAB, resolve, type Topic, type Variant } from './vocab'

/** A form counts as "known" after this many successful reviews in a row. */
export const KNOWN_REPS = 3

export interface StudyFilter {
  topic?: Topic
  wordId?: string
}

/**
 * Card keys ("<entry id>|<number>|<case>") for everything the learner can be
 * asked right now. Skips the singular nominative (that is the dictionary form)
 * and the vocative of inanimate nouns.
 */
export function buildKeys(variant: Variant, enabled: readonly Case[], filter: StudyFilter = {}): string[] {
  const keys: string[] = []
  for (const entry of VOCAB) {
    if (filter.topic && entry.topic !== filter.topic) continue
    if (filter.wordId && entry.id !== filter.wordId) continue
    const noun = resolve(entry, variant)
    for (const c of practicableCases(noun)) {
      if (!enabled.includes(c)) continue
      for (const num of ['sg', 'pl'] as const) {
        if (num === 'sg' && c === 'nom') continue
        keys.push(`${entry.id}|${num}|${c}`)
      }
    }
  }
  return keys
}

export function parseKey(key: string): { id: string; num: Num; case: Case } {
  const [id, num, c] = key.split('|')
  return { id, num: num as Num, case: c as Case }
}

export interface Stats {
  total: number
  /** Seen at least once. */
  started: number
  known: number
  learning: number
  due: number
  /** Never seen. */
  fresh: number
}

export function deckStats(deck: Deck, keys: readonly string[], now: number): Stats {
  let started = 0
  let known = 0
  let due = 0
  for (const key of keys) {
    const card = deck[key]
    if (!card) continue
    started++
    if (card.reps >= KNOWN_REPS) known++
    if (card.due <= now) due++
  }
  return { total: keys.length, started, known, learning: started - known, due, fresh: keys.length - started }
}

export interface TopicStats {
  topic: Topic
  words: number
  stats: Stats
}

export function topicStats(deck: Deck, variant: Variant, enabled: readonly Case[], now: number): TopicStats[] {
  return TOPICS.map((topic) => ({
    topic,
    words: VOCAB.filter((e) => e.topic === topic).length,
    stats: deckStats(deck, buildKeys(variant, enabled, { topic }), now),
  }))
}

/** Earliest due time among cards already started, or null if there are none. */
export function nextDue(deck: Deck, keys: readonly string[]): number | null {
  let best: number | null = null
  for (const key of keys) {
    const card = deck[key]
    if (card && (best === null || card.due < best)) best = card.due
  }
  return best
}

export function formatWait(ms: number): string {
  const HOUR = 60 * 60 * 1000
  if (ms <= 0) return 'now'
  if (ms < HOUR) return 'in under an hour'
  if (ms < 24 * HOUR) {
    const h = Math.round(ms / HOUR)
    return `in about ${h} hour${h === 1 ? '' : 's'}`
  }
  const d = Math.round(ms / (24 * HOUR))
  return `in ${d} day${d === 1 ? '' : 's'}`
}
