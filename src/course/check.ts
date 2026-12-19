import { gradeAnswer, normalize, stripDiacritics, type Verdict } from '../engine/answer'

/** Drop sentence punctuation so "Dobro sam, hvala." equals "dobro sam hvala". */
export function stripPunctuation(text: string): string {
  return text
    .replace(/[.,!?;:"“”„«»()…-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Best verdict against any accepted answer. */
export function checkAnswer(input: string, accepted: readonly string[]): Verdict {
  const given = stripPunctuation(input)
  let best: Verdict = 'wrong'
  for (const answer of accepted) {
    const verdict = gradeAnswer(given, stripPunctuation(answer))
    if (verdict === 'correct') return 'correct'
    if (verdict === 'diacritics') best = 'diacritics'
  }
  return best
}

/** Word tiles for a sentence-building exercise: the words, without punctuation. */
export function sentenceTiles(sentence: string): string[] {
  return stripPunctuation(sentence).split(' ').filter(Boolean)
}

/** Fisher-Yates with an injectable random source (for tests). */
export function shuffle<T>(items: readonly T[], rand: () => number = Math.random): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** Lower-case Latin text without diacritics, so learners can write in either script, with or without č ć đ š ž. */
export function foldText(text: string): string {
  return stripDiacritics(normalize(text))
}

export function wordCount(text: string): number {
  return stripPunctuation(text).split(' ').filter(Boolean).length
}

/** Labels of the required elements the text is missing (empty when everything is there). */
export function checkWriting(
  text: string,
  checks: ReadonlyArray<{ label: string; pattern: string; min?: number }>,
  minWords: number,
): string[] {
  const folded = foldText(text)
  const missing = checks
    .filter(({ pattern, min = 1 }) => (folded.match(new RegExp(pattern, 'g')) ?? []).length < min)
    .map(({ label }) => label)
  if (wordCount(text) < minWords) missing.push(`at least ${minWords} words`)
  return missing
}
