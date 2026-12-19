import type { Variant } from '../data/vocab'

/**
 * Target-language text. A plain string is the same in every variant; an
 * object gives the variant forms (Croatian is the fallback).
 */
export type Text = string | { hr: string; bs?: string; sr?: string }

export function pick(text: Text, variant: Variant): string {
  return typeof text === 'string' ? text : (text[variant] ?? text.hr)
}

/** Shorthand for variant text: v('Bok', 'Zdravo', 'Zdravo') = hr, bs, sr. */
export function v(hr: string, bs?: string, sr?: string): Text {
  return { hr, bs, sr }
}

/** English text that differs by variant (e.g. an example word only exists in one). */
export type Gloss = string | { hr: string; bs?: string; sr?: string }

export function gloss(text: Gloss, variant: Variant): string {
  return typeof text === 'string' ? text : (text[variant] ?? text.hr)
}

/**
 * Explanation card. In `body` and `tip`, text wrapped in *asterisks* is
 * target language: it is shown bold and follows the Latin/Cyrillic setting.
 */
export interface TeachStep {
  kind: 'teach'
  title: string
  body?: Gloss
  table?: { head?: [string, string]; rows: Array<[Text, Gloss]> }
  tip?: Gloss
}

/** Pick one option. `lang` says whether the options are target language or English. */
export interface ChoiceStep {
  kind: 'choice'
  /** A reading passage shown above the question (reading comprehension). */
  passage?: Text
  prompt: string
  target?: Text
  options: Text[]
  answer: number
  lang: 'target' | 'en'
  explain?: string
}

/** Fill the gap in a sentence by picking a word. */
export interface FillStep {
  kind: 'fill'
  before: Text
  after: Text
  options: Text[]
  answer: number
  translation: string
  explain?: string
}

/** Type the answer. Any of `answers` is accepted. */
export interface TypeStep {
  kind: 'type'
  prompt: string
  target?: Text
  answers: Text[]
  explain?: string
}

/**
 * Free writing. The text is checked for required elements (each a regular
 * expression run on lower-case Latin text without diacritics), then an
 * example answer is shown. It is never marked plain wrong.
 */
export interface WriteStep {
  kind: 'write'
  prompt: string
  hint?: string
  checks: Array<{ label: string; pattern: string; min?: number }>
  minWords: number
  model: Text
}

/** Tap word tiles to build the sentence. */
export interface BuildStep {
  kind: 'build'
  /** The English sentence to translate. */
  english: string
  /** Accepted sentences; tiles come from the first one. */
  answers: Text[]
  extra: Text[]
}

/** Tap pairs of target word and English meaning. */
export interface MatchStep {
  kind: 'match'
  pairs: Array<[Text, string]>
}

export type Step = TeachStep | ChoiceStep | FillStep | TypeStep | BuildStep | MatchStep | WriteStep
export type ExerciseStep = Exclude<Step, TeachStep>

export interface Lesson {
  id: string
  title: string
  description: string
  steps: Step[]
}

export type UnitColor = 'teal' | 'coral' | 'violet' | 'amber' | 'sky' | 'emerald' | 'rose' | 'slate' | 'indigo' | 'cyan' | 'fuchsia'

export interface Unit {
  id: string
  number: number
  /** Optional units are always open and never block the ones after them. */
  optional?: boolean
  /** Title in the target language, e.g. "Ja, ti, on". */
  native: Text
  title: string
  description: string
  color: UnitColor
  lessons: Lesson[]
}
