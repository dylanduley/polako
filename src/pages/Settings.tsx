import { useState } from 'react'
import { STORAGE_PREFIX } from '../storage'
import { CASES, CASE_LABELS } from '../engine/declension'
import { LANGUAGE_NAMES, type Variant } from '../data/vocab'
import { buildKeys, deckStats } from '../data/study'
import { ChipFilter } from '../components/ChipFilter'
import { ScriptToggle } from '../components/ScriptToggle'
import { LanguagePicker } from '../components/LanguagePicker'
import { Card, PAGE, PageHeader, SectionTitle, btnDanger, btnSecondary, plural } from '../components/ui'
import { useApp } from '../state'

const VARIANT_NOTES: Record<Variant, string> = {
  hr: 'Croatian: Latin script, ijekavian forms (mlijeko).',
  bs: 'Bosnian: Latin script, ijekavian forms (mlijeko).',
  sr: 'Serbian as used in Serbia: ekavian forms (mleko), in Latin or Cyrillic script. Serbian in Bosnia and Herzegovina and Montenegro is ijekavian (mlijeko).',
}

export function Settings() {
  const {
    variant, chosenScript, setChosenScript,
    enabledCases, toggleCase, enableAllCases, deck, resetProgress, course, lessonsDone, resetCourse, cardStates, resetFlashcards,
  } = useApp()
  const cardsStudied = Object.keys(cardStates).length

  const started = deckStats(deck, buildKeys(variant, CASES), Date.now()).started

  function confirmReset() {
    if (window.confirm('Reset the case trainer? Every form goes back to new. This cannot be undone.')) resetProgress()
  }

  function confirmCourseReset() {
    if (window.confirm('Reset the course? Lessons, XP and your streak go back to zero. This cannot be undone.')) resetCourse()
  }

  return (
    <div className={PAGE}>
      <PageHeader section="settings" title="Settings" subtitle="Saved on this device. No account needed." />

      <Card>
        <SectionTitle>Language</SectionTitle>
        <LanguagePicker heading="You’re learning" />
        <p className="mt-3 text-sm text-stone-600">{VARIANT_NOTES[variant]}</p>

        <div className="mt-5">
          <p className="mb-2 text-sm font-medium text-stone-700">Script</p>
          <ScriptToggle value={variant === 'sr' ? chosenScript : 'latin'} onChange={setChosenScript} disabled={variant !== 'sr'} />
          <p className="mt-2 text-sm text-stone-600">
            {variant === 'sr'
              ? 'Cyrillic is shown across the whole app. You can answer in either script.'
              : `Cyrillic is available when Serbian is selected. ${LANGUAGE_NAMES[variant]} is written in Latin here.`}
          </p>
        </div>
      </Card>

      <Card>
        <SectionTitle>Case trainer</SectionTitle>
        <ChipFilter legend="Choose the cases you want in your drills" options={CASES} labels={CASE_LABELS} selected={enabledCases} onToggle={toggleCase} />
        <div className="mt-3 flex items-center justify-between text-sm text-stone-600">
          <span>{enabledCases.length} of 7 selected. At least one stays on.</span>
          <button type="button" onClick={enableAllCases} className={btnSecondary}>Select all</button>
        </div>
      </Card>

      <Card>
        <SectionTitle>Progress</SectionTitle>
        <p className="text-stone-600">Progress is stored in this browser only.</p>
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-extrabold text-stone-800">Course</p>
            <p className="text-sm text-stone-500">{plural(lessonsDone, 'lesson')} done · {course.xp} XP</p>
          </div>
          <button type="button" onClick={confirmCourseReset} disabled={lessonsDone === 0 && course.xp === 0} className={`${btnDanger} sm:w-52`}>
            Reset course
          </button>
        </div>
        <div className="mt-4 flex flex-col gap-4 border-t-2 border-stone-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-extrabold text-stone-800">Case trainer</p>
            <p className="text-sm text-stone-500">{started === 0 ? 'Not started yet' : `${plural(started, 'form')} started`}</p>
          </div>
          <button type="button" onClick={confirmReset} disabled={started === 0} className={`${btnDanger} sm:w-52`}>
            Reset case trainer
          </button>
        </div>
        <div className="mt-4 flex flex-col gap-4 border-t-2 border-stone-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-extrabold text-stone-800">Flashcards</p>
            <p className="text-sm text-stone-500">{cardsStudied === 0 ? 'Not started yet' : `${plural(cardsStudied, 'card')} studied`}</p>
          </div>
          <button
            type="button"
            onClick={() => window.confirm('Reset all flashcard progress? Every card goes back to new. Your own cards are kept.') && resetFlashcards()}
            disabled={cardsStudied === 0}
            className={`${btnDanger} sm:w-52`}
          >
            Reset flashcards
          </button>
        </div>
      </Card>

      <Backup />

      <Card>
        <SectionTitle>About</SectionTitle>
        <p className="text-stone-600">
          Polako is a prototype course for Croatian, Bosnian and Serbian, covering beginner (A1) grammar and topics, with review and flashcards. The grammar rules are tested, but the content has not yet been reviewed by a native speaker, especially the Bosnian and Serbian variants.
        </p>
      </Card>
    </div>
  )
}

/** Everything is in localStorage, so a backup is a JSON file of every polako.* key. */
function Backup() {
  const [message, setMessage] = useState<string | null>(null)

  function exportData() {
    const data: Record<string, unknown> = {}
    for (const key of polakoKeys()) {
      try {
        data[key] = JSON.parse(window.localStorage.getItem(key) ?? 'null')
      } catch {
        // Not something this app wrote: leave it out.
      }
    }
    const blob = new Blob([JSON.stringify({ app: 'polako', version: 1, exported: new Date().toISOString(), data }, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `polako-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    // Some browsers start the download after this returns, so free the file a moment later.
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setMessage('Backup downloaded.')
  }

  async function importData(file: File) {
    try {
      const parsed = JSON.parse(await file.text())
      if (parsed?.app !== 'polako' || typeof parsed.data !== 'object' || parsed.data === null) throw new Error('not a Polako backup')
      if (!window.confirm('Replace all progress on this device with the backup? This cannot be undone.')) return
      // Replace, not merge: clear this app's data first so nothing from before is left behind.
      for (const key of polakoKeys()) window.localStorage.removeItem(key)
      for (const [key, value] of Object.entries(parsed.data as Record<string, unknown>)) {
        if (key.startsWith(STORAGE_PREFIX)) window.localStorage.setItem(key, JSON.stringify(value))
      }
      window.location.reload()
    } catch {
      setMessage('That file is not a Polako backup.')
    }
  }

  return (
    <Card>
      <SectionTitle>Backup</SectionTitle>
      <p className="text-stone-600">
        Progress lives in this browser only. Download a backup to keep it safe or to move it to another device.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={exportData} className={btnSecondary}>
          Download backup
        </button>
        <label className={`${btnSecondary} cursor-pointer`}>
          Restore from file
          <input
            type="file"
            accept="application/json,.json"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) void importData(file)
              e.target.value = ''
            }}
          />
        </label>
      </div>
      {message && <p className="mt-3 text-sm font-bold text-stone-500">{message}</p>}
    </Card>
  )
}

/** Every localStorage key this app uses. */
function polakoKeys(): string[] {
  const keys: string[] = []
  for (let i = 0; i < window.localStorage.length; i++) {
    const key = window.localStorage.key(i)
    if (key?.startsWith(STORAGE_PREFIX)) keys.push(key)
  }
  return keys
}
