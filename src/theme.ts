import type { CSSProperties } from 'react'
import { COURSE } from './course/content'
import type { Unit } from './course/types'
import type { Variant } from './data/vocab'

/*
 * Polako's colours, all in one place.
 *
 * 1. Brand: Adriatic blue (`brand-*`, defined in index.css). Buttons, links, focus rings.
 * 2. Sections: each part of the app has one colour, used for its nav icon, dashboard tile and
 *    page header (SECTION_THEME). Taken from the region's landscape: Adriatic blue, pine,
 *    terracotta roofs, plum orchards and linden blossom.
 * 3. The course journey: a unit's colour is its place in the course, blending smoothly from
 *    Adriatic blue through pine, linden gold and terracotta to plum (unitColor, unitVars, UNIT).
 * 4. Meaning: emerald = correct, rose = wrong or destructive, orange = streak, linden = XP.
 * 5. Languages: the welcome panel keeps its blue base and takes a soft tint per standard
 *    (LANGUAGE_TINT). These are landscape colours on purpose, never flag colours, so no
 *    standard reads as political.
 *
 * Tailwind only sees class names written out in full, so the class strings here are literal.
 */

// ───────────── 2. sections ─────────────

export type Section = 'home' | 'learn' | 'review' | 'cards' | 'cases' | 'words' | 'settings'

export interface SectionTheme {
  /** Filled tile or header band. */
  band: string
  /** Text on the band. */
  bandText: string
  /** Muted text on the band. */
  bandMuted: string
  /** Pale background, for active nav items and icon chips. */
  soft: string
  /** Icon or accent colour on white. */
  icon: string
  /** Border for active or hovered items. */
  ring: string
  /** Bottom edge of a filled tile. */
  edge: string
}

export const SECTION_THEME: Record<Section, SectionTheme> = {
  home: { band: 'bg-brand-600', bandText: 'text-white', bandMuted: 'text-brand-100', soft: 'bg-brand-50', icon: 'text-brand-600', ring: 'border-brand-200', edge: 'border-brand-800' },
  learn: { band: 'bg-brand-600', bandText: 'text-white', bandMuted: 'text-brand-100', soft: 'bg-brand-50', icon: 'text-brand-600', ring: 'border-brand-200', edge: 'border-brand-800' },
  review: { band: 'bg-pine-600', bandText: 'text-white', bandMuted: 'text-pine-100', soft: 'bg-pine-50', icon: 'text-pine-600', ring: 'border-pine-200', edge: 'border-pine-800' },
  cards: { band: 'bg-terracotta-600', bandText: 'text-white', bandMuted: 'text-terracotta-100', soft: 'bg-terracotta-50', icon: 'text-terracotta-600', ring: 'border-terracotta-200', edge: 'border-terracotta-800' },
  cases: { band: 'bg-plum-600', bandText: 'text-white', bandMuted: 'text-plum-100', soft: 'bg-plum-50', icon: 'text-plum-600', ring: 'border-plum-200', edge: 'border-plum-800' },
  words: { band: 'bg-linden-400', bandText: 'text-linden-950', bandMuted: 'text-linden-800', soft: 'bg-linden-50', icon: 'text-linden-600', ring: 'border-linden-200', edge: 'border-linden-600' },
  settings: { band: 'bg-stone-600', bandText: 'text-white', bandMuted: 'text-stone-200', soft: 'bg-stone-100', icon: 'text-stone-500', ring: 'border-stone-300', edge: 'border-stone-800' },
}

// ───────────── 3. the course journey ─────────────

/** The journey's colour stops, from the first unit to the last: Adriatic, pine, linden, terracotta, plum (the -500 shades). */
export const JOURNEY = ['#1f93b0', '#3f8f5f', '#d39f1c', '#d0613a', '#985091']

/** The colour at position `t` (0 = first unit, 1 = last), blended smoothly between the stops. */
export function journeyColor(t: number): string {
  const x = Math.min(Math.max(t, 0), 1) * (JOURNEY.length - 1)
  const i = Math.min(Math.floor(x), JOURNEY.length - 2)
  return mix(JOURNEY[i + 1], Math.round((x - i) * 100), JOURNEY[i])
}

/** `pct` percent of `a`, the rest `b`. */
const mix = (a: string, pct: number, b: string) => `color-mix(in oklch, ${a} ${pct}%, ${b})`
/** A paler version of a colour, for backgrounds and tracks. */
export const tint = (color: string, pct: number) => mix(color, pct, 'white')
/** A darker version of a colour, for text and edges that need contrast. */
export const shade = (color: string, pct = 72) => mix(color, pct, 'black')

const MAIN_UNITS = COURSE.filter((u) => !u.optional)

/** A unit's colour: its place along the journey. Optional warm-ups use the starting colour. */
export function unitColor(unit: Unit): string {
  const i = MAIN_UNITS.findIndex((u) => u.id === unit.id)
  return journeyColor(i <= 0 || MAIN_UNITS.length < 2 ? 0 : i / (MAIN_UNITS.length - 1))
}

/** CSS variables for one unit. Set them on a wrapper; the UNIT classes inside read them. */
export function unitVars(unit: Unit): CSSProperties {
  const c = unitColor(unit)
  return {
    '--unit': c,
    '--unit-band': shade(c, 85),
    '--unit-edge': shade(c, 65),
    '--unit-text': shade(c),
    '--unit-soft': tint(c, 12),
  } as CSSProperties
}

/** Classes that use the current unit's colour (inside an element styled with unitVars). */
export const UNIT = {
  /** Filled banner or card, with white text. */
  band: 'bg-(--unit-band) text-white',
  /** Round lesson node with a darker bottom edge. */
  node: 'bg-(--unit) border-(--unit-edge) text-white',
  /** Coloured text on white. */
  text: 'text-(--unit-text)',
  /** Progress bar fill. */
  bar: 'bg-(--unit)',
  /** Pale background. */
  soft: 'bg-(--unit-soft)',
} as const

// ───────────── 5. languages ─────────────

/** A soft tint over the welcome panel's blue for each standard: none (Adriatic), pine and plum. */
export const LANGUAGE_TINT: Record<Variant, string> = {
  hr: 'from-transparent',
  bs: 'from-pine-500/45',
  sr: 'from-plum-500/45',
}
