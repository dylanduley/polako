import { toLatin } from './transliterate'

/** Lower-case, NFC, Cyrillic -> Latin, trimmed. Lets learners answer in either script. */
export function normalize(text: string): string {
  return toLatin(text.normalize('NFC').trim().toLowerCase())
}

/** For forgiving comparison when a keyboard has no č ć đ š ž. */
export function stripDiacritics(latin: string): string {
  return latin
    .replace(/dž/g, 'dz')
    .replace(/đ/g, 'dj')
    .replace(/[čć]/g, 'c')
    .replace(/š/g, 's')
    .replace(/ž/g, 'z')
}

export type Verdict = 'correct' | 'diacritics' | 'wrong'

export function gradeAnswer(input: string, expected: string): Verdict {
  const a = normalize(input)
  const b = normalize(expected)
  if (a === '') return 'wrong'
  if (a === b) return 'correct'
  if (stripDiacritics(a) === stripDiacritics(b)) return 'diacritics'
  // Many learners type plain d for đ (Kanadanka for Kanađanka).
  const loose = (s: string) => stripDiacritics(s).replace(/dj/g, 'd')
  if (loose(a) === loose(b)) return 'diacritics'
  return 'wrong'
}
