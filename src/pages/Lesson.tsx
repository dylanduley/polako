import { useCallback } from 'react'
import { COURSE } from '../course/content'
import { findLesson, followingLesson } from '../course/progress'
import { isReviewable, qualityFor, reviewKey } from '../course/review'
import type { Lesson, Unit } from '../course/types'
import type { Result } from '../components/exercises'
import { Session, SummaryScreen } from '../components/Session'
import { Icon, btnPrimary, btnSecondary } from '../components/ui'
import { UNIT, unitVars } from '../theme'
import { Link } from '../router'
import { useApp } from '../state'

export function LessonPage({ id }: { id: string }) {
  const found = findLesson(COURSE, id)
  if (!found) {
    return (
      <div className="grid min-h-screen place-items-center p-6 text-center">
        <div>
          <p className="text-xl font-black">Lesson not found</p>
          <Link to="/learn" className={`${btnPrimary} mt-4`}>Back to the course</Link>
        </div>
      </div>
    )
  }
  return <LessonSession unit={found.unit} lesson={found.lesson} />
}

function LessonSession({ unit, lesson }: { unit: Unit; lesson: Lesson }) {
  const { show, finishLesson, recordExercise, streak } = useApp()
  // Every exercise starts its review schedule from how the first attempt went.
  const onFirstAttempt = useCallback(
    (index: number, r: Result) => {
      if (isReviewable(lesson.steps[index])) recordExercise(reviewKey(lesson.id, index), qualityFor(r.verdict, r.perfect))
    },
    [lesson, recordExercise],
  )

  return (
    // The unit's colour (progress bar, trophy, headings) comes from these CSS variables.
    <div className="contents" style={unitVars(unit)}>
    <Session
      exitTo="/learn"
      steps={lesson.steps}
      barClass={UNIT.bar}
      quitMessage="Quit this lesson? Your progress in it will be lost."
      onFirstAttempt={onFirstAttempt}
      onFinish={(accuracy) => finishLesson(lesson.id, accuracy)}
      renderSummary={({ accuracy, xp }) => {
        const next = followingLesson(COURSE, lesson.id)
        return (
          <SummaryScreen
            icon="trophy"
            iconClass={UNIT.node}
            eyebrow="Lesson complete"
            eyebrowClass={UNIT.text}
            title={lesson.title}
            message={accuracy === 1 ? `A perfect lesson. ${show('Odlično!')}` : 'Nice work. Mistakes were practised again until you got them right.'}
            stats={[
              { label: 'XP earned', value: `+${xp}`, icon: 'bolt', tone: 'text-linden-500' },
              { label: 'Accuracy', value: `${Math.round(accuracy * 100)}%`, icon: 'target', tone: 'text-emerald-500' },
              { label: 'Day streak', value: String(Math.max(streak, 1)), icon: 'flame', tone: 'text-orange-500' },
            ]}
            secondary={<Link to={`/lesson/${lesson.id}?again=${Date.now()}`} className={btnSecondary}>Practise again</Link>}
            primary={
              next ? (
                <Link to={`/lesson/${next.lesson.id}`} className={btnPrimary}>
                  Next lesson <Icon name="arrow" size={18} />
                </Link>
              ) : (
                <Link to="/practice" className={btnPrimary}>Open the case trainer</Link>
              )
            }
            footerLink={<Link to="/learn" className="text-sm font-bold text-stone-400 hover:text-stone-600">Back to the course</Link>}
          />
        )
      }}
    />
    </div>
  )
}
