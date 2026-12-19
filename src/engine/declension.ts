/**
 * Noun declension for Croatian / Bosnian / Serbian.
 *
 * Covers the three most common regular paradigms:
 *   - masculine (consonant stems, incl. animate accusative, fleeting a,
 *     -ov-/-ev- plural infix, sibilarization, vocative palatalization)
 *   - feminine in -a
 *   - neuter in -o / -e
 *
 * Not covered yet (use `overrides` or add a paradigm): feminine i-stems
 * (stvar), neuter -me stems (ime), irregular plurals (čovjek/ljudi), etc.
 * Operates on Latin script; use transliterate.ts for Cyrillic display.
 */

export type Gender = 'm' | 'f' | 'n'
export type Case = 'nom' | 'gen' | 'dat' | 'acc' | 'voc' | 'loc' | 'ins'
export type Num = 'sg' | 'pl'

export const CASES: Case[] = ['nom', 'gen', 'dat', 'acc', 'voc', 'loc', 'ins']
export const NUMBERS: Num[] = ['sg', 'pl']

export const CASE_LABELS: Record<Case, string> = {
  nom: 'Nominative',
  gen: 'Genitive',
  dat: 'Dative',
  acc: 'Accusative',
  voc: 'Vocative',
  loc: 'Locative',
  ins: 'Instrumental',
}

export const CASE_HINTS: Record<Case, string> = {
  nom: 'the subject',
  gen: 'of, without, from',
  dat: 'to, for',
  acc: 'the direct object',
  voc: 'calling someone',
  loc: 'about, in, on',
  ins: 'with, by',
}

export interface NounSpec {
  lemma: string
  gender: Gender
  /**
   * People and animals. Masculine: accusative = genitive. Any gender: the
   * vocative is only practised for animate nouns (nobody says "Vlače!" to a train).
   */
  animate?: boolean
  /** Stem for oblique cases when it differs from the default (fleeting a: pas -> ps). */
  stem?: string
  /** Masculine plural infix. Default: monosyllables get -ov- (-ev- after soft stems). */
  plInfix?: '' | 'ov' | 'ev'
  /** Genitive plural when the rule is wrong (majka -> majki, student -> studenata). */
  genPl?: string
  /** Hand-written forms that win over the rules. */
  overrides?: Partial<Record<Num, Partial<Record<Case, string>>>>
  /** Other correct forms, accepted in answers and shown after the main form (pas: vocative pse or psu). */
  alternatives?: Partial<Record<Num, Partial<Record<Case, string[]>>>>
}

export type Paradigm = Record<Num, Record<Case, string>>

const VOWELS = /[aeiou]/g
const vowelCount = (s: string) => (s.match(VOWELS) ?? []).length

/** Stems that take -em / -ev- / vocative -u. */
const isSoft = (stem: string) => /[jčćđšžc]$/.test(stem)

const SIBILARIZE: Record<string, string> = { k: 'c', g: 'z', h: 's' }
const PALATALIZE: Record<string, string> = { k: 'č', g: 'ž', h: 'š', c: 'č' }

function swapFinal(stem: string, map: Record<string, string>): string {
  const last = stem.slice(-1)
  return last in map ? stem.slice(0, -1) + map[last] : stem
}

function masculine(n: NounSpec): Paradigm {
  const lemma = n.lemma
  const stem = n.stem ?? lemma
  const soft = isSoft(stem)
  const infix = n.plInfix ?? (vowelCount(lemma) === 1 ? (soft ? 'ev' : 'ov') : '')

  const gen = stem + 'a'
  const sg = {
    nom: lemma,
    gen,
    dat: stem + 'u',
    acc: n.animate ? gen : lemma,
    // Soft stems take -u (učitelju), except those in -c, which palatalize like k/g/h (glumče).
    voc: soft && !stem.endsWith('c') ? stem + 'u' : swapFinal(stem, PALATALIZE) + 'e',
    loc: stem + 'u',
    ins: stem + (soft ? 'em' : 'om'),
  }

  // Sibilarization (k,g,h -> c,z,s) applies before -i / -ima only when there is no infix.
  const pluralBase = stem + infix
  const sibilated = infix === '' ? swapFinal(stem, SIBILARIZE) : pluralBase
  const nomPl = sibilated + 'i'
  const datPl = sibilated + 'ima'
  const pl = {
    nom: nomPl,
    // Restores a fleeting vowel (pas -> pasa). Nouns ending in a consonant
    // cluster insert an extra a (student -> studenata): set `genPl` for those.
    gen: n.genPl ?? lemma + infix + 'a',
    dat: datPl,
    acc: pluralBase + 'e',
    voc: nomPl,
    loc: datPl,
    ins: datPl,
  }
  return { sg, pl }
}

function feminine(n: NounSpec): Paradigm {
  if (!n.lemma.endsWith('a')) {
    throw new Error(`Feminine paradigm supports -a nouns only (got "${n.lemma}")`)
  }
  const stem = n.stem ?? n.lemma.slice(0, -1)
  const datSg = swapFinal(stem, SIBILARIZE) + 'i' // ruka -> ruci

  const sg = {
    nom: n.lemma,
    gen: stem + 'e',
    dat: datSg,
    acc: stem + 'u',
    // Nouns in -ica take -e (učiteljice, gospođice); others take -o (ženo, sestro).
    voc: n.lemma.endsWith('ica') && vowelCount(n.lemma) > 2 ? stem + 'e' : stem + 'o',
    loc: datSg,
    ins: stem + 'om',
  }
  const datPl = stem + 'ama'
  const pl = {
    nom: stem + 'e',
    gen: n.genPl ?? stem + 'a',
    dat: datPl,
    acc: stem + 'e',
    voc: stem + 'e',
    loc: datPl,
    ins: datPl,
  }
  return { sg, pl }
}

function neuter(n: NounSpec): Paradigm {
  const last = n.lemma.slice(-1)
  if (last !== 'o' && last !== 'e') {
    throw new Error(`Neuter paradigm supports -o/-e nouns only (got "${n.lemma}")`)
  }
  const stem = n.stem ?? n.lemma.slice(0, -1)
  const sg = {
    nom: n.lemma,
    gen: stem + 'a',
    dat: stem + 'u',
    acc: n.lemma,
    voc: n.lemma,
    loc: stem + 'u',
    ins: stem + (last === 'e' ? 'em' : 'om'),
  }
  const datPl = stem + 'ima'
  const pl = {
    nom: stem + 'a',
    gen: stem + 'a',
    dat: datPl,
    acc: stem + 'a',
    voc: stem + 'a',
    loc: datPl,
    ins: datPl,
  }
  return { sg, pl }
}

export function decline(noun: NounSpec): Paradigm {
  const base =
    noun.gender === 'm' ? masculine(noun) : noun.gender === 'f' ? feminine(noun) : neuter(noun)

  if (noun.overrides) {
    for (const num of NUMBERS) {
      Object.assign(base[num], noun.overrides[num] ?? {})
    }
  }
  return base
}

/** Cases worth showing or quizzing for this noun. */
export function practicableCases(noun: NounSpec): Case[] {
  return noun.animate ? CASES : CASES.filter((c) => c !== 'voc')
}

/** The main form plus any accepted alternatives. */
export function allForms(noun: NounSpec, num: Num, grammaticalCase: Case): string[] {
  return [decline(noun)[num][grammaticalCase], ...(noun.alternatives?.[num]?.[grammaticalCase] ?? [])]
}

export function form(noun: NounSpec, num: Num, grammaticalCase: Case): string {
  return decline(noun)[num][grammaticalCase]
}
