import { useEffect, useRef, useState, type ReactNode } from 'react'
import { LANGUAGE_NAMES, VARIANTS, type Variant } from '../data/vocab'
import { Link, useRoute } from '../router'
import { useApp } from '../state'
import { Icon, SECTION_ICON } from './ui'
import { SECTION_THEME, type Section } from '../theme'

/** `label` fits the phone tab bar; `long` is used where there is room; `hint` is the tooltip. */
const NAV: Array<{ to: string; label: string; long: string; hint: string; section: Section }> = [
  { to: '/', label: 'Home', long: 'Home', hint: 'Your dashboard: what to do today', section: 'home' },
  { to: '/learn', label: 'Learn', long: 'Learn', hint: 'The course path: units and lessons', section: 'learn' },
  { to: '/cards', label: 'Cards', long: 'Flashcards', hint: 'Spaced-repetition flashcards for every word', section: 'cards' },
  { to: '/practice', label: 'Cases', long: 'Case trainer', hint: 'Drill the seven noun cases', section: 'cases' },
  { to: '/words', label: 'Words', long: 'Words', hint: 'Every noun in all its forms', section: 'words' },
]

function isActive(path: string, to: string): boolean {
  if (to === '/') return path === '/'
  if (to === '/learn') return path === '/learn' || path.startsWith('/guide/')
  return path === to || path.startsWith(`${to}/`)
}

export function Logo() {
  const { show } = useApp()
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="Polako home">
      <span className="grid h-9 w-9 place-items-center rounded-xl border-b-4 border-brand-800 bg-brand-600 text-xl font-black leading-none text-white">
        {show('P')}
      </span>
      <span className="text-2xl font-black tracking-tight text-brand-700 max-[359px]:sr-only">{show('Polako')}</span>
    </Link>
  )
}

/** Confirms a language switch, wherever it was made, for a few seconds. */
function useSwitchNotice(variant: Variant): string | null {
  const previous = useRef(variant)
  const [notice, setNotice] = useState<string | null>(null)
  useEffect(() => {
    if (previous.current === variant) return
    previous.current = variant
    setNotice(`Now learning ${LANGUAGE_NAMES[variant]}. Lessons, words and tables have switched.`)
    const t = window.setTimeout(() => setNotice(null), 3500)
    return () => window.clearTimeout(t)
  }, [variant])
  return notice
}

export function Layout({ children }: { children: ReactNode }) {
  const { path } = useRoute()
  const { variant, setVariant, streak, course } = useApp()
  const notice = useSwitchNotice(variant)

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b-2 border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:gap-6 lg:gap-4 xl:gap-6">
          <Logo />

          <nav className="hidden gap-1 lg:flex" aria-label="Main">
            {NAV.map((item) => {
              const active = isActive(path, item.to)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  title={item.hint}
                  className={
                    'flex items-center gap-2 whitespace-nowrap rounded-xl border-2 px-3 py-1.5 text-sm font-extrabold uppercase tracking-wide ' +
                    (active
                      ? `${SECTION_THEME[item.section].ring} ${SECTION_THEME[item.section].soft} text-stone-900`
                      : 'border-transparent text-stone-500 hover:bg-stone-100')
                  }
                >
                  <Icon name={SECTION_ICON[item.section]} size={20} className={SECTION_THEME[item.section].icon} />
                  <span className="xl:hidden">{item.label}</span>
                  <span className="hidden xl:inline">{item.long}</span>
                </Link>
              )
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <span
              className={
                'flex items-center gap-1 rounded-full border-2 py-0.5 pl-1.5 pr-2.5 text-sm font-black tabular-nums ' +
                (streak > 0 ? 'border-orange-200 bg-orange-50 text-orange-600' : 'border-stone-200 bg-white text-stone-400')
              }
              title={`Day streak: ${streak} ${streak === 1 ? 'day' : 'days'} in a row`}
            >
              <Icon name="flame" filled size={20} className={streak > 0 ? 'text-orange-500' : 'text-orange-300'} />
              {streak}
              <span className="hidden font-bold opacity-80 sm:inline lg:hidden xl:inline">{streak === 1 ? 'day' : 'days'}</span>
              <span className="sr-only sm:hidden lg:inline xl:hidden">day streak</span>
            </span>
            <span
              className="hidden items-center gap-1 rounded-full border-2 border-linden-200 bg-linden-50 py-0.5 pl-1.5 pr-2.5 text-sm font-black tabular-nums text-linden-700 sm:flex"
              title={`${course.xp} XP earned`}
            >
              <Icon name="bolt" filled size={20} className="text-linden-500" />
              {course.xp}
              <span className="font-bold opacity-80">XP</span>
            </span>
            <label className="ml-1 flex items-center gap-2" title="The standard you are learning. Every lesson, word and table follows it.">
              <span className="hidden text-xs font-extrabold uppercase tracking-widest text-stone-400 sm:inline lg:hidden">Learning</span>
              <span className="sr-only sm:hidden lg:inline">Learning</span>
              <select
                value={variant}
                onChange={(e) => setVariant(e.target.value as Variant)}
                className="rounded-xl border-2 border-stone-200 bg-white py-1.5 pl-2 pr-1 text-sm font-bold text-stone-700 focus:border-brand-400 focus:outline-none"
              >
                {VARIANTS.map((v) => (
                  <option key={v} value={v}>
                    {LANGUAGE_NAMES[v]}
                  </option>
                ))}
              </select>
            </label>
            <Link
              to="/settings"
              aria-label="Settings"
              title="Settings: language, script, cases and backups"
              aria-current={path === '/settings' ? 'page' : undefined}
              className={
                'grid h-9 w-9 shrink-0 place-items-center rounded-xl border-2 ' +
                (path === '/settings' ? 'border-stone-300 bg-stone-100 text-stone-800' : 'border-transparent text-stone-500 hover:bg-stone-100')
              }
            >
              <Icon name="settings" size={20} />
            </Link>
          </div>
        </div>
      </header>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-30 flex justify-center px-4">
        {notice && (
          <p key={notice} className="flex animate-rise items-center gap-2 rounded-2xl bg-stone-900 px-4 py-3 text-sm font-bold text-white shadow-lg">
            <Icon name="check" size={18} className="text-emerald-400" />
            {notice}
          </p>
        )}
      </div>

      <main className="mx-auto max-w-6xl px-4 py-8 pb-32 lg:pb-12">{children}</main>

      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-stone-200 bg-white lg:hidden">
        <ul className="mx-auto grid max-w-lg grid-cols-5">
          {NAV.map((item) => {
            const active = isActive(path, item.to)
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={
                    'mx-0.5 my-1.5 flex flex-col items-center gap-0.5 rounded-xl border-2 py-1.5 text-[10px] font-extrabold uppercase tracking-wide sm:text-[11px] ' +
                    (active
                      ? `${SECTION_THEME[item.section].ring} ${SECTION_THEME[item.section].soft} text-stone-800`
                      : 'border-transparent text-stone-400')
                  }
                >
                  <Icon name={SECTION_ICON[item.section]} size={24} className={active ? SECTION_THEME[item.section].icon : ''} />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
