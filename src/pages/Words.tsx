import { useState } from 'react'
import { normalize, stripDiacritics } from '../engine/answer'
import { TOPICS, TOPIC_LABELS, VOCAB, resolve, type Entry, type Topic } from '../data/vocab'
import { Badge, Card, PageHeader, GENDER_LABELS } from '../components/ui'
import { Link } from '../router'
import { useApp } from '../state'

const fold = (s: string) => stripDiacritics(normalize(s))

function lemmas(entry: Entry): string[] {
  return (['hr', 'bs', 'sr'] as const).map((v) => resolve(entry, v).lemma)
}

function matches(entry: Entry, q: string): boolean {
  return fold(entry.gloss).includes(q) || lemmas(entry).some((l) => fold(l).includes(q))
}

export function Words() {
  const { variant, show } = useApp()
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState<Topic | 'all'>('all')

  const q = fold(query)
  const results = VOCAB.filter((e) => (topic === 'all' || e.topic === topic) && (q === '' || matches(e, q)))
  const visibleTopics = TOPICS.filter((t) => results.some((e) => e.topic === t))

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Words" subtitle={`${VOCAB.length} nouns. Tap one to see every case.`} />

      <div className="mb-4 space-y-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search words"
          placeholder="Search in any language: kruh, bread, хлеб…"
          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
          {(['all', ...TOPICS] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
              className={
                'rounded-full border px-3 py-1 text-sm ' +
                (topic === t
                  ? 'border-brand-600 bg-brand-50 text-brand-700'
                  : 'border-stone-300 text-stone-500 hover:bg-stone-50')
              }
            >
              {t === 'all' ? 'All' : TOPIC_LABELS[t]}
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <Card className="text-center text-stone-600">No words match “{query}”.</Card>
      ) : (
        <div className="space-y-6">
          {visibleTopics.map((t) => (
            <section key={t} aria-labelledby={`topic-${t}`}>
              <h2 id={`topic-${t}`} className="mb-2 text-sm font-semibold uppercase tracking-wide text-stone-500">
                {TOPIC_LABELS[t]}
              </h2>
              <ul className="divide-y divide-stone-100 overflow-hidden rounded-xl border border-stone-200 bg-white">
                {results
                  .filter((e) => e.topic === t)
                  .map((e) => {
                    const noun = resolve(e, variant)
                    return (
                      <li key={e.id}>
                        <Link to={`/words/${e.id}`} className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-stone-50">
                          <span>
                            <span className="text-lg font-semibold">{show(noun.lemma)}</span>
                            <span className="ml-2 text-sm text-stone-500">{e.gloss}</span>
                          </span>
                          <Badge>{GENDER_LABELS[noun.gender]}</Badge>
                        </Link>
                      </li>
                    )
                  })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
