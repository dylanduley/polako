import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react'
import { CASES, type Case } from './engine/declension'
import { newCard, review, type Deck, type Quality } from './engine/srs'
import { toCyrillic } from './engine/transliterate'
import type { Script, Variant } from './data/vocab'
import { COURSE } from './course/content'
import {
  EMPTY_PROGRESS, XP_PERFECT_BONUS, completeLesson, currentStreak, dayKey, practisedToday, recordActivity, unitDone, xpFor,
  type CourseProgress,
} from './course/progress'
import { XP_PER_REVIEW, scheduleReview } from './course/review'
import {
  DEFAULT_FLASHCARD_SETTINGS, grade, type CustomCard, type DailyCount, type FlashcardSettings, type Rating,
} from './course/flashcards'
import type { CardState } from './engine/srs'
import { pick, type Text } from './course/types'
import { useLocalStorage } from './useLocalStorage'

interface AppState {
  variant: Variant
  setVariant: (v: Variant) => void
  /** The script actually in use: Cyrillic only applies to Serbian. */
  script: Script
  /** What the user picked, even if it is not currently in effect. */
  chosenScript: Script
  setChosenScript: (s: Script) => void

  /** Render Latin target-language text in the current script. */
  show: (text: string) => string
  /** Pick the current variant's form of a Text, in the current script. */
  say: (text: Text) => string

  // Case trainer
  enabledCases: Case[]
  toggleCase: (c: Case) => void
  enableAllCases: () => void
  deck: Deck
  recordReview: (key: string, quality: Quality) => void
  resetProgress: () => void

  // Course
  course: CourseProgress
  /** Lessons finished, out of LESSON_COUNT. */
  lessonsDone: number
  streak: number
  doneToday: boolean
  /** Records a finished lesson and returns the XP earned. */
  finishLesson: (lessonId: string, accuracy: number) => number
  resetCourse: () => void

  // Review of lesson exercises
  reviewDeck: Deck
  recordExercise: (key: string, quality: Quality) => void
  /** Records a finished review session and returns the XP earned. */
  finishReview: (accuracy: number) => number

  // Flashcards
  cardStates: Record<string, CardState>
  flashSettings: FlashcardSettings
  setFlashSettings: (update: (s: FlashcardSettings) => FlashcardSettings) => void
  daily: DailyCount
  /** isNew: the first time this face is studied (counts towards the daily new-card limit). */
  gradeCard: (faceKey: string, rating: Rating, isNew: boolean) => void
  customCards: CustomCard[]
  addCustomCard: (front: string, back: string) => void
  removeCustomCard: (id: string) => void
  /** Records a finished flashcard session (1 XP per card) and returns the XP earned. */
  finishFlashcards: (cardsStudied: number) => number
  resetFlashcards: () => void
}

const Ctx = createContext<AppState | null>(null)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useLocalStorage<Variant>('polako.variant', 'hr')
  const [chosenScript, setChosenScript] = useLocalStorage<Script>('polako.script', 'latin')
  const [enabledCases, setEnabledCases] = useLocalStorage<Case[]>('polako.cases', CASES)
  const [deck, setDeck] = useLocalStorage<Deck>('polako.deck', {})
  const [course, setCourse] = useLocalStorage<CourseProgress>('polako.course', EMPTY_PROGRESS)
  const [reviewDeck, setReviewDeck] = useLocalStorage<Deck>('polako.reviewDeck', {})
  const [cardStates, setCardStates] = useLocalStorage<Record<string, CardState>>('polako.cards', {})
  const [flashSettings, setFlashSettings] = useLocalStorage<FlashcardSettings>('polako.cardSettings', DEFAULT_FLASHCARD_SETTINGS)
  const [daily, setDaily] = useLocalStorage<DailyCount>('polako.cardDaily', { day: '', newSeen: 0 })
  const [customCards, setCustomCards] = useLocalStorage<CustomCard[]>('polako.customCards', [])

  const script: Script = variant === 'sr' ? chosenScript : 'latin'
  const show = useCallback((text: string) => (script === 'cyrillic' ? toCyrillic(text) : text), [script])
  const say = useCallback((text: Text) => show(pick(text, variant)), [show, variant])


  const toggleCase = useCallback(
    (c: Case) =>
      setEnabledCases((cur) => {
        const next = cur.includes(c) ? cur.filter((x) => x !== c) : [...cur, c]
        return next.length === 0 ? cur : next // keep at least one case on
      }),
    [setEnabledCases],
  )
  const enableAllCases = useCallback(() => setEnabledCases(CASES), [setEnabledCases])

  const recordReview = useCallback(
    (key: string, quality: Quality) => {
      const now = Date.now()
      setDeck((d) => ({ ...d, [key]: review(d[key] ?? newCard(now), quality, now) }))
    },
    [setDeck],
  )
  const resetProgress = useCallback(() => setDeck({}), [setDeck])

  const today = dayKey(new Date())
  const finishLesson = useCallback(
    (lessonId: string, accuracy: number) => {
      setCourse((p) => completeLesson(p, lessonId, accuracy, dayKey(new Date())))
      return xpFor(accuracy)
    },
    [setCourse],
  )
  const resetCourse = useCallback(() => {
    setCourse(EMPTY_PROGRESS)
    setReviewDeck({})
  }, [setCourse, setReviewDeck])

  const recordExercise = useCallback(
    (key: string, quality: Quality) => setReviewDeck((d) => scheduleReview(d, key, quality, Date.now())),
    [setReviewDeck],
  )
  const finishReview = useCallback(
    (accuracy: number) => {
      const xp = XP_PER_REVIEW + (accuracy >= 1 ? XP_PERFECT_BONUS : 0)
      setCourse((p) => recordActivity(p, xp, dayKey(new Date())))
      return xp
    },
    [setCourse],
  )

  const gradeCard = useCallback(
    (faceKey: string, rating: Rating, isNew: boolean) => {
      const now = Date.now()
      const todayKey = dayKey(new Date())
      if (isNew) setDaily((d) => ({ day: todayKey, newSeen: (d.day === todayKey ? d.newSeen : 0) + 1 }))
      setCardStates((states) => ({ ...states, [faceKey]: grade(states[faceKey], rating, now) }))
    },
    [setCardStates, setDaily],
  )
  const addCustomCard = useCallback(
    (front: string, back: string) =>
      setCustomCards((cards) => [...cards, { id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, front: front.trim(), back: back.trim() }]),
    [setCustomCards],
  )
  const removeCustomCard = useCallback((id: string) => setCustomCards((cards) => cards.filter((c) => c.id !== id)), [setCustomCards])
  const finishFlashcards = useCallback(
    (cardsStudied: number) => {
      if (cardsStudied <= 0) return 0
      setCourse((p) => recordActivity(p, cardsStudied, dayKey(new Date())))
      return cardsStudied
    },
    [setCourse],
  )
  const resetFlashcards = useCallback(() => {
    setCardStates({})
    setDaily({ day: '', newSeen: 0 })
  }, [setCardStates, setDaily])

  const lessonsDone = useMemo(() => COURSE.reduce((n, unit) => n + unitDone(unit, course), 0), [course])

  const value = useMemo<AppState>(
    () => ({
      variant, setVariant, script, chosenScript, setChosenScript, show, say,
      enabledCases, toggleCase, enableAllCases, deck, recordReview, resetProgress,
      course, lessonsDone, streak: currentStreak(course, today), doneToday: practisedToday(course, today), finishLesson, resetCourse,
      reviewDeck, recordExercise, finishReview,
      cardStates, flashSettings, setFlashSettings, daily, gradeCard, customCards, addCustomCard, removeCustomCard,
      finishFlashcards, resetFlashcards,
    }),
    [variant, setVariant, script, chosenScript, setChosenScript, show, say, enabledCases, toggleCase,
      enableAllCases, deck, recordReview, resetProgress, course, lessonsDone, today, finishLesson, resetCourse,
      reviewDeck, recordExercise, finishReview, cardStates, flashSettings, setFlashSettings, daily, gradeCard,
      customCards, addCustomCard, removeCustomCard, finishFlashcards, resetFlashcards],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useApp(): AppState {
  const value = useContext(Ctx)
  if (!value) throw new Error('useApp must be used inside <AppStateProvider>')
  return value
}

/** Total number of lessons, for progress displays. */
export const LESSON_COUNT = COURSE.reduce((n, u) => n + u.lessons.length, 0)
