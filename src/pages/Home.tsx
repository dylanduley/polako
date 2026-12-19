import { useState } from 'react'
import { COURSE } from '../course/content'
import { dayKey, lessonStatus, nextLesson, unitDone, unitLabel, type LessonStatus } from '../course/progress'
import { buildCards, buildQueue, faces } from '../course/flashcards'
import { dueItems, reviewableItems } from '../course/review'
import { VOCAB } from '../data/vocab'
import type { Lesson, Unit } from '../course/types'
import { Icon, ProgressBar, UNIT_THEME, btnPrimary, type UnitTheme } from '../components/ui'
import { Link, navigate } from '../router'
import { LESSON_COUNT, useApp } from '../state'

/** Horizontal offsets that make the lesson nodes wind like a path. */
const ZIGZAG = [0, 52, 78, 52, 0, -52, -78, -52]

export function Home() {
  const { course } = useApp()
  const [open, setOpen] = useState<string | null>(null)
  const next = nextLesson(COURSE, course)
  const doneCount = Object.keys(course.done).filter((id) => COURSE.some((u) => u.lessons.some((l) => l.id === id))).length

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="min-w-0 space-y-10">
        <ContinueCard next={next} started={doneCount > 0} />
        {COURSE.map((unit) => (
          <UnitSection key={unit.id} unit={unit} open={open} setOpen={setOpen} />
        ))}
      </div>
      <Sidebar doneCount={doneCount} />
    </div>
  )
}

function ContinueCard({ next, started }: { next: ReturnType<typeof nextLesson>; started: boolean }) {
  const { show } = useApp()

  if (!next) {
    return (
      <section className="rounded-3xl bg-brand-600 p-6 text-white">
        <p className="text-sm font-extrabold uppercase tracking-widest text-brand-100">Course complete</p>
        <h1 className="mt-1 text-3xl font-black">{show('Svaka čast!')} You finished every lesson.</h1>
        <p className="mt-2 text-brand-100">Keep the endings fresh in the case trainer, or replay any lesson below.</p>
        <Link to="/practice" className="mt-5 inline-flex rounded-2xl border-b-4 border-brand-200 bg-white px-5 py-2.5 font-extrabold text-brand-700">
          Open the case trainer
        </Link>
      </section>
    )
  }

  const { unit, lesson } = next
  const theme = UNIT_THEME[unit.color]
  const index = unit.lessons.indexOf(lesson) + 1

  return (
    <section>
      <h1 className="text-3xl font-black tracking-tight text-stone-900 sm:text-4xl">
        {show(started ? 'Dobar dan!' : 'Dobro došli!')}
      </h1>
      <p className="mt-1 text-lg text-stone-500">
        {started ? 'Pick up where you left off.' : 'Welcome! Start with the basics: personal pronouns and the verb “to be”.'}
      </p>
      {!started && (
        <p className="mt-2 text-stone-500">
          New to the letters?{' '}
          <Link to="/lesson/alphabet-1" className="font-bold text-indigo-600 underline-offset-2 hover:underline">
            Try the optional sounds and letters unit first
          </Link>
          .
        </p>
      )}

      <div className="mt-5 flex flex-col gap-5 rounded-3xl border-2 border-stone-200 bg-white p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="flex flex-1 items-center gap-4">
        <div className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-b-4 sm:h-16 sm:w-16 ${theme.node} ${theme.nodeEdge} text-white`}>
          <Icon name="star" filled size={30} />
        </div>
        <div className="min-w-0 flex-1">
          <p className={`text-xs font-extrabold uppercase tracking-widest ${theme.text}`}>
            Unit {unit.number} · Lesson {index} of {unit.lessons.length}
          </p>
          <p className="mt-0.5 text-xl font-black text-stone-900">{lesson.title}</p>
          <p className="text-stone-500">{lesson.description}</p>
        </div>
        </div>
        <Link to={`/lesson/${lesson.id}`} className={`${btnPrimary} py-3 text-lg uppercase`}>
          {started ? 'Continue' : 'Start'}
        </Link>
      </div>
    </section>
  )
}

function UnitSection({ unit, open, setOpen }: { unit: Unit; open: string | null; setOpen: (id: string | null) => void }) {
  const { course, say } = useApp()
  const theme = UNIT_THEME[unit.color]
  const done = unitDone(unit, course)

  return (
    <section aria-labelledby={`unit-${unit.id}`}>
      <div className={`flex items-center justify-between gap-4 rounded-3xl border-b-4 border-black/10 p-5 ${theme.band} ${theme.bandText}`}>
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-widest opacity-80">
            {unitLabel(unit)} · {done}/{unit.lessons.length} done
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
      <p className="mt-3 px-1 text-stone-500">{unit.description}</p>

      <ol className="mt-6 flex flex-col items-center gap-6">
        {unit.lessons.map((lesson, i) => (
          <LessonNode
            key={lesson.id}
            lesson={lesson}
            index={i}
            unit={unit}
            theme={theme}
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
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-slate-100 text-slate-700">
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
  lesson, index, unit, theme, status, isOpen, toggle,
}: {
  lesson: Lesson
  index: number
  unit: Unit
  theme: UnitTheme
  status: LessonStatus
  isOpen: boolean
  toggle: () => void
}) {
  const { course } = useApp()
  const offset = ZIGZAG[(index + unit.number) % ZIGZAG.length]
  const best = course.done[lesson.id]?.best

  const circle =
    status === 'locked'
      ? 'bg-stone-200 border-stone-300 text-stone-400'
      : `${theme.node} ${theme.nodeEdge} text-white`

  return (
    <li className="flex w-full flex-col items-center">
      <div className="flex flex-col items-center" style={{ transform: `translateX(${offset}px)` }}>
        {status === 'current' && !isOpen && (
          <span className={`mb-2 animate-bob rounded-xl border-2 border-stone-200 bg-white px-3 py-1 text-sm font-black uppercase tracking-wide ${theme.text}`}>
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
            (status === 'locked' ? 'border-2 border-stone-200 bg-white text-stone-600' : `${theme.band} ${theme.bandText}`)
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
              (status === 'locked' ? 'border-stone-300 bg-stone-100 text-stone-600' : `border-black/15 bg-white ${theme.text}`)
            }
          >
            {status === 'done' ? 'Practise again' : status === 'locked' ? 'Jump ahead' : 'Start lesson'}
          </button>
        </div>
      )}
    </li>
  )
}

function Sidebar({ doneCount }: { doneCount: number }) {
  const { streak, doneToday, course, reviewDeck, cardStates, flashSettings, daily, customCards } = useApp()
  const now = Date.now()
  const reviewDue = dueItems(reviewableItems(COURSE, course), reviewDeck, now).length
  const cardQueue = buildQueue(faces(buildCards(COURSE, VOCAB, customCards), flashSettings.direction), cardStates, flashSettings, daily, dayKey(new Date()), now)
  const cardsDue = cardQueue.due.length + cardQueue.fresh.length
  return (
    <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
      <SideLink
        to="/review"
        icon="repeat"
        tone="bg-emerald-50 text-emerald-600"
        title="Review"
        text={reviewDue > 0 ? `${reviewDue} exercises from past lessons` : 'Nothing due right now'}
        count={reviewDue}
      />
      <SideLink
        to="/cards"
        icon="cards"
        tone="bg-sky-50 text-sky-600"
        title="Flashcards"
        text={cardsDue > 0 ? `${cardsDue} cards to study today` : 'All done for today'}
        count={cardsDue}
      />

      <div className="rounded-3xl border-2 border-stone-200 bg-white p-5">
        <div className="flex items-center gap-4">
          <Icon name="flame" filled size={44} className={streak > 0 ? 'text-orange-500' : 'text-stone-300'} />
          <div>
            <p className="text-2xl font-black text-stone-900">
              {streak} day{streak === 1 ? '' : 's'}
            </p>
            <p className="text-sm font-bold text-stone-500">{doneToday ? 'You practised today. Nice!' : 'Finish a lesson today to keep your streak.'}</p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border-2 border-stone-200 bg-white p-5">
        <p className="text-xs font-extrabold uppercase tracking-widest text-stone-400">Course progress</p>
        <p className="mt-2 text-lg font-black text-stone-900">
          {doneCount} of {LESSON_COUNT} lessons
        </p>
        <div className="mt-2">
          <ProgressBar value={doneCount} max={LESSON_COUNT} label="Course progress" />
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-sm font-bold text-stone-500">
          <Icon name="bolt" filled size={18} className="text-amber-400" /> {course.xp} XP earned
        </p>
      </div>

      <SideLink to="/words" icon="book" tone="bg-brand-50 text-brand-600" title="Word library" text="Every noun, with all its forms" />
    </aside>
  )
}

function SideLink({ to, icon, tone, title, text, count }: { to: string; icon: 'repeat' | 'cards' | 'book'; tone: string; title: string; text: string; count?: number }) {
  return (
    <Link to={to} className="flex items-center gap-4 rounded-3xl border-2 border-b-4 border-stone-200 bg-white p-4 hover:bg-stone-50">
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${tone}`}>
        <Icon name={icon} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-black text-stone-900">{title}</span>
        <span className="block text-sm text-stone-500">{text}</span>
      </span>
      {count !== undefined && count > 0 && (
        <span className="grid h-7 min-w-7 shrink-0 place-items-center rounded-full bg-rose-500 px-2 text-sm font-black text-white">{count}</span>
      )}
    </Link>
  )
}
