import { useEffect, useState } from 'react'
import { COURSE } from '../course/content'
import { lessonStatus, unitDone, unitLabel, type LessonStatus } from '../course/progress'
import type { Lesson, Unit } from '../course/types'
import { Icon, PAGE, PageHeader } from '../components/ui'
import { UNIT, unitVars } from '../theme'
import { Link, navigate } from '../router'
import { LESSON_COUNT, useApp } from '../state'

/** How far (px) the path swings to each side. */
const SWING = 72
/** Lessons per full swing (centre → right → centre → left → centre). */
const PERIOD = 8

/**
 * Sideways offset for the n-th lesson of the whole course. The path is one smooth curve: it keeps
 * drifting the same way until it turns, and carries on from one unit into the next.
 */
function pathOffset(n: number): number {
  return Math.round(SWING * Math.sin((2 * Math.PI * n) / PERIOD))
}

/** Each lesson's position along the whole course, so the curve continues across units. */
const POSITION = new Map(COURSE.flatMap((u) => u.lessons).map((l, n) => [l.id, n]))

/** The course path: every unit and lesson. `?unit=` scrolls to a unit (links from the dashboard). */
export function Learn({ params }: { params: URLSearchParams }) {
  const { course } = useApp()
  const [open, setOpen] = useState<string | null>(null)
  const doneCount = Object.keys(course.done).filter((id) => COURSE.some((u) => u.lessons.some((l) => l.id === id))).length
  const focusUnit = params.get('unit')

  useEffect(() => {
    if (!focusUnit) return
    const el = document.getElementById(`unit-${focusUnit}`)?.closest('section')
    // Wait a frame so the page's own scroll-to-top runs first.
    requestAnimationFrame(() => el?.scrollIntoView({ block: 'start', behavior: 'smooth' }))
  }, [focusUnit])

  return (
    <div className={PAGE}>
      <PageHeader
        section="learn"
        title="Learn"
        subtitle={`${doneCount} of ${LESSON_COUNT} lessons done. Tap a lesson to start.`}
      >
        <div
          role="progressbar"
          aria-label="Course progress"
          aria-valuemin={0}
          aria-valuemax={LESSON_COUNT}
          aria-valuenow={doneCount}
          className="mt-4 h-2.5 overflow-hidden rounded-full bg-black/20"
        >
          <div className="h-full rounded-full bg-white/90" style={{ width: `${Math.round((doneCount / LESSON_COUNT) * 100)}%` }} />
        </div>
      </PageHeader>
      <div className="space-y-12">
        {COURSE.map((unit) => (
          <UnitSection key={unit.id} unit={unit} open={open} setOpen={setOpen} />
        ))}
      </div>
    </div>
  )
}

function UnitSection({ unit, open, setOpen }: { unit: Unit; open: string | null; setOpen: (id: string | null) => void }) {
  const { course, say } = useApp()
  const done = unitDone(unit, course)

  return (
    <section aria-labelledby={`unit-${unit.id}`} className="scroll-mt-24" style={unitVars(unit)}>
      <div className={`flex items-center justify-between gap-4 rounded-3xl border-b-4 border-(--unit-edge) p-5 ${UNIT.band}`}>
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-widest opacity-80">
            {unitLabel(unit)} · <span className="whitespace-nowrap">{done}/{unit.lessons.length} done</span>
          </p>
          <h2 id={`unit-${unit.id}`} className="truncate text-2xl font-black">
            {say(unit.native)}
          </h2>
          <p className="font-bold opacity-90">{unit.title}</p>
        </div>
        <Link
          to={`/guide/${unit.id}`}
          className="flex shrink-0 items-center gap-2 rounded-2xl border-2 border-current/30 bg-white/15 px-3 py-2 text-sm font-extrabold uppercase tracking-wide hover:bg-white/25"
        >
          <Icon name="guide" size={20} />
          <span className="hidden sm:inline">Guidebook</span>
        </Link>
      </div>
      <p className="mt-3 text-stone-500">{unit.description}</p>

      <ol className="mt-6 flex flex-col items-center gap-6">
        {unit.lessons.map((lesson, i) => (
          <LessonNode
            key={lesson.id}
            lesson={lesson}
            index={i}
            unit={unit}
            status={lessonStatus(COURSE, course, lesson.id)}
            isOpen={open === lesson.id}
            toggle={() => setOpen(open === lesson.id ? null : lesson.id)}
          />
        ))}
      </ol>

      {unit.id === 'cases' && (
        <Link
          to="/practice"
          className="mx-auto mt-8 flex max-w-md items-center gap-4 rounded-3xl border-2 border-b-4 border-stone-200 bg-white p-4 hover:bg-stone-50"
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-plum-50 text-plum-600">
            <Icon name="cases" />
          </span>
          <span className="flex-1">
            <span className="block font-black text-stone-900">Case trainer</span>
            <span className="text-sm text-stone-500">Drill all seven cases on 70 nouns, with spaced repetition.</span>
          </span>
          <Icon name="arrow" className="text-stone-400" />
        </Link>
      )}
    </section>
  )
}

function LessonNode({
  lesson, index, unit, status, isOpen, toggle,
}: {
  lesson: Lesson
  index: number
  unit: Unit
  status: LessonStatus
  isOpen: boolean
  toggle: () => void
}) {
  const { course } = useApp()
  const offset = pathOffset(POSITION.get(lesson.id) ?? index)
  const best = course.done[lesson.id]?.best

  const circle =
    status === 'locked'
      ? 'bg-stone-200 border-stone-300 text-stone-400'
      : UNIT.node

  return (
    <li className="flex w-full flex-col items-center">
      <div className="flex flex-col items-center" style={{ transform: `translateX(${offset}px)` }}>
        {status === 'current' && !isOpen && (
          <span className={`mb-2 animate-bob rounded-xl border-2 border-stone-200 bg-white px-3 py-1 text-sm font-black uppercase tracking-wide ${UNIT.text}`}>
            Start
          </span>
        )}
        <span className={status === 'current' ? 'rounded-full border-4 border-stone-200 p-1.5' : ''}>
          <button
            type="button"
            onClick={toggle}
            aria-expanded={isOpen}
            aria-label={`${lesson.title} (${status === 'done' ? 'completed' : status === 'current' ? 'next up' : status === 'available' ? 'optional' : 'locked'})`}
            className={`grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full border-b-[6px] transition active:translate-y-1 active:border-b-2 ${circle}`}
          >
            <Icon name={status === 'done' ? 'check' : status === 'locked' ? 'lock' : 'star'} filled={status === 'current'} size={32} />
          </button>
        </span>
        <p className={`mt-2 max-w-[11rem] text-center text-sm font-extrabold ${status === 'locked' ? 'text-stone-400' : 'text-stone-700'}`}>
          {lesson.title}
        </p>
      </div>

      {isOpen && (
        <div
          style={{ transform: `translateX(${offset / 2}px)` }}
          className={
            'mt-3 w-full max-w-xs animate-pop rounded-3xl p-5 text-left ' +
            (status === 'locked' ? 'border-2 border-stone-200 bg-white text-stone-600' : UNIT.band)
          }
        >
          <p className="text-xs font-extrabold uppercase tracking-widest opacity-80">
            Lesson {index + 1} of {unit.lessons.length}
          </p>
          <p className="text-lg font-black">{lesson.title}</p>
          <p className="opacity-90">{lesson.description}</p>
          {status === 'done' && best !== undefined && <p className="mt-1 text-sm font-bold opacity-90">Best: {Math.round(best * 100)}%</p>}
          {status === 'locked' && <p className="mt-2 text-sm">Finish the lessons before this one to unlock it, or jump ahead.</p>}
          <button
            type="button"
            onClick={() => navigate(`/lesson/${lesson.id}`)}
            className={
              'mt-4 w-full rounded-2xl border-b-4 py-2.5 font-black uppercase tracking-wide transition active:translate-y-[2px] active:border-b-2 ' +
              (status === 'locked' ? 'border-stone-300 bg-stone-100 text-stone-600' : `border-black/15 bg-white ${UNIT.text}`)
            }
          >
            {status === 'done' ? 'Practise again' : status === 'locked' ? 'Jump ahead' : 'Start lesson'}
          </button>
        </div>
      )}
    </li>
  )
}
