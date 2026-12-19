import { TOPICS, TOPIC_LABELS, VOCAB, resolve, type Topic } from '../data/vocab'
import { Quiz } from '../components/Quiz'
import { PageHeader, linkClass } from '../components/ui'
import { Link, navigate } from '../router'
import { useApp } from '../state'

export function Practice({ params }: { params: URLSearchParams }) {
  const { variant, script, enabledCases, show } = useApp()

  const topic = TOPICS.find((t) => t === params.get('topic'))
  const word = VOCAB.find((e) => e.id === params.get('word'))

  const scope = word
    ? `Practising one word: ${show(resolve(word, variant).lemma)}`
    : topic
      ? TOPIC_LABELS[topic]
      : 'All topics'

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Case trainer" subtitle={`Drill noun endings with spaced repetition. ${scope}.`} />

      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-stone-600">
        {word ? (
          <Link to="/practice" className={linkClass}>Practise all words instead</Link>
        ) : (
          <label className="flex items-center gap-2">
            Topic
            <select
              value={topic ?? 'all'}
              onChange={(e) => {
                const v = e.target.value as Topic | 'all'
                navigate(v === 'all' ? '/practice' : `/practice?topic=${v}`)
              }}
              className="rounded-lg border border-stone-300 bg-white px-2 py-1 text-stone-900"
            >
              <option value="all">All topics</option>
              {TOPICS.map((t) => (
                <option key={t} value={t}>
                  {TOPIC_LABELS[t]}
                </option>
              ))}
            </select>
          </label>
        )}
        <span>
          {enabledCases.length} of 7 cases ·{' '}
          <Link to="/settings" className={linkClass}>change</Link>
        </span>
      </div>

      {/* Remount whenever the target changes so the first card comes from the new set. */}
      <Quiz
        key={`${variant}|${script}|${enabledCases.join(',')}|${topic ?? ''}|${word?.id ?? ''}`}
        filter={{ topic, wordId: word?.id }}
      />
    </div>
  )
}
