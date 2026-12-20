# Polako

*Polako* means “slowly, step by step”: learn at your own pace.

A course for **Croatian, Bosnian and Serbian**, inspired by apps like Duolingo, Babbel and Busuu. Learners start with personal pronouns and the verb *biti* (to be), work through greetings, family, jobs and nationalities, and finish with a trainer for all seven noun cases. You pick Croatian, Bosnian or Serbian (with Latin or Cyrillic for Serbian), and every lesson, word and table follows that choice. XP and day streaks keep you going. There is no backend: progress lives in `localStorage`.

**React · TypeScript · Tailwind CSS v4 · Vite · deploys to Vercel**

## Run it

```bash
npm install     # install dependencies
npm run dev     # local dev server
npm test        # tests: grammar engine, course content, review and flashcards
npm run build   # type-check + production build
```

Deploy: push to GitHub, import the repo in Vercel. The Vite preset needs no configuration.

## Pages

| Route | Page |
| --- | --- |
| `#/` | **Home**: a dashboard with the next lesson, streak and XP, practice tiles and a course roadmap. First-time visitors get a welcome and the language picker |
| `#/learn` | **Learn**: the course path, units with winding lesson nodes. `?unit=family` scrolls to a unit |
| `#/lesson/:id` | **Lesson** (full screen): explanation cards, then exercises, with a feedback bar after each answer. Mistakes come back at the end |
| `#/guide/:unit` | **Guidebook**: every explanation in a unit on one page |
| `#/review` | **Review** (full screen): due exercises from finished lessons, on a spaced-repetition schedule |
| `#/cards` | **Flashcards**: Anki-style decks (Again / Hard / Good / Easy), daily new-card limit, both directions, your own cards |
| `#/practice` | **Case trainer**: spaced-repetition drills on 71 nouns. Filter with `?topic=food` or `?word=bread` |
| `#/words`, `#/words/:id` | **Word library**: searchable, with every form and the three variants side by side |
| `#/settings` | Language, script, cases, backup, reset progress |

## The course

`src/course/` holds 16 units, 66 lessons and about 410 exercises, roughly 550 words and a complete set of beginner (A1) grammar topics:

0. **Abeceda** (optional “start here”): sounds and letters, č ć dž đ š ž, lj and nj, the 30-letter alphabet, Serbian Cyrillic
1. **Ja, ti, on**: personal pronouns
2. **Biti**: “to be”, short forms, dropping the pronoun
3. **Da i ne**: negatives, yes/no questions, question words, *Kako se zoveš?*
4. **Pozdravi**: greetings, “how are you?”, a taxi dialogue, useful phrases
5. **Glagoli**: *imati / nemati* and the three present-tense patterns (*-am, -im, -em*)
6. **Brojevi**: 0–100, age, nouns after numbers (*dva soka, pet kava*), prices
7. **Obitelj / porodica**: family, all the possessives, *lijep / lijepa / lijepo*
8. **Zanimanja**: jobs, workplaces and shops, the flower shop
9. **Odakle si?**: nationalities, people from cities, *iz* + country
10. **U kafiću**: food and drink, ordering, paying
11. **U gradu**: *u / na* + place, going somewhere, directions, transport
12. **Dani i godišnja doba**: days, today and tomorrow, telling the time, months, seasons
13. **Svijet oko nas**: colours, weather, the home
14. **Sport i slavni ljudi**: sports, *volim / igram*, famous people
15. **Padeži**: what cases are, leading into the case trainer

Units are put in order, and numbered, in `content.ts` (`ORDER`). The past and future tenses are the natural next step (A2).

Every lesson opens with an explanation card, then mixes multiple choice, fill the gap, typing, sentence building and matching pairs. Vocabulary lessons are generated from word lists (`vocabulary.ts`). Six reading lessons (`reading.ts`) pair a short text with comprehension questions and a writing task: the text is checked for required elements (accepting either script and missing accents) and an example answer is shown. Wherever the variants differ, the content gives each form (`v('Bok!', 'Zdravo!', 'Zdravo!')`). Tests check that every exercise is answerable, and every example answer passes its own checks, in all three variants.

### Practice

- **Review**: when a lesson is finished, each exercise starts a spaced-repetition schedule (SM-2) based on the first attempt (`course/review.ts`).
- **Flashcards**: about 540 cards built from every table in the course, the noun library and your own cards. Anki-style grading with interval previews, a daily new-card limit and deck selection (`course/flashcards.ts`).
- **Backup**: progress is in `localStorage`; Settings can download it as JSON and restore it on another device.

## How it works

The interesting part is `src/engine/`, plain TypeScript with no React imports and full tests.

| Module | What it does |
| --- | --- |
| `declension.ts` | Rule-based declension for masculine, feminine (-a) and neuter (-o/-e) nouns: animate accusative, fleeting *a* (*pas → psa*), `-ov-/-ev-` plurals, sibilarization (*majka → majci*, *momci*), vocative palatalization (*momče*), soft stems (*prijateljem*). Irregulars are handled with explicit `stem`, `plInfix`, `genPl` and `overrides` fields. |
| `transliterate.ts` | Latin ⇄ Serbian Cyrillic, including the `lj / nj / dž` digraphs, capitalisation (*Ljubav* vs *LJUBAV*) and a small exceptions list for `n+j` words like *injekcija*. |
| `srs.ts` | SM-2 scheduling plus a "next card" picker (due first, then unseen). |
| `course/progress.ts` | Lesson unlocking, XP and day streaks (pure functions, tested). |
| `answer.ts` | Grades typed answers. Accepts Latin or Cyrillic input, and treats missing diacritics (č ć đ š ž) as "almost" rather than wrong. |

### Vocabulary and topics

`src/data/vocab.ts` holds the words, grouped by topic (family, people & jobs, nationalities, places, days & seasons, food & drink, nature, things, sport). The case trainer can filter by topic and by case. Much of the starter list comes from a Croatian beginner course (family, professions, nationalities, shops, flowers, seasons).

### Design system

- `src/theme.ts` holds every colour decision in one commented file: the brand colour, one colour per section (Learn, Review, Flashcards, Case trainer, Words), the course “journey” gradient that gives each unit its colour, and the colours with a fixed meaning (green correct, red wrong, orange streak, gold XP).
- `src/components/ui.tsx` holds the shared building blocks: buttons (`button(kind, size)`), cards, section labels, form fields, progress bars, page headers and icons. Pages use these rather than repeating class lists.

### Handling the variants

Each vocabulary entry (`src/data/vocab.ts`) is Croatian by default, with optional `bs` and `sr` overrides where the words differ (*kruh / hljeb / hleb*, *mlijeko / mleko*, *kazalište / pozorište*). The same declension rules run on whichever lemma is chosen. Progress is keyed by a variant-independent id, so it carries over when you switch.

## Known limits

- **Content needs review by a native speaker.** The rules are tested, but the declension library is still small (71 nouns).
- Not yet covered: feminine i-stems (*stvar, ljubav*), neuter *-me* stems (*ime → imena*), adjectives, and irregular plurals (*čovjek → ljudi*).
- Masculine nouns ending in a consonant cluster need `genPl` set by hand (*student → studenata*).
- Bosnian and Serbian reuse the Croatian entry unless they have their own, so check any word not marked with a `bs`/`sr` form. Nouns in *-ar* (*poštar*, *konobar*) are left out until their vocative is verified.
- The vocative is only practised for animate nouns.

## Ideas for next steps

- Adjective agreement and verb conjugation drills
- Native-speaker audio per variant
- More paradigms and a bigger, frequency-ranked word list
- Past and future tenses (A2)
