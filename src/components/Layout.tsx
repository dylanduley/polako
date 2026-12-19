import type { ReactNode } from 'react'
import { VARIANT_LABELS, type Variant } from '../data/vocab'
import { Link, useRoute } from '../router'
import { useApp } from '../state'
import { Icon, type IconName } from './ui'

const NAV: Array<{ to: string; label: string; icon: IconName }> = [
  { to: '/', label: 'Learn', icon: 'home' },
  { to: '/cards', label: 'Cards', icon: 'cards' },
  { to: '/practice', label: 'Cases', icon: 'cases' },
  { to: '/words', label: 'Words', icon: 'book' },
  { to: '/settings', label: 'Settings', icon: 'settings' },
]

function isActive(path: string, to: string): boolean {
  if (to === '/') return path === '/' || path.startsWith('/guide/')
  return path === to || path.startsWith(`${to}/`)
}

export function Logo() {
  const { show } = useApp()
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="Polako home">
      <span className="grid h-9 w-9 place-items-center rounded-xl border-b-4 border-brand-800 bg-brand-600 text-xl font-black leading-none text-white">
        {show('P')}
      </span>
      <span className="text-2xl font-black tracking-tight text-brand-700">{show('Polako')}</span>
    </Link>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  const { path } = useRoute()
  const { variant, setVariant, streak, course } = useApp()

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b-2 border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:gap-6">
          <Logo />

          <nav className="hidden gap-1 md:flex" aria-label="Main">
            {NAV.map((item) => {
              const active = isActive(path, item.to)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={
                    'flex items-center gap-2 rounded-xl border-2 px-3 py-1.5 text-sm font-extrabold uppercase tracking-wide ' +
                    (active ? 'border-brand-200 bg-brand-50 text-brand-700' : 'border-transparent text-stone-500 hover:bg-stone-100')
                  }
                >
                  <Icon name={item.icon} size={20} />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <span className="flex items-center gap-1 font-black text-orange-500" title="Day streak">
              <Icon name="flame" filled size={22} className={streak > 0 ? '' : 'text-stone-300'} />
              <span className={streak > 0 ? '' : 'text-stone-400'}>{streak}</span>
              <span className="sr-only">day streak</span>
            </span>
            <span className="flex items-center gap-1 font-black text-amber-500" title="XP">
              <Icon name="bolt" filled size={22} />
              <span>{course.xp}</span>
              <span className="sr-only">XP</span>
            </span>
            <label className="ml-1">
              <span className="sr-only">Language</span>
              <select
                value={variant}
                onChange={(e) => setVariant(e.target.value as Variant)}
                className="rounded-xl border-2 border-stone-200 bg-white py-1.5 pl-2 pr-1 text-sm font-bold text-stone-700 focus:border-brand-400 focus:outline-none"
              >
                {(Object.keys(VARIANT_LABELS) as Variant[]).map((v) => (
                  <option key={v} value={v}>
                    {VARIANT_LABELS[v]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 pb-32 md:pb-12">{children}</main>

      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-stone-200 bg-white md:hidden">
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
                    (active ? 'border-brand-200 bg-brand-50 text-brand-600' : 'border-transparent text-stone-400')
                  }
                >
                  <Icon name={item.icon} size={24} />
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
