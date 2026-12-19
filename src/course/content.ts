import { ALPHABET_UNIT } from './alphabet'
import {
  ADJECTIVES_LESSON, FAMILY_MORE_STEPS, FLOWERS_LESSON, JOBS_MORE_LESSON, JOBS_PLACES_LESSON,
  NATIONALITIES_MORE_LESSON, SPORT_UNIT, TAXI_LESSON, TIME_UNIT,
} from './more'
import { CAFE_UNIT, NUMBERS_UNIT, TOWN_UNIT } from './everyday'
import { v, type Lesson, type Unit, type UnitColor } from './types'
import { POSSESSIVES_LESSON, QUESTION_WORDS_LESSON, VERBS_UNIT } from './verbs'
import { CLOCK_LESSON, MONTHS_LESSON, WORLD_UNIT } from './world'
import { READING_CAFE, READING_DAY, READING_FAMILY, READING_POSTCARD, READING_TOWN, READING_WEEK } from './reading'
import { ADJECTIVES, ANIMALS, BODY, CLOTHES, COMMON_VERBS, FOOD_MORE, PLACES, TIME_WORDS } from './vocabulary'

/*
 * The course. Content is written in Latin script; Serbian Cyrillic is
 * produced by transliteration at display time. Where the variants differ,
 * v(hr, bs, sr) gives each form.
 */

const pevacica = v('pjevačica', 'pjevačica', 'pevačica')
const lekar = v('liječnik', 'ljekar', 'lekar')
const lekarka = v('liječnica', 'ljekarka', 'lekarka')
const staZanimanje = v('Što si po zanimanju?', 'Šta si po zanimanju?', 'Šta si po zanimanju?')
const jest = v('Da, jest.', 'Da, jeste.', 'Da, jeste.')
const zdravo = v('Bok!', 'Zdravo!', 'Zdravo!')
const vecer = v('Dobra večer!', 'Dobra večer!', 'Dobro veče!')
const kci = v('kći', 'kćerka', 'ćerka')
const obitelj = v('obitelj', 'porodica', 'porodica')

const UNITS: Unit[] = [
  ALPHABET_UNIT,

  // ───────────────────────────── 1 ─────────────────────────────
  {
    id: 'pronouns',
    number: 1,
    native: 'Ja, ti, on',
    title: 'Personal pronouns',
    description: 'I, you, he, she, we, they: the words every sentence starts with.',
    color: 'teal',
    lessons: [
      {
        id: 'pronouns-1',
        title: 'I, you, he, she',
        description: 'The singular pronouns',
        steps: [
          {
            kind: 'teach',
            title: 'Talking about one person',
            body: {
              hr: 'Personal pronouns are called *osobne zamjenice* or *lične zamjenice* in Croatian. Here are the singular ones. They are the same in Croatian, Bosnian and Serbian.',
              bs: 'Personal pronouns are called *lične zamjenice* in Bosnian. Here are the singular ones. They are the same in Croatian, Bosnian and Serbian.',
              sr: 'Personal pronouns are called *lične zamenice* in Serbian. Here are the singular ones. They are the same in Croatian, Bosnian and Serbian.',
            },
            table: {
              head: ['Pronoun', 'Meaning'],
              rows: [
                ['ja', 'I'],
                ['ti', 'you (one person, informal)'],
                ['on', 'he'],
                ['ona', 'she'],
                ['ono', 'it'],
              ],
            },
            tip: 'Use *ti* with friends, family and children. You will meet the polite form in the next lesson. Note: “it” is only *ono* for neuter nouns; a masculine thing is *on*, a feminine thing *ona*.',
          },
          { kind: 'choice', prompt: 'What does this mean?', target: 'ja', options: ['I', 'you', 'he'], answer: 0, lang: 'en' },
          { kind: 'choice', prompt: 'How do you say “she”?', options: ['on', 'ona', 'ono'], answer: 1, lang: 'target' },
          {
            kind: 'match',
            pairs: [
              ['ja', 'I'],
              ['ti', 'you'],
              ['on', 'he'],
              ['ona', 'she'],
            ],
          },
          { kind: 'choice', prompt: 'What does this mean?', target: 'on', options: ['she', 'it', 'he'], answer: 2, lang: 'en' },
          {
            kind: 'choice',
            prompt: 'Which word means “it”?',
            options: ['ona', 'ono', 'on'],
            answer: 1,
            lang: 'target',
            explain: '*ono* is for neuter nouns, like *selo* (village). Careful: “it” for a masculine thing is *on* (*grad* → *on*), and for a feminine thing *ona* (*kuća* → *ona*).',
          },
          { kind: 'type', prompt: 'Write “you” in {lang} (to a friend)', answers: ['ti'] },
          { kind: 'type', prompt: 'Write “I” in {lang}', answers: ['ja'] },
        ],
      },
      {
        id: 'pronouns-2',
        title: 'We, you, they',
        description: 'The plural and polite pronouns',
        steps: [
          {
            kind: 'teach',
            title: 'Talking about more than one',
            table: {
              head: ['Pronoun', 'Meaning'],
              rows: [
                ['mi', 'we'],
                ['vi', 'you (several people, or polite)'],
                ['oni', 'they (men, or a mixed group)'],
                ['one', 'they (women only)'],
                ['ona', 'they (neuter things)'],
              ],
            },
            tip: 'There are three words for “they”. A group with at least one man is *oni*. Only women: *one*.',
          },
          {
            kind: 'teach',
            title: 'Polite “you”',
            body: 'Use *vi* to be polite to one person: a stranger, a shopkeeper, a teacher or anyone older. In letters it is often written *Vi*, with a capital.',
          },
          { kind: 'choice', prompt: 'What does this mean?', target: 'mi', options: ['me', 'we', 'you'], answer: 1, lang: 'en' },
          {
            kind: 'choice',
            prompt: 'Marko and Ana are…',
            options: ['oni', 'one', 'ona'],
            answer: 0,
            lang: 'target',
            explain: 'A mixed group of men and women takes *oni*.',
          },
          { kind: 'choice', prompt: 'Ana and Marija are…', options: ['oni', 'one', 'mi'], answer: 1, lang: 'target' },
          {
            kind: 'choice',
            prompt: 'You ask a stranger for directions. Which “you”?',
            options: ['ti', 'vi'],
            answer: 1,
            lang: 'target',
            explain: 'Strangers get the polite *vi*.',
          },
          {
            kind: 'match',
            pairs: [
              ['mi', 'we'],
              ['vi', 'you (plural)'],
              ['oni', 'they (m)'],
              ['one', 'they (f)'],
            ],
          },
          { kind: 'type', prompt: 'Write “we” in {lang}', answers: ['mi'] },
        ],
      },
      {
        id: 'pronouns-3',
        title: 'Who is who?',
        description: 'Review all ten pronouns',
        steps: [
          {
            kind: 'teach',
            title: 'Quick recap',
            body: 'Each singular pronoun next to its plural.',
            table: {
              head: ['Singular · plural', 'Meaning'],
              rows: [
                ['ja · mi', 'I · we'],
                ['ti · vi', 'you · you (plural or polite)'],
                ['on · oni', 'he · they (men or mixed)'],
                ['ona · one', 'she · they (women)'],
                ['ono · ona', 'it · they (neuter)'],
              ],
            },
          },
          {
            kind: 'match',
            pairs: [
              ['ja', 'I'],
              ['ona', 'she'],
              ['mi', 'we'],
              ['vi', 'you (plural)'],
              ['one', 'they (f)'],
            ],
          },
          { kind: 'choice', prompt: 'Talking to your little brother. Which “you”?', options: ['ti', 'vi'], answer: 0, lang: 'target' },
          { kind: 'choice', prompt: 'Talking to your professor. Which “you”?', options: ['ti', 'vi'], answer: 1, lang: 'target' },
          { kind: 'choice', prompt: 'What does this mean?', target: 'oni', options: ['he', 'they', 'we'], answer: 1, lang: 'en' },
          { kind: 'type', prompt: 'Write “she” in {lang}', answers: ['ona'] },
          { kind: 'type', prompt: 'Write “they” in {lang} (a group of women)', answers: ['one'] },
          { kind: 'type', prompt: 'Write “he” in {lang}', answers: ['on'] },
        ],
      },
    ],
  },

  // ───────────────────────────── 2 ─────────────────────────────
  {
    id: 'biti',
    number: 2,
    native: 'Biti',
    title: 'To be',
    description: 'I am, you are, she is: your first verb.',
    color: 'coral',
    lessons: [
      {
        id: 'biti-1',
        title: 'I am, you are',
        description: 'Singular forms of “to be”',
        steps: [
          {
            kind: 'teach',
            title: 'The verb “to be”',
            body: '*Biti* means “to be”. Each pronoun has its own short form.',
            table: {
              head: ['Short form', 'Meaning'],
              rows: [
                ['ja sam', 'I am'],
                ['ti si', 'you are'],
                ['on je', 'he is'],
                ['ona je', 'she is'],
                ['ono je', 'it is'],
              ],
            },
            tip: '*Ja sam Ana.* = I am Ana. *On je Ivan.* = He is Ivan.',
          },
          { kind: 'fill', before: 'Ja', after: 'Ana.', options: ['sam', 'si', 'je'], answer: 0, translation: 'I am Ana.' },
          { kind: 'fill', before: 'Ti', after: 'Marko.', options: ['je', 'si', 'sam'], answer: 1, translation: 'You are Marko.' },
          { kind: 'fill', before: 'On', after: 'Ivan.', options: ['sam', 'si', 'je'], answer: 2, translation: 'He is Ivan.' },
          {
            kind: 'match',
            pairs: [
              ['ja sam', 'I am'],
              ['ti si', 'you are'],
              ['ona je', 'she is'],
            ],
          },
          { kind: 'build', english: 'I am Ivan.', answers: ['Ja sam Ivan.'], extra: ['si', 'je'] },
          { kind: 'type', prompt: 'Fill the gap: “She is Anita.”', target: 'Ona ___ Anita.', answers: ['je'] },
        ],
      },
      {
        id: 'biti-2',
        title: 'We are, they are',
        description: 'Plural forms of “to be”',
        steps: [
          {
            kind: 'teach',
            title: 'Plural forms',
            table: {
              head: ['Short form', 'Meaning'],
              rows: [
                ['mi smo', 'we are'],
                ['vi ste', 'you are (plural or polite)'],
                ['oni su', 'they are'],
                ['one su', 'they are (women)'],
                ['ona su', 'they are (neuter)'],
              ],
            },
            tip: '*Mi smo studenti.* = We are students. *One su sestre.* = They are sisters.',
          },
          { kind: 'fill', before: 'Mi', after: 'studenti.', options: ['ste', 'smo', 'su'], answer: 1, translation: 'We are students.' },
          { kind: 'fill', before: 'One', after: 'sestre.', options: ['su', 'smo', 'je'], answer: 0, translation: 'They are sisters.' },
          { kind: 'fill', before: 'Vi', after: 'Ana i Marko.', options: ['si', 'su', 'ste'], answer: 2, translation: 'You are Ana and Marko.' },
          {
            kind: 'match',
            pairs: [
              ['mi smo', 'we are'],
              ['vi ste', 'you are (pl)'],
              ['oni su', 'they are'],
              ['ja sam', 'I am'],
            ],
          },
          { kind: 'build', english: 'We are students.', answers: ['Mi smo studenti.'], extra: ['su', 'ste'] },
          { kind: 'build', english: 'They are sisters.', answers: ['One su sestre.', 'Oni su sestre.'], extra: ['smo', 'je'] },
          { kind: 'type', prompt: 'Fill the gap: “You are friends.”', target: 'Vi ___ prijatelji.', answers: ['ste'] },
        ],
      },
      {
        id: 'biti-3',
        title: 'Student sam',
        description: 'Dropping the pronoun',
        steps: [
          {
            kind: 'teach',
            title: 'You can drop the pronoun',
            body: 'The verb already shows who you mean, so the pronoun is often left out. *Ja sam student* and *Student sam* both mean “I am a student”.',
            tip: 'The short forms *sam, si, je…* can never start a sentence. Say *Student sam*, never “Sam student”.',
          },
          {
            kind: 'choice',
            prompt: 'Which sentence is correct?',
            options: ['Sam student.', 'Student sam.'],
            answer: 1,
            lang: 'target',
            explain: 'The short form comes second: *Student sam.*',
          },
          {
            kind: 'choice',
            prompt: 'What does this mean?',
            target: 'Studenti smo.',
            options: ['They are students.', 'We are students.', 'You are students.'],
            answer: 1,
            lang: 'en',
          },
          { kind: 'build', english: 'I am a student.', answers: ['Student sam.', 'Ja sam student.'], extra: ['si', 'je'] },
          { kind: 'build', english: 'You are a friend.', answers: ['Ti si prijatelj.', 'Prijatelj si.'], extra: ['smo', 'je'] },
          { kind: 'type', prompt: 'Translate, without the pronoun: “We are friends.”', answers: ['Prijatelji smo.'] },
        ],
      },
    ],
  },

  // ───────────────────────────── 3 ─────────────────────────────
  {
    id: 'questions',
    number: 3,
    native: 'Da i ne',
    title: 'Yes, no and questions',
    description: 'Say what you are not, and ask simple questions.',
    color: 'violet',
    lessons: [
      {
        id: 'questions-1',
        title: 'I am not',
        description: 'The negative of “to be”',
        steps: [
          {
            kind: 'teach',
            title: 'Saying “not”',
            body: 'The negative forms are single words. Unlike *sam, si, je*, they can stand anywhere, even first.',
            table: {
              head: ['Negative', 'Meaning'],
              rows: [
                ['ja nisam', 'I am not'],
                ['ti nisi', 'you are not'],
                ['on / ona nije', 'he / she is not'],
                ['mi nismo', 'we are not'],
                ['vi niste', 'you are not'],
                ['oni / one nisu', 'they are not'],
              ],
            },
            tip: '*Ja nisam student.* = I am not a student. *Ona nije mama.* = She is not a mum.',
          },
          { kind: 'fill', before: 'Ja', after: 'student.', options: ['nisam', 'nije', 'nisi'], answer: 0, translation: 'I am not a student.' },
          { kind: 'fill', before: 'Ona', after: 'mama.', options: ['nismo', 'nije', 'niste'], answer: 1, translation: 'She is not a mum.' },
          { kind: 'fill', before: 'Oni', after: 'prijatelji.', options: ['nisu', 'nismo', 'nije'], answer: 0, translation: 'They are not friends.' },
          {
            kind: 'match',
            pairs: [
              ['nisam', 'I am not'],
              ['nije', 'he is not'],
              ['nismo', 'we are not'],
              ['nisu', 'they are not'],
            ],
          },
          { kind: 'build', english: 'You are not Ivan.', answers: ['Ti nisi Ivan.', 'Nisi Ivan.'], extra: ['si', 'nije'] },
          { kind: 'type', prompt: 'Fill the gap: “We are not sisters.”', target: 'Mi ___ sestre.', answers: ['nismo'] },
        ],
      },
      {
        id: 'questions-2',
        title: 'Are you…?',
        description: 'Yes/no questions and short answers',
        steps: [
          {
            kind: 'teach',
            title: 'The long forms',
            body: '“To be” also has long forms. They are used in questions and in short answers.',
            table: {
              head: ['Long form', 'Meaning'],
              rows: [
                ['jesam', 'I am'],
                ['jesi', 'you are'],
                [{ hr: 'jest', bs: 'jeste', sr: 'jeste' }, 'he / she / it is'],
                ['jesmo', 'we are'],
                ['jeste', 'you are'],
                ['jesu', 'they are'],
              ],
            },
          },
          {
            kind: 'teach',
            title: 'Asking a question',
            body: 'Put the long form first and add *li*. *Jesi li ti student?* = Are you a student? Answer with the long form: *Da, jesam.* (Yes, I am.) or *Ne, nisam.* (No, I am not.)',
            tip: 'For “is he…?” Croatian says *Je li on student?* Serbian and Bosnian usually say *Da li je on student?*',
          },
          {
            kind: 'choice',
            prompt: 'What does this mean?',
            target: 'Jesi li ti Hrvat?',
            options: ['You are a Croat.', 'Are you a Croat?', 'I am not a Croat.'],
            answer: 1,
            lang: 'en',
          },
          {
            kind: 'choice',
            prompt: 'You are a student. How do you answer?',
            target: 'Jesi li ti student?',
            options: ['Da, jesam.', 'Ne, nisam.', 'Da, jesi.'],
            answer: 0,
            lang: 'target',
          },
          {
            kind: 'choice',
            prompt: 'Ivan is not a doctor. How do you answer?',
            target: v('Je li Ivan liječnik?', 'Da li je Ivan ljekar?', 'Da li je Ivan lekar?'),
            options: [jest, 'Ne, nije.', 'Ne, nisam.'],
            answer: 1,
            lang: 'target',
          },
          {
            kind: 'build',
            english: 'Are you a student?',
            answers: ['Jesi li ti student?', 'Jesi li student?', 'Da li si ti student?', 'Da li si student?'],
            extra: ['je', 'sam'],
          },
          { kind: 'type', prompt: 'You are all students. Answer “yes”.', target: 'Jeste li vi studenti?', answers: ['Da, jesmo.', 'Jesmo.'] },
        ],
      },
    ],
  },

  // ───────────────────────────── 4 ─────────────────────────────
  {
    id: 'greetings',
    number: 4,
    native: 'Pozdravi',
    title: 'Hello and goodbye',
    description: 'Greetings for every time of day, and “how are you?”.',
    color: 'amber',
    lessons: [
      {
        id: 'greetings-1',
        title: 'Hello!',
        description: 'Greetings through the day',
        steps: [
          {
            kind: 'teach',
            title: 'Greetings',
            table: {
              rows: [
                ['Dobro jutro!', 'Good morning!'],
                ['Dobar dan!', 'Good day! (the all-purpose hello)'],
                [vecer, 'Good evening!'],
                ['Laku noć!', 'Good night!'],
                [zdravo, 'Hi! (informal)'],
                ['Doviđenja!', 'Goodbye!'],
              ],
            },
            tip: {
              hr: '*Dobar dan* works almost any time from late morning to evening, with anyone. For “hi”, you will also hear *Bog!*, especially in Zagreb.',
              bs: '*Dobar dan* works almost any time from late morning to evening, with anyone.',
              sr: '*Dobar dan* works almost any time from late morning to evening, with anyone.',
            },
          },
          { kind: 'choice', prompt: 'It is 8 a.m. What do you say?', options: ['Dobro jutro!', 'Laku noć!', vecer], answer: 0, lang: 'target' },
          { kind: 'choice', prompt: 'You are going to bed. What do you say?', options: ['Dobar dan!', 'Laku noć!', 'Dobro jutro!'], answer: 1, lang: 'target' },
          {
            kind: 'match',
            pairs: [
              ['Dobro jutro!', 'Good morning!'],
              ['Dobar dan!', 'Good day!'],
              ['Laku noć!', 'Good night!'],
              ['Doviđenja!', 'Goodbye!'],
            ],
          },
          { kind: 'choice', prompt: 'How do you say “Hi!” to a friend?', options: [zdravo, 'Doviđenja!', 'Laku noć!'], answer: 0, lang: 'target' },
          { kind: 'type', prompt: 'Write “Good day!” in {lang}', answers: ['Dobar dan!'] },
        ],
      },
      {
        id: 'greetings-2',
        title: 'How are you?',
        description: 'Polite and informal small talk',
        steps: [
          {
            kind: 'teach',
            title: 'How are you?',
            table: {
              rows: [
                ['Kako si?', 'How are you? (to a friend)'],
                ['Kako ste?', 'How are you? (polite or plural)'],
                ['Dobro sam, hvala.', 'I am well, thanks.'],
                ['A ti?', 'And you?'],
                ['Hvala!', 'Thank you!'],
                ['Molim.', 'Please. / You are welcome.'],
              ],
            },
            tip: '*Kako si* uses *si* from *ti*; *Kako ste* uses *ste* from *vi*. The ti/vi choice from Unit 1 carries through.',
          },
          { kind: 'choice', prompt: 'Ask your boss how she is.', options: ['Kako si?', 'Kako ste?'], answer: 1, lang: 'target' },
          {
            kind: 'choice',
            prompt: 'What does this mean?',
            target: 'Dobro sam, hvala.',
            options: ['Good morning, thanks.', 'I am well, thanks.', 'You are welcome.'],
            answer: 1,
            lang: 'en',
          },
          {
            kind: 'match',
            pairs: [
              ['Hvala!', 'Thank you!'],
              ['Kako si?', 'How are you?'],
              ['A ti?', 'And you?'],
              ['Molim.', 'You are welcome.'],
            ],
          },
          { kind: 'build', english: 'I am well, thank you.', answers: ['Dobro sam, hvala.', 'Dobro sam hvala'], extra: ['si', 'ste'] },
          { kind: 'type', prompt: 'Write “Thank you!” in {lang}', answers: ['Hvala!'] },
        ],
      },
      TAXI_LESSON,
    ],
  },

  // ───────────────────────────── 5 ─────────────────────────────
  {
    id: 'family',
    number: 5,
    native: obitelj,
    title: 'Family',
    description: 'Mum, dad, brother, sister, and “this is my…”.',
    color: 'sky',
    lessons: [
      {
        id: 'family-1',
        title: 'My family',
        description: 'Family words',
        steps: [
          {
            kind: 'teach',
            title: 'Family',
            table: {
              rows: [
                ['mama / majka', 'mum / mother'],
                ['tata / otac', 'dad / father'],
                ['brat', 'brother'],
                ['sestra', 'sister'],
                ['sin', 'son'],
                [kci, 'daughter'],
              ],
            },
            tip: '*Mama* and *tata* are everyday words; *majka* and *otac* are more formal.',
          },
          { kind: 'choice', prompt: 'What does this mean?', target: 'sestra', options: ['sister', 'son', 'aunt'], answer: 0, lang: 'en' },
          { kind: 'choice', prompt: 'How do you say “brother”?', options: ['sin', 'brat', 'otac'], answer: 1, lang: 'target' },
          {
            kind: 'match',
            pairs: [
              ['brat', 'brother'],
              ['sestra', 'sister'],
              ['sin', 'son'],
              [kci, 'daughter'],
            ],
          },
          ...FAMILY_MORE_STEPS,
          { kind: 'type', prompt: 'Write “dad” in {lang} (informal)', answers: ['tata'] },
          { kind: 'type', prompt: 'Write “mum” in {lang} (informal)', answers: ['mama'] },
        ],
      },
      {
        id: 'family-2',
        title: 'This is my…',
        description: 'Introducing people',
        steps: [
          {
            kind: 'teach',
            title: '“This is my…”',
            body: '*Ovo je…* means “this is…”. “My” changes with the noun’s gender: *moj* for masculine, *moja* for feminine.',
            table: {
              rows: [
                ['Ovo je moj brat.', 'This is my brother.'],
                ['Ovo je moja sestra.', 'This is my sister.'],
                ['Ovo je moj tata.', 'This is my dad.'],
                ['Ovo je moja mama.', 'This is my mum.'],
              ],
            },
            tip: 'Most nouns ending in *-a* are feminine. *Tata* is an exception: it is masculine, so *moj tata*.',
          },
          { kind: 'fill', before: 'Ovo je', after: 'sestra.', options: ['moj', 'moja'], answer: 1, translation: 'This is my sister.' },
          { kind: 'fill', before: 'Ovo je', after: 'brat.', options: ['moj', 'moja'], answer: 0, translation: 'This is my brother.' },
          {
            kind: 'fill',
            before: 'Ovo je',
            after: 'tata.',
            options: ['moj', 'moja'],
            answer: 0,
            translation: 'This is my dad.',
            explain: '*Tata* ends in -a but is masculine, so it takes *moj*.',
          },
          { kind: 'build', english: 'This is my mum.', answers: ['Ovo je moja mama.'], extra: ['moj', 'sam'] },
          { kind: 'build', english: 'He is my brother.', answers: ['On je moj brat.'], extra: ['moja', 'si'] },
          { kind: 'type', prompt: 'Translate: “This is my son.”', answers: ['Ovo je moj sin.'] },
        ],
      },
      ADJECTIVES_LESSON,
    ],
  },

  // ───────────────────────────── 6 ─────────────────────────────
  {
    id: 'jobs',
    number: 6,
    native: 'Zanimanja',
    title: 'Jobs',
    description: 'Say what you do, with masculine and feminine job titles.',
    color: 'emerald',
    lessons: [
      {
        id: 'jobs-1',
        title: 'He is a teacher, she is a teacher',
        description: 'Masculine and feminine job titles',
        steps: [
          {
            kind: 'teach',
            title: 'Jobs come in pairs',
            body: 'Most job titles have a masculine and a feminine form. The feminine usually ends in *-ica* or *-ka*.',
            table: {
              head: ['Masculine / feminine', 'Meaning'],
              rows: [
                ['učitelj / učiteljica', 'teacher'],
                ['konobar / konobarica', 'waiter / waitress'],
                [v('pjevač / pjevačica', 'pjevač / pjevačica', 'pevač / pevačica'), 'singer'],
                ['glumac / glumica', 'actor / actress'],
                [v('liječnik / liječnica', 'ljekar / ljekarka', 'lekar / lekarka'), 'doctor'],
              ],
            },
          },
          { kind: 'choice', prompt: 'Ana is a teacher.', options: ['Ana je učitelj.', 'Ana je učiteljica.'], answer: 1, lang: 'target' },
          { kind: 'choice', prompt: 'Marko is a singer.', options: [v('Marko je pjevač.', 'Marko je pjevač.', 'Marko je pevač.'), v('Marko je pjevačica.', 'Marko je pjevačica.', 'Marko je pevačica.')], answer: 0, lang: 'target' },
          {
            kind: 'match',
            pairs: [
              ['konobar', 'waiter'],
              ['glumica', 'actress'],
              [lekar, 'doctor (m)'],
              [pevacica, 'singer (f)'],
            ],
          },
          {
            kind: 'choice',
            prompt: 'Which is the feminine of *glumac*?',
            options: ['glumka', 'glumica', 'glumačica'],
            answer: 1,
            lang: 'target',
          },
          { kind: 'type', prompt: 'Type the feminine of *konobar*', answers: ['konobarica'] },
          { kind: 'type', prompt: 'Type “doctor” (a woman)', answers: [lekarka, 'doktorica', 'doktorka'] },
        ],
      },
      JOBS_MORE_LESSON,
      JOBS_PLACES_LESSON,
      FLOWERS_LESSON,
      {
        id: 'jobs-2',
        title: 'What do you do?',
        description: 'Asking about jobs',
        steps: [
          {
            kind: 'teach',
            title: 'Asking about jobs',
            table: {
              rows: [
                [staZanimanje, 'What do you do? (lit. what are you by profession)'],
                ['Ja sam konobar.', 'I am a waiter.'],
                ['Ona je glumica.', 'She is an actress.'],
              ],
            },
            tip: 'Croatian uses *što* for “what”; Serbian and Bosnian use *šta*.',
          },
          {
            kind: 'choice',
            prompt: 'What does this mean?',
            target: staZanimanje,
            options: ['Where are you from?', 'What do you do?', 'How are you?'],
            answer: 1,
            lang: 'en',
          },
          {
            kind: 'choice',
            prompt: 'Oliver is a singer, not an athlete. How do you answer?',
            target: v('Je li Oliver sportaš?', 'Da li je Oliver sportista?', 'Da li je Oliver sportista?'),
            options: [v('Ne, pjevač je.', 'Ne, pjevač je.', 'Ne, pevač je.'), jest, 'Ne, nisam.'],
            answer: 0,
            lang: 'target',
          },
          { kind: 'build', english: 'I am a waiter.', answers: ['Ja sam konobar.', 'Konobar sam.'], extra: ['je', 'konobarica'] },
          { kind: 'build', english: 'She is an actress.', answers: ['Ona je glumica.', 'Glumica je.'], extra: ['glumac', 'sam'] },
          { kind: 'build', english: 'What do you do?', answers: [staZanimanje], extra: ['je', 'sam'] },
          { kind: 'type', prompt: 'Translate: “He is a teacher.”', answers: ['On je učitelj.', 'Učitelj je.', 'On je nastavnik.'] },
        ],
      },
    ],
  },

  // ───────────────────────────── 7 ─────────────────────────────
  {
    id: 'nationalities',
    number: 7,
    native: 'Odakle si?',
    title: 'Where are you from?',
    description: 'Nationalities and countries.',
    color: 'rose',
    lessons: [
      {
        id: 'nationalities-1',
        title: 'I am American',
        description: 'Nationalities, masculine and feminine',
        steps: [
          {
            kind: 'teach',
            title: 'Nationalities',
            body: 'Like jobs, nationalities have a masculine and a feminine form. They are written with a capital letter.',
            table: {
              head: ['Masculine / feminine', 'Meaning'],
              rows: [
                ['Hrvat / Hrvatica', 'Croat'],
                ['Srbin / Srpkinja', 'Serb'],
                ['Bosanac / Bosanka', 'Bosnian'],
                ['Amerikanac / Amerikanka', 'American'],
                ['Englez / Engleskinja', 'English'],
                ['Kanađanin / Kanađanka', 'Canadian'],
              ],
            },
          },
          { kind: 'choice', prompt: 'Dylan is American.', options: ['Dylan je Amerikanac.', 'Dylan je Amerikanka.'], answer: 0, lang: 'target' },
          { kind: 'choice', prompt: 'Ana is Croatian.', options: ['Ana je Hrvat.', 'Ana je Hrvatica.'], answer: 1, lang: 'target' },
          {
            kind: 'match',
            pairs: [
              ['Amerikanka', 'American (f)'],
              ['Englez', 'Englishman'],
              ['Srbin', 'Serb (m)'],
              ['Bosanka', 'Bosnian (f)'],
            ],
          },
          { kind: 'build', english: 'Marko is Bosnian.', answers: ['Marko je Bosanac.'], extra: ['Bosanka', 'sam'] },
          { kind: 'type', prompt: 'Type “Canadian” (a woman)', answers: ['Kanađanka'] },
        ],
      },
      NATIONALITIES_MORE_LESSON,
      {
        id: 'nationalities-2',
        title: 'Where are you from?',
        description: '“iz” + a country',
        steps: [
          {
            kind: 'teach',
            title: 'Where are you from?',
            body: '*Odakle si?* means “Where are you from?” Answer with *iz* (from) plus the country. After *iz*, a country ending in *-a* changes to *-e*.',
            table: {
              head: ['Country', 'From…'],
              rows: [
                ['Hrvatska', 'iz Hrvatske'],
                ['Srbija', 'iz Srbije'],
                ['Bosna', 'iz Bosne'],
                ['Amerika', 'iz Amerike'],
                ['Kanada', 'iz Kanade'],
              ],
            },
            tip: 'That ending change is a noun case: the genitive. The last unit explains cases properly.',
          },
          {
            kind: 'choice',
            prompt: 'What does this mean?',
            target: 'Odakle si?',
            options: ['Who are you?', 'Where are you from?', 'How are you?'],
            answer: 1,
            lang: 'en',
          },
          { kind: 'fill', before: 'Ja sam iz', after: '.', options: ['Amerika', 'Amerike'], answer: 1, translation: 'I am from America.' },
          { kind: 'fill', before: 'Ana je iz', after: '.', options: ['Hrvatske', 'Hrvatska'], answer: 0, translation: 'Ana is from Croatia.' },
          { kind: 'build', english: 'I am from Canada.', answers: ['Ja sam iz Kanade.', 'Iz Kanade sam.'], extra: ['Kanada', 'je'] },
          { kind: 'type', prompt: 'Fill the gap: “Marko is from Serbia.”', target: 'Marko je iz ___.', answers: ['Srbije'] },
        ],
      },
    ],
  },

  TIME_UNIT,
  SPORT_UNIT,

  // ───────────────────────────── 8 ─────────────────────────────
  {
    id: 'cases',
    number: 10,
    native: 'Padeži',
    title: 'Noun cases',
    description: 'Why nouns change their endings, then practise all seven cases.',
    color: 'slate',
    lessons: [
      {
        id: 'cases-1',
        title: 'What is a case?',
        description: 'One word, seven forms',
        steps: [
          {
            kind: 'teach',
            title: 'Nouns change their endings',
            body: 'A noun’s ending shows its job in the sentence. Each job is a *padež* (case). There are seven. Here is *žena* (woman):',
            table: {
              rows: [
                ['Žena spava.', 'Nominative: the subject. The woman sleeps.'],
                ['Nema žene.', 'Genitive: of, from, without. There is no woman.'],
                ['Dajem knjigu ženi.', 'Dative: to, for. I give the book to the woman.'],
                ['Vidim ženu.', 'Accusative: the object. I see the woman.'],
                ['Ženo!', 'Vocative: calling someone. Woman! (can sound rude to a stranger)'],
                ['Govorim o ženi.', 'Locative: about, in, on. I talk about the woman.'],
                ['Idem sa ženom.', 'Instrumental: with, by. I go with the woman.'],
              ],
            },
            tip: 'You have already used several: *iz Hrvatske* (genitive), *u pošti* (locative), *volim košarku* (accusative).',
          },
          {
            kind: 'choice',
            prompt: 'In *Vidim ženu* (I see the woman), which case is *ženu*?',
            options: ['Nominative', 'Accusative', 'Dative'],
            answer: 1,
            lang: 'en',
          },
          {
            kind: 'choice',
            prompt: 'In *Idem sa ženom* (I go with the woman), which case is *ženom*?',
            options: ['Instrumental', 'Locative', 'Genitive'],
            answer: 0,
            lang: 'en',
          },
          {
            kind: 'fill',
            before: 'Vidim',
            after: '.',
            options: ['žena', 'ženu', 'ženom'],
            answer: 1,
            translation: 'I see the woman.',
          },
          {
            kind: 'fill',
            before: 'Govorim o',
            after: '.',
            options: ['ženi', 'žene', 'ženo'],
            answer: 0,
            translation: 'I am talking about the woman.',
          },
        ],
      },
    ],
  },
]

// ───────────── assembling the course ─────────────

/** Teaching order of the units, and the colour each one gets on the path. */
const ORDER: Array<[string, UnitColor]> = [
  ['alphabet', 'indigo'],
  ['pronouns', 'teal'],
  ['biti', 'coral'],
  ['questions', 'violet'],
  ['greetings', 'amber'],
  ['verbs', 'sky'],
  ['numbers', 'fuchsia'],
  ['family', 'rose'],
  ['jobs', 'emerald'],
  ['nationalities', 'indigo'],
  ['cafe', 'coral'],
  ['town', 'teal'],
  ['time', 'cyan'],
  ['world', 'violet'],
  ['sport', 'amber'],
  ['cases', 'slate'],
]

/** Lessons added to existing units: [unit id, insert before this lesson id (or null for the end), lesson]. */
const EXTRA_LESSONS: Array<[string, string | null, Lesson]> = [
  ['questions', null, QUESTION_WORDS_LESSON],
  ['family', 'family-3', POSSESSIVES_LESSON],
  ['time', 'time-3', CLOCK_LESSON],
  ['time', 'time-3', MONTHS_LESSON],
  // Vocabulary, then reading and writing, at the end of their units.
  ['verbs', null, COMMON_VERBS],
  ['verbs', null, READING_DAY],
  ['family', null, READING_FAMILY],
  ['cafe', null, FOOD_MORE],
  ['cafe', null, CLOTHES],
  ['cafe', null, READING_CAFE],
  ['town', null, PLACES],
  ['town', null, READING_TOWN],
  ['time', null, TIME_WORDS],
  ['time', null, READING_WEEK],
  ['world', null, ADJECTIVES],
  ['world', null, BODY],
  ['world', null, ANIMALS],
  ['world', null, READING_POSTCARD],
]

function assemble(): Unit[] {
  const byId = new Map([...UNITS, VERBS_UNIT, NUMBERS_UNIT, CAFE_UNIT, TOWN_UNIT, WORLD_UNIT].map((u) => [u.id, u]))
  let number = 0
  return ORDER.map(([id, color]) => {
    const unit = byId.get(id)
    if (!unit) throw new Error(`Unknown unit ${id}`)
    const lessons = [...unit.lessons]
    for (const [unitId, before, lesson] of EXTRA_LESSONS) {
      if (unitId !== id) continue
      const at = before ? lessons.findIndex((l) => l.id === before) : -1
      lessons.splice(at === -1 ? lessons.length : at, 0, lesson)
    }
    return { ...unit, color, lessons, number: unit.optional ? 0 : ++number }
  })
}

export const COURSE: Unit[] = assemble()
