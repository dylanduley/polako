import type { Lesson, Unit } from './types'

export interface LessonResult {
  /** Best accuracy so far, 0–1. */
  best: number
  times: number
}

export interface CourseProgress {
  done: Record<string, LessonResult>
  xp: number
  streak: { count: number; day: string | null }
}

export const EMPTY_PROGRESS: CourseProgress = { done: {}, xp: 0, streak: { count: 0, day: null } }

export const XP_PER_LESSON = 10
export const XP_PERFECT_BONUS = 5

/** Local calendar day as YYYY-MM-DD. */
export function dayKey(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function previousDay(day: string): string {
  const [y, m, d] = day.split('-').map(Number)
  return dayKey(new Date(y, m - 1, d - 1))
}

export function xpFor(accuracy: number): number {
  return XP_PER_LESSON + (accuracy >= 1 ? XP_PERFECT_BONUS : 0)
}

/** Any practice (lesson, review, flashcards) adds XP and keeps the day streak going. */
export function recordActivity(p: CourseProgress, xp: number, today: string): CourseProgress {
  const { count, day } = p.streak
  const streak = day === today ? p.streak : { count: day === previousDay(today) ? count + 1 : 1, day: today }
  return { ...p, xp: p.xp + xp, streak }
}

export function completeLesson(p: CourseProgress, lessonId: string, accuracy: number, today: string): CourseProgress {
  const prev = p.done[lessonId]
  const next = recordActivity(p, xpFor(accuracy), today)
  return { ...next, done: { ...p.done, [lessonId]: { best: Math.max(prev?.best ?? 0, accuracy), times: (prev?.times ?? 0) + 1 } } }
}

/** The streak still counts if the last lesson was today or yesterday. */
export function currentStreak(p: CourseProgress, today: string): number {
  const { count, day } = p.streak
  return day === today || day === previousDay(today) ? count : 0
}

export function practisedToday(p: CourseProgress, today: string): boolean {
  return p.streak.day === today
}

export function allLessons(course: readonly Unit[]): Array<{ unit: Unit; lesson: Lesson }> {
  return course.flatMap((unit) => unit.lessons.map((lesson) => ({ unit, lesson })))
}

/** First lesson of the main path not yet done (optional units are skipped), or null when complete. */
export function nextLesson(course: readonly Unit[], p: CourseProgress) {
  return allLessons(course).find(({ unit, lesson }) => !unit.optional && !p.done[lesson.id]) ?? null
}

/** done; current = next on the main path; available = in an optional unit; locked = later on the path. */
export type LessonStatus = 'done' | 'current' | 'available' | 'locked'

export function lessonStatus(course: readonly Unit[], p: CourseProgress, lessonId: string): LessonStatus {
  if (p.done[lessonId]) return 'done'
  if (findLesson(course, lessonId)?.unit.optional) return 'available'
  return nextLesson(course, p)?.lesson.id === lessonId ? 'current' : 'locked'
}

/** "Unit 3", or "Start here" for an optional opening unit. */
export function unitLabel(unit: Unit): string {
  return unit.optional ? 'Start here · optional' : `Unit ${unit.number}`
}

export function unitDone(unit: Unit, p: CourseProgress): number {
  return unit.lessons.filter((l) => p.done[l.id]).length
}

export function findLesson(course: readonly Unit[], lessonId: string) {
  return allLessons(course).find(({ lesson }) => lesson.id === lessonId) ?? null
}

/** The lesson after this one, if any. */
export function followingLesson(course: readonly Unit[], lessonId: string) {
  const list = allLessons(course)
  const i = list.findIndex(({ lesson }) => lesson.id === lessonId)
  return i >= 0 && i < list.length - 1 ? list[i + 1] : null
}
