import { useEffect } from 'react'
import { Layout } from './components/Layout'
import { COURSE } from './course/content'
import { findLesson } from './course/progress'
import { VOCAB } from './data/vocab'
import { Guide } from './pages/Guide'
import { Home } from './pages/Home'
import { Learn } from './pages/Learn'
import { Flashcards } from './pages/Flashcards'
import { LessonPage } from './pages/Lesson'
import { ReviewPage } from './pages/Review'
import { Practice } from './pages/Practice'
import { Settings } from './pages/Settings'
import { WordDetail } from './pages/WordDetail'
import { Words } from './pages/Words'
import { useRoute } from './router'
import { AppStateProvider } from './state'

/** The id after a route prefix. A malformed link (a stray %) is used as-is rather than crashing. */
function param(path: string, prefix: string): string {
  const raw = path.slice(prefix.length)
  try {
    return decodeURIComponent(raw)
  } catch {
    return raw
  }
}

function titleFor(path: string): string {
  if (path.startsWith('/lesson/')) return findLesson(COURSE, param(path, '/lesson/'))?.lesson.title ?? 'Lesson'
  if (path.startsWith('/guide/')) return `${COURSE.find((u) => u.id === param(path, '/guide/'))?.title ?? 'Unit'} guidebook`
  if (path === '/review') return 'Review'
  if (path === '/cards') return 'Flashcards'
  if (path === '/practice') return 'Case trainer'
  if (path === '/words') return 'Words'
  if (path.startsWith('/words/')) return VOCAB.find((e) => e.id === param(path, '/words/'))?.gloss ?? 'Word'
  if (path === '/settings') return 'Settings'
  if (path === '/learn') return 'Learn'
  return 'Home'
}

function Pages() {
  const { path, params } = useRoute()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${titleFor(path)} · Polako`
  }, [path])

  // Lessons are a full-screen focus mode, without the site navigation.
  if (path.startsWith('/lesson/')) {
    const id = param(path, '/lesson/')
    const attempt = params.get('again') ?? ''
    return <LessonPage key={`${id}|${attempt}`} id={id} />
  }
  if (path === '/review') return <ReviewPage key={params.get('again') ?? ''} />

  let page
  if (path === '/practice') page = <Practice params={params} />
  else if (path === '/cards') page = <Flashcards />
  else if (path === '/words') page = <Words />
  else if (path.startsWith('/words/')) page = <WordDetail id={param(path, '/words/')} />
  else if (path.startsWith('/guide/')) page = <Guide unitId={param(path, '/guide/')} />
  else if (path === '/learn') page = <Learn params={params} />
  else if (path === '/settings') page = <Settings />
  else page = <Home />

  return <Layout>{page}</Layout>
}

export function App() {
  return (
    <AppStateProvider>
      <Pages />
    </AppStateProvider>
  )
}
