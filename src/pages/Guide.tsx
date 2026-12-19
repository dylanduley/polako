import { COURSE } from '../course/content'
import { TeachCard } from '../components/TeachCard'
import { Icon, PAGE, btnPrimary, linkClass } from '../components/ui'
import { UNIT, unitVars } from '../theme'
import { Link } from '../router'
import { useApp } from '../state'

/** All the explanations of one unit on a single page, for reference. */
export function Guide({ unitId }: { unitId: string }) {
  const { say } = useApp()
  const unit = COURSE.find((u) => u.id === unitId)

  if (!unit) {
    return (
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xl font-black">Unit not found</p>
        <Link to="/learn" className={linkClass}>Back to the course</Link>
      </div>
    )
  }

  return (
    <div className={PAGE} style={unitVars(unit)}>
      <Link to="/learn" className="inline-flex items-center gap-1.5 font-bold text-stone-500 hover:text-stone-700">
        <Icon name="back" size={18} /> Learn
      </Link>

      <header className={`rounded-3xl border-b-4 border-(--unit-edge) p-6 ${UNIT.band}`}>
        <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest opacity-80">
          <Icon name="guide" size={16} /> {unit.optional ? 'Guidebook' : `Unit ${unit.number} guidebook`}
        </p>
        <h1 className="mt-1 text-3xl font-black">{say(unit.native)}</h1>
        <p className="font-bold opacity-90">{unit.title}</p>
        <p className="mt-2 opacity-90">{unit.description}</p>
      </header>

      {unit.lessons.map((lesson, i) => (
        <section key={lesson.id} aria-labelledby={`guide-${lesson.id}`}>
          <h2 id={`guide-${lesson.id}`} className={`mb-3 text-xs font-extrabold uppercase tracking-widest ${UNIT.text}`}>
            Lesson {i + 1} · {lesson.title}
          </h2>
          <div className="space-y-4">
            {lesson.steps.map((step, j) =>
              step.kind === 'teach' ? (
                <div key={j} className="rounded-3xl border-2 border-stone-200 bg-white p-5 sm:p-6">
                  <TeachCard step={step} compact />
                </div>
              ) : null,
            )}
          </div>
        </section>
      ))}

      <div className="text-center">
        <Link to={`/lesson/${unit.lessons[0].id}`} className={btnPrimary}>
          Practise this unit
        </Link>
      </div>
    </div>
  )
}
