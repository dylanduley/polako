import { useCallback, useState } from 'react'
import { COURSE } from '../course/content'
import { REVIEW_SIZE, dueItems, nextReviewDue, qualityFor, reviewableItems, type ReviewItem } from '../course/review'
import { formatWait } from '../data/study'
import type { Result } from '../components/exercises'
import { Session, SummaryScreen } from '../components/Session'
import { Badge, Icon, btnPrimary, btnSecondary, plural } from '../components/ui'
import { Link } from '../router'
import { useApp } from '../state'

/** A review session: due exercises from finished lessons, mixed together. */
export function ReviewPage() {
  const { course, reviewDeck, recordExercise, finishReview, streak } = useApp()
  // Fix the set of items when the session starts, so grading does not reshuffle it.
  const [items] = useState<ReviewItem[]>(() => dueItems(reviewableItems(COURSE, course), reviewDeck, Date.now(), REVIEW_SIZE))

  const onFirstAttempt = useCallback(
    (index: number, r: Result) => recordExercise(items[index].key, qualityFor(r.verdict, r.perfect)),
    [items, recordExercise],
  )

  if (items.length === 0) {
    const all = reviewableItems(COURSE, course)
    const next = nextReviewDue(all, reviewDeck)
    return (
      <div className="grid min-h-screen place-items-center bg-white p-6 text-center">
        <div className="max-w-sm">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-50 text-emerald-500">
            <Icon name="check" size={40} />
          </div>
          <h1 className="mt-4 text-2xl font-black text-stone-900">Nothing to review</h1>
          <p className="mt-1 text-stone-500">
            {all.length === 0
              ? 'Finish a lesson first. Its exercises will come back here to keep them fresh.'
              : next
                ? `Your next review is ${formatWait(next - Date.now())}.`
                : 'You are all caught up.'}
          </p>
          <Link to="/" className={`${btnPrimary} mt-6`}>Back home</Link>
        </div>
      </div>
    )
  }

  return (
    <Session
      steps={items.map((it) => it.step)}
      barClass="bg-brand-500"
      quitMessage="Quit this review? Exercises you have answered are already saved."
      label={(i) => <Badge>{items[i].lesson.title}</Badge>}
      onFirstAttempt={onFirstAttempt}
      onFinish={finishReview}
      renderSummary={({ accuracy, xp }) => (
        <SummaryScreen
          icon="check"
          iconClass="bg-brand-500 border-brand-700"
          eyebrow="Review complete"
          eyebrowClass="text-brand-600"
          title={`${plural(items.length, 'exercise')} reviewed`}
          message="Each one is now scheduled to come back just before you would forget it."
          stats={[
            { label: 'XP earned', value: `+${xp}`, icon: 'bolt', tone: 'text-linden-500' },
            { label: 'Accuracy', value: `${Math.round(accuracy * 100)}%`, icon: 'target', tone: 'text-emerald-500' },
            { label: 'Day streak', value: String(Math.max(streak, 1)), icon: 'flame', tone: 'text-orange-500' },
          ]}
          secondary={<Link to={`/review?again=${Date.now()}`} className={btnSecondary}>Review more</Link>}
          primary={<Link to="/" className={btnPrimary}>Back home</Link>}
        />
      )}
    />
  )
}
