import { DAY_MS, newCard, review, type Deck, type Quality } from '../engine/srs'
import type { CourseProgress } from './progress'
import type { Lesson, Step, Unit } from './types'

/*
 * Review mode: exercises from finished lessons come back on a spaced-repetition
 * schedule. Keys are "<lesson id>#<step index>", so editing a lesson's steps
 * can shift which exercise a key points to; the schedule then simply carries on.
 */

export const REVIEW_SIZE = 12
export const XP_PER_REVIEW = 5

export interface ReviewItem {
  key: string
  unit: Unit
  lesson: Lesson
  index: number
  step: Step
}

export const reviewKey = (lessonId: string, index: number) => `${lessonId}#${index}`

/** Exercise kinds worth reviewing (explanations and free writing are not). */
export function isReviewable(step: Step): boolean {
  return step.kind !== 'teach' && step.kind !== 'write'
}

export function reviewableItems(course: readonly Unit[], p: CourseProgress): ReviewItem[] {
  const items: ReviewItem[] = []
  for (const unit of course) {
    for (const lesson of unit.lessons) {
      if (!p.done[lesson.id]) continue
      lesson.steps.forEach((step, index) => {
        if (isReviewable(step)) items.push({ key: reviewKey(lesson.id, index), unit, lesson, index, step })
      })
    }
  }
  return items
}

/** Due items, most overdue first. Items never scheduled (e.g. lessons finished before review existed) count as due. */
export function dueItems(items: readonly ReviewItem[], deck: Deck, now: number, limit = Infinity): ReviewItem[] {
  return items
    .filter((it) => !deck[it.key] || deck[it.key].due <= now)
    .sort((a, b) => (deck[a.key]?.due ?? 0) - (deck[b.key]?.due ?? 0))
    .slice(0, limit)
}

export function nextReviewDue(items: readonly ReviewItem[], deck: Deck): number | null {
  let best: number | null = null
  for (const it of items) {
    const due = deck[it.key]?.due
    if (due !== undefined && (best === null || due < best)) best = due
  }
  return best
}

/** How well the first attempt went, as an SM-2 quality. */
export function qualityFor(verdict: string, perfect?: boolean): Quality {
  if (verdict === 'wrong') return 1
  if (verdict === 'diacritics' || verdict === 'partial' || perfect === false) return 3
  return 4
}

/** Schedule one exercise after an attempt. A first-time card starts its schedule now. */
export function scheduleReview(deck: Deck, key: string, quality: Quality, now: number): Deck {
  return { ...deck, [key]: review(deck[key] ?? newCard(now), quality, now) }
}

export { DAY_MS }
