import type { CSSProperties } from 'react'
import { COURSE } from '../course/content'
import { dayKey, nextLesson, unitDone, unitLabel } from '../course/progress'
import { buildCards, buildQueue, faces } from '../course/flashcards'
import { dueItems, reviewableItems } from '../course/review'
import { buildKeys, deckStats } from '../data/study'
import { VARIANTS, VOCAB } from '../data/vocab'
import type { Unit } from '../course/types'
import { Icon, SECTION_ICON } from '../components/ui'
import { JOURNEY, LANGUAGE_TINT, SECTION_THEME, UNIT, shade, tint, unitColor, unitVars, type Section } from '../theme'
import { LanguagePicker } from '../components/LanguagePicker'
import { Link } from '../router'
import { LESSON_COUNT, useApp } from '../state'

/** Home: a dashboard of what to do today. First-time visitors get an introduction instead. */
export function Home() {
  const { course, cardStates } = useApp()
  const doneCount = Object.keys(course.done).filter((id) => COURSE.some((u) => u.lessons.some((l) => l.id === id))).length
  // A brand-new visitor has not done anything yet: introduce the app rather than show empty stats.
  const brandNew = doneCount === 0 && Object.keys(cardStates).length === 0

  return (
      <div className="mx-auto max-w-5xl space-y-8">
        {brandNew ? <Welcome /> : <Greeting />}
        <ContinueCard started={!brandNew} />
        {!brandNew && <StatsRow doneCount={doneCount} />}
        <SectionTiles brandNew={brandNew} />
        <CourseOverview brandNew={brandNew} />
      </div>
  )
}

// ───────────── top of the page ─────────────

function Greeting() {
  const { show, doneToday } = useApp()
  return (
    <div>
      <h1 className="text-3xl font-black tracking-tight text-stone-900 sm:text-4xl">{show('Dobar dan!')}</h1>
      <p className="mt-1 text-lg text-stone-500">
        {doneToday ? 'You have practised today. Nice work. Keep going or come back tomorrow.' : 'Here is your plan for today.'}
      </p>
    </div>
  )
}

function Welcome() {
  const { show, variant } = useApp()
  return (
    <section className="relative overflow-hidden rounded-[2rem] border-b-4 border-brand-950 bg-linear-to-br from-brand-500 via-brand-700 to-brand-900 p-6 text-white sm:p-10">
      {/* A soft tint for the chosen language over the blue; switching gently shifts the hue. */}
      {VARIANTS.map((v) => (
        <span
          key={v}
          aria-hidden
          className={`pointer-events-none absolute inset-0 bg-linear-to-br to-transparent to-70% transition-opacity duration-500 ${LANGUAGE_TINT[v]} ${
            v === variant ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      {/* Soft colour glows, just for warmth. */}
      <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-linden-300/25 blur-3xl" />
      <span aria-hidden className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-terracotta-500/20 blur-3xl" />

      <div className="relative max-w-3xl">
        <p className="inline-flex flex-wrap items-center gap-x-2 rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-white sm:text-sm">
          <span className="hidden sm:inline">
            {show('Dobro došli!')} <span className="text-linden-300">·</span>
          </span>{' '}
          Free <span className="text-linden-300">·</span> No account
        </p>
        <h1 className="mt-4 text-3xl font-black leading-[1.05] tracking-tight min-[360px]:text-4xl sm:text-5xl">
          Learn Croatian, Bosnian and Serbian, <span className="text-linden-300">polako</span>.
        </h1>
        <p className="mt-4 text-lg text-brand-100">
          <em className="font-bold text-white">Polako</em> means “slowly, step by step”. Short lessons take you from the alphabet and
          personal pronouns to all seven noun cases. One course covers all three standards, so you only see the one you choose.
        </p>
      </div>

      <div className="relative mt-8 rounded-3xl bg-white p-4 text-stone-800 shadow-xl shadow-black/20 sm:p-5">
        <LanguagePicker />
        <p className="mt-2 text-sm text-stone-500">You can change this any time in Settings or from the menu at the top. Your progress is kept.</p>
      </div>
    </section>
  )
}

/** The next lesson, as a big card in its unit's colour. */
function ContinueCard({ started }: { started: boolean }) {
  const { course, show, say } = useApp()
  const next = nextLesson(COURSE, course)

  if (!next) {
    return (
      <section className="rounded-3xl border-b-4 border-brand-800 bg-brand-600 p-6 text-white sm:p-8">
        <p className="text-sm font-extrabold uppercase tracking-widest text-brand-100">Course complete</p>
        <h2 className="mt-1 text-3xl font-black">{show('Svaka čast!')} You finished every lesson.</h2>
        <p className="mt-2 text-brand-100">Keep everything fresh with review, flashcards and the case trainer below.</p>
      </section>
    )
  }

  const { unit, lesson } = next
  const index = unit.lessons.indexOf(lesson) + 1
  const done = unitDone(unit, course)

  return (
    <section
      aria-label={started ? 'Continue the course' : 'Start the course'}
      className={`relative overflow-hidden rounded-3xl border-b-4 border-(--unit-edge) p-6 sm:p-8 ${UNIT.band}`}
      style={unitVars(unit)}
    >
      {/* A soft, oversized star in the corner, just for colour. */}
      <span aria-hidden className="pointer-events-none absolute -right-6 -top-6 opacity-15">
        <Icon name="star" filled size={180} />
      </span>
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-widest opacity-80">
            {started ? 'Continue' : 'Start here'} · {unitLabel(unit)} · Lesson {index} of {unit.lessons.length}
          </p>
          <h2 className="mt-2 text-3xl font-black sm:text-4xl">{lesson.title}</h2>
          <p className="mt-1 text-lg font-semibold opacity-90">
            {lesson.description} <span className="opacity-80">· {say(unit.native)}</span>
          </p>
          <div className="mt-4 flex max-w-xs items-center gap-3">
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-black/15">
              <div className="h-full rounded-full bg-white/90" style={{ width: `${Math.round((done / unit.lessons.length) * 100)}%` }} />
            </div>
            <span className="text-sm font-bold opacity-90">
              {done}/{unit.lessons.length}
            </span>
          </div>
        </div>
        <Link
          to={`/lesson/${lesson.id}`}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl border-b-4 border-black/20 bg-white px-8 py-3.5 text-lg font-black uppercase tracking-wide text-stone-900 transition hover:bg-stone-50 active:translate-y-[2px] active:border-b-2"
        >
          {started ? 'Continue' : 'Start'}
          <Icon name="arrow" size={20} />
        </Link>
      </div>
      {!started && (
        <p className="relative mt-5 text-sm opacity-90">
          New to the letters?{' '}
          <Link to="/lesson/alphabet-1" className="font-black underline underline-offset-2">
            Try the optional sounds and letters unit first
          </Link>
          .
        </p>
      )}
    </section>
  )
}

function StatsRow({ doneCount }: { doneCount: number }) {
  const { streak, course } = useApp()
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4">
      <StatTile icon="flame" iconClass={streak > 0 ? 'text-orange-500' : 'text-orange-300'} tint="bg-orange-50" value={streak} label="day streak" />
      <StatTile icon="bolt" iconClass="text-linden-500" tint="bg-linden-50" value={course.xp} label="XP earned" />
      <StatTile icon="trophy" iconClass="text-brand-600" tint="bg-brand-50" value={`${doneCount}/${LESSON_COUNT}`} label="lessons done" />
    </div>
  )
}

function StatTile({ icon, iconClass, tint, value, label }: { icon: 'flame' | 'bolt' | 'trophy'; iconClass: string; tint: string; value: number | string; label: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-3xl border-2 border-stone-200 bg-white p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${tint}`}>
        <Icon name={icon} filled={icon !== 'trophy'} size={26} className={iconClass} />
      </span>
      <div>
        <p className="text-2xl font-black tabular-nums text-stone-900">{value}</p>
        <p className="text-sm font-bold text-stone-500">{label}</p>
      </div>
    </div>
  )
}

// ───────────── today: one coloured tile per section ─────────────

interface Tile {
  section: Section
  to: string
  title: string
  /** What is waiting, e.g. "12 cards to study". */
  status: string
  /** One-line description for first-time visitors. */
  blurb: string
  count?: number
}

function SectionTiles({ brandNew }: { brandNew: boolean }) {
  const { course, reviewDeck, cardStates, flashSettings, daily, customCards, variant, enabledCases, deck } = useApp()
  const now = Date.now()

  const reviewDue = dueItems(reviewableItems(COURSE, course), reviewDeck, now).length
  const queue = buildQueue(faces(buildCards(COURSE, VOCAB, customCards), flashSettings.direction), cardStates, flashSettings, daily, dayKey(new Date()), now)
  const cardsDue = queue.due.length + queue.fresh.length
  const cases = deckStats(deck, buildKeys(variant, enabledCases), now)

  const tiles: Tile[] = [
    {
      section: 'review', to: '/review', title: 'Review',
      status: reviewDue > 0 ? `${reviewDue} exercises from past lessons` : 'Nothing due right now',
      blurb: 'Exercises from lessons you have done come back just before you forget them.',
      count: reviewDue,
    },
    {
      section: 'cards', to: '/cards', title: 'Flashcards',
      status: cardsDue > 0 ? `${cardsDue} cards to study today` : 'All done for today',
      blurb: 'Spaced repetition for every word in the course.',
      count: cardsDue,
    },
    {
      section: 'cases', to: '/practice', title: 'Case trainer',
      status: cases.due > 0 ? `${cases.due} endings due` : 'Drill the seven noun endings',
      blurb: 'Drill the seven noun endings until they stick.',
      count: cases.due,
    },
    {
      section: 'words', to: '/words', title: 'Words',
      status: `${VOCAB.length} nouns, every form`,
      blurb: 'Every noun in all its forms and all three standards.',
    },
  ]
  // Review only makes sense once there is something to review.
  const shown = brandNew ? tiles.filter((t) => t.section !== 'review') : tiles

  return (
    <section aria-labelledby="today-heading">
      <h2 id="today-heading" className="mb-3 text-xs font-extrabold uppercase tracking-widest text-stone-400">
        {brandNew ? 'Also in Polako' : 'Practice'}
      </h2>
      <ul className={`grid grid-cols-2 gap-3 sm:gap-4 ${shown.length === 4 ? 'lg:grid-cols-4' : 'sm:grid-cols-3'}`}>
        {shown.map((tile, i) => {
          const t = SECTION_THEME[tile.section]
          // An odd tile out on the last row of the two-column phone grid spans the full width.
          const wide = shown.length % 2 === 1 && i === shown.length - 1
          return (
            <li key={tile.section} className={wide ? 'col-span-2 sm:col-span-1' : ''}>
              <Link
                to={tile.to}
                className={`group relative flex h-full flex-col rounded-3xl border-b-4 p-4 transition sm:p-5 hover:brightness-105 active:translate-y-[2px] active:border-b-2 ${t.band} ${t.bandText} ${t.edge}`}
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/20">
                    <Icon name={SECTION_ICON[tile.section]} size={24} />
                  </span>
                  {!brandNew && tile.count !== undefined && tile.count > 0 && (
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-sm font-black tabular-nums text-stone-900">{tile.count}</span>
                  )}
                </span>
                <span className="mt-4 flex items-center gap-1 text-lg font-black">
                  {tile.title}
                  <Icon name="arrow" size={18} className="hidden opacity-70 transition group-hover:translate-x-0.5 group-hover:opacity-100 sm:block" />
                </span>
                <span className={`block text-sm font-semibold ${t.bandMuted}`}>{brandNew ? tile.blurb : tile.status}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

// ───────────── the course at a glance ─────────────

/**
 * The course as one roadmap. Every unit has its own colour along a gradient, so how far you are
 * shows as colour: each circle fills like a ring as you finish its lessons, and the line to the
 * next unit fills in once a unit is done.
 */
function CourseOverview({ brandNew }: { brandNew: boolean }) {
  const { course } = useApp()
  const next = nextLesson(COURSE, course)
  const warmUps = COURSE.filter((u) => u.optional)
  const units = COURSE.filter((u) => !u.optional)
  const rows = Math.ceil(units.length / 2)
  // Count every lesson, warm-up included, so the total matches the Learn page.
  const lessons = COURSE.reduce((n, u) => n + u.lessons.length, 0)
  const lessonsDone = COURSE.reduce((n, u) => n + unitDone(u, course), 0)
  const pct = lessons === 0 ? 0 : (lessonsDone / lessons) * 100

  return (
    <section aria-labelledby="course-heading">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h2 id="course-heading" className="text-xs font-extrabold uppercase tracking-widest text-stone-400">
          {brandNew ? `What you will learn · ${units.length} units` : 'Your course'}
        </h2>
        <Link to="/learn" className="text-sm font-black text-brand-600 hover:underline">
          Open the full path
        </Link>
      </div>

      <div className="rounded-3xl border-2 border-stone-200 bg-white p-2 sm:p-3">
        {/* The whole journey as one bar: the gradient shows through as lessons are done. */}
        <div className="px-3 pb-3 pt-2">
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="font-black text-stone-900">
              {lessonsDone} of {lessons} lessons
            </span>
            <span className="font-bold text-stone-400">{brandNew ? 'From first words to all seven cases' : `${Math.round(pct)}%`}</span>
          </div>
          <div
            role="progressbar"
            aria-label="Course progress"
            aria-valuemin={0}
            aria-valuemax={lessons}
            aria-valuenow={lessonsDone}
            className="relative mt-2 h-2.5 overflow-hidden rounded-full"
            style={{ background: `linear-gradient(to right, ${JOURNEY.join(', ')})` }}
          >
            <div className="absolute inset-y-0 right-0 bg-white/75 transition-[width] duration-700" style={{ width: `${100 - pct}%` }} />
          </div>
        </div>

        {warmUps.length > 0 && (
          <ul className="border-t-2 border-stone-100 pt-2">
            {warmUps.map((unit) => (
              <UnitRow key={unit.id} unit={unit} done={unitDone(unit, course)} upNext={false} />
            ))}
          </ul>
        )}

        {/* Two columns on wider screens, filled top to bottom so the numbers read in order. */}
        <ol
          className="mt-2 grid border-t-2 border-stone-100 pt-2 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-[repeat(var(--rows),auto)] sm:gap-x-4"
          style={{ '--rows': rows } as CSSProperties}
        >
          {units.map((unit, i) => {
            const last = i === units.length - 1
            const columnEnd = i === rows - 1
            return (
              <UnitRow
                key={unit.id}
                unit={unit}
                done={unitDone(unit, course)}
                upNext={!brandNew && next?.unit.id === unit.id}
                // The line to the next unit; none after the last one, and none at the bottom of the first column.
                rail={last ? undefined : { to: unitColor(units[i + 1]), hideWide: columnEnd }}
              />
            )
          })}
        </ol>
      </div>
    </section>
  )
}

function UnitRow({
  unit, done, upNext, rail,
}: {
  unit: Unit
  done: number
  upNext: boolean
  rail?: { to: string; hideWide: boolean }
}) {
  const { say } = useApp()
  const color = unitColor(unit)
  const total = unit.lessons.length
  const complete = done === total
  const pct = total === 0 ? 0 : (done / total) * 100

  return (
    <li className="relative min-w-0">
      {rail && (
        <span
          aria-hidden
          className={`absolute -bottom-2 left-[2.125rem] top-14 w-1 -translate-x-1/2 rounded-full ${rail.hideWide ? 'sm:hidden' : ''}`}
          style={{ background: complete ? `linear-gradient(${color}, ${rail.to})` : '#e7e5e4' }}
        />
      )}
      <Link
        to={`/learn?unit=${unit.id}`}
        className="relative flex items-start gap-3 rounded-2xl px-3 py-2.5 transition hover:bg-stone-50"
        style={upNext ? { background: tint(color, 10), boxShadow: `inset 0 0 0 2px ${tint(color, 45)}` } : undefined}
      >
        {/* A ring that fills with the unit's colour as its lessons are done. */}
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full p-[3px]"
          style={{ background: `conic-gradient(${color} ${pct}%, ${tint(color, 40)} 0)` }}
        >
          <span
            className="grid h-full w-full place-items-center rounded-full text-base font-black"
            style={complete ? { background: color, color: 'white' } : { background: tint(color, 12), color: shade(color) }}
          >
            {complete ? <Icon name="check" size={20} /> : unit.optional ? <Icon name="star" filled size={16} /> : unit.number}
          </span>
        </span>
        <span className="min-w-0 flex-1 self-center">
          <span className="block font-black leading-snug text-stone-900 sm:truncate">{unit.title}</span>
          <span className="block text-sm text-stone-500 sm:truncate">
            {unit.optional && 'Optional warm-up · '}
            {say(unit.native)} · {total} {total === 1 ? 'lesson' : 'lessons'}
          </span>
        </span>
        {upNext ? (
          <span className="shrink-0 self-center rounded-full px-2.5 py-0.5 text-xs font-black uppercase tracking-wide text-white" style={{ background: shade(color) }}>
            Up next
          </span>
        ) : complete ? (
          <span className="shrink-0 self-center text-xs font-black uppercase tracking-wide" style={{ color: shade(color) }}>
            Done
          </span>
        ) : done > 0 ? (
          <span className="shrink-0 self-center text-xs font-bold tabular-nums text-stone-400">
            {done}/{total}
          </span>
        ) : null}
      </Link>
    </li>
  )
}
