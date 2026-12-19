import { v, type Lesson } from './types'

/*
 * Reading and writing lessons: a short text with comprehension questions,
 * then a writing task checked for its required elements.
 *
 * Writing-check patterns run on lower-case Latin text with diacritics removed
 * (č ć → c, š → s, ž → z, đ → dj, dž → dz), so they accept any script and
 * missing accents. Every variant's model answer must pass its own checks
 * (enforced by a test).
 */

/** Common present-tense verbs, for checking that a text says what someone does. */
const VERB = '\\b(pijem|citam|gledam|slusam|ucim|radim|idem|jedem|pisem|igram|volim|zivim|imam|spavam|kuham|kuvam|putujem|plivam|setam|trcim|rucam)\\b'

export const READING_DAY: Lesson = {
  id: 'read-day',
  title: 'Reading: Ana’s day',
  description: 'Read, answer, then write about yourself',
  steps: [
    {
      kind: 'teach',
      title: 'Before you read',
      body: 'Ana describes her day. These words are new:',
      table: {
        rows: [
          [v('ujutro', 'ujutro', 'ujutru'), 'in the morning'],
          ['onda', 'then'],
          ['fakultet', 'university'],
          [v('navečer', 'navečer', 'uveče'), 'in the evening'],
          ['ili', 'or'],
          [v('talijanski', 'italijanski', 'italijanski'), 'Italian (the language)'],
        ],
      },
    },
    ...(
      [
        ['Where does Ana live?', [v('In Zagreb', 'In Sarajevo', 'In Belgrade'), 'In London', 'In a village'], 0],
        ['What does she drink in the morning?', ['Tea', 'Coffee', 'Juice'], 1],
        ['What does Ana do?', ['She is a teacher', 'She is a singer', 'She is a student'], 2],
        ['What does she do in the evening?', ['She goes to university', 'She watches a film or listens to music', 'She reads a book'], 1],
      ] as const
    ).map(([prompt, options, answer]) => ({
      kind: 'choice' as const,
      passage: v(
        'Zovem se Ana. Ja sam studentica i živim u Zagrebu. Ujutro pijem kavu i čitam knjigu. Onda idem na fakultet. Učim engleski i talijanski. Navečer gledam film ili slušam glazbu. Moj grad je lijep!',
        'Zovem se Ana. Ja sam studentica i živim u Sarajevu. Ujutro pijem kahvu i čitam knjigu. Onda idem na fakultet. Učim engleski i italijanski. Navečer gledam film ili slušam muziku. Moj grad je lijep!',
        'Zovem se Ana. Ja sam studentkinja i živim u Beogradu. Ujutru pijem kafu i čitam knjigu. Onda idem na fakultet. Učim engleski i italijanski. Uveče gledam film ili slušam muziku. Moj grad je lep!',
      ),
      prompt,
      options: [...options],
      answer,
      lang: 'en' as const,
    })),
    {
      kind: 'write',
      prompt: 'Now write about yourself: your name, where you live, and something you do every day.',
      hint: 'Use Ana’s text as a model: *Zovem se…*, *Živim u…*, *Ujutro pijem…*',
      checks: [
        { label: 'your name', pattern: '\\b(zovem se|ja sam|ime mi je)\\b' },
        { label: 'where you live', pattern: '\\bzivim\\b' },
        { label: 'something you do', pattern: '\\b(pijem|citam|gledam|slusam|ucim|radim|idem|jedem|pisem|igram|volim)\\b' },
      ],
      minWords: 10,
      model: v(
        'Zovem se Dylan. Ja sam student i živim u Bostonu. Ujutro pijem kavu. Onda idem na posao. Navečer učim hrvatski.',
        'Zovem se Dylan. Ja sam student i živim u Bostonu. Ujutro pijem kahvu. Onda idem na posao. Navečer učim bosanski.',
        'Zovem se Dylan. Ja sam student i živim u Bostonu. Ujutru pijem kafu. Onda idem na posao. Uveče učim srpski.',
      ),
    },
  ],
}

const FAMILY_TEXT = v(
  'Ovo je Marko. Marko ima veliku obitelj. Njegov otac je liječnik, a njegova majka je učiteljica. Marko ima jednog brata i dvije sestre. Brat se zove Ivan i ima deset godina. Sestre su studentice. Marko ima i psa. Pas se zove Medo.',
  'Ovo je Marko. Marko ima veliku porodicu. Njegov otac je ljekar, a njegova majka je učiteljica. Marko ima jednog brata i dvije sestre. Brat se zove Ivan i ima deset godina. Sestre su studentice. Marko ima i psa. Pas se zove Medo.',
  'Ovo je Marko. Marko ima veliku porodicu. Njegov otac je lekar, a njegova majka je učiteljica. Marko ima jednog brata i dve sestre. Brat se zove Ivan i ima deset godina. Sestre su studentkinje. Marko ima i psa. Pas se zove Medo.',
)

export const READING_FAMILY: Lesson = {
  id: 'read-family',
  title: 'Reading: Marko’s family',
  description: 'Read, answer, then describe your family',
  steps: [
    {
      kind: 'teach',
      title: 'Before you read',
      table: {
        rows: [
          [v('veliku obitelj', 'veliku porodicu', 'veliku porodicu'), 'a big family (after *ima*, *-a* becomes *-u*)'],
          ['a', 'and, while (contrast)'],
          ['jednog brata', 'one brother'],
          ['i', 'and; also, too'],
          ['psa', 'a dog (after *ima*: *pas → psa*)'],
        ],
      },
    },
    ...(
      [
        ['What is Marko’s father’s job?', ['He is a teacher', 'He is a doctor', 'He is a student'], 1],
        ['How many sisters does Marko have?', ['Two', 'One', 'Three'], 0],
        ['How old is Ivan?', ['Twenty', 'Two', 'Ten'], 2],
        ['What is the dog called?', ['Ivan', 'Medo', 'Marko'], 1],
      ] as const
    ).map(([prompt, options, answer]) => ({
      kind: 'choice' as const,
      passage: FAMILY_TEXT,
      prompt,
      options: [...options],
      answer,
      lang: 'en' as const,
    })),
    {
      kind: 'write',
      prompt: 'Now describe your family: who is in it, and something about them (a job, an age, a name).',
      hint: 'For example: *Imam jednog brata.* *Moja majka je…* *Moj otac se zove…*',
      checks: [
        { label: 'a family member', pattern: '\\b(mama|mamu|majka|majku|tata|tatu|otac|oca|brat|brata|sestra|sestru|sestre|sin|sina|kci|kcer|kcerka|kcerku|cerka|cerku|baka|baku|djed|deda|dedu|ujak|teta)\\b' },
        { label: 'imam or moj / moja', pattern: '\\b(imam|moj|moja|moje)\\b' },
      ],
      minWords: 10,
      model: v(
        'Imam malu obitelj. Moja majka je učiteljica, a moj otac je liječnik. Imam jednu sestru. Ona se zove Ana i ima dvadeset godina.',
        'Imam malu porodicu. Moja majka je učiteljica, a moj otac je ljekar. Imam jednu sestru. Ona se zove Ana i ima dvadeset godina.',
        'Imam malu porodicu. Moja majka je učiteljica, a moj otac je lekar. Imam jednu sestru. Ona se zove Ana i ima dvadeset godina.',
      ),
    },
  ],
}

const CAFE_TEXT = v(
  'Konobar: Dobar dan! Izvolite?\nPetra: Jednu kavu s mlijekom, molim.\nLuka: Htio bih čaj.\nKonobar: Želite li i kolač?\nLuka: Ne, hvala.\nPetra: Račun, molim.\nKonobar: To je pet eura.',
  'Konobar: Dobar dan! Izvolite?\nPetra: Jednu kahvu s mlijekom, molim.\nLuka: Htio bih čaj.\nKonobar: Želite li i kolač?\nLuka: Ne, hvala.\nPetra: Račun, molim.\nKonobar: To je pet maraka.',
  'Konobar: Dobar dan! Izvolite?\nPetra: Jednu kafu sa mlekom, molim.\nLuka: Hteo bih čaj.\nKonobar: Želite li i kolač?\nLuka: Ne, hvala.\nPetra: Račun, molim.\nKonobar: To je petsto dinara.',
)

export const READING_CAFE: Lesson = {
  id: 'read-cafe',
  title: 'Reading: In the café',
  description: 'Read a conversation, then order for yourself',
  steps: [
    {
      kind: 'teach',
      title: 'Before you read',
      table: {
        rows: [
          ['konobar', 'waiter'],
          [v('s mlijekom', 's mlijekom', 'sa mlekom'), 'with milk'],
          ['Želite li…?', 'Would you like…?'],
          ['kolač', 'cake'],
        ],
      },
    },
    ...(
      [
        ['What does Petra order?', ['Tea', 'Coffee with milk', 'Cake'], 1],
        ['What does Luka order?', ['Tea', 'Coffee', 'Juice'], 0],
        ['Does Luka want cake?', ['Yes', 'No'], 1],
        ['How much is the bill?', [v('Five euros', 'Five marks', '500 dinars'), 'Ten euros', 'It is free'], 0],
      ] as const
    ).map(([prompt, options, answer]) => ({
      kind: 'choice' as const,
      passage: CAFE_TEXT,
      prompt,
      options: [...options],
      answer,
      lang: 'en' as const,
    })),
    {
      kind: 'write',
      prompt: 'You are in a café. Write what you say to the waiter: greet them, order something, and ask for the bill.',
      checks: [
        { label: 'a greeting', pattern: '\\b(dobar dan|dobro jutro|dobra vecer|dobro vece|bok|bog|zdravo)\\b' },
        { label: 'an order', pattern: '\\b(molim|htio bih|htjela bih|hteo bih|htela bih|zelim)\\b' },
        { label: 'the bill', pattern: '\\bracun' },
      ],
      minWords: 8,
      model: v(
        'Dobar dan! Jednu kavu i vodu, molim. Hvala. Račun, molim.',
        'Dobar dan! Jednu kahvu i vodu, molim. Hvala. Račun, molim.',
        'Dobar dan! Jednu kafu i vodu, molim. Hvala. Račun, molim.',
      ),
    },
  ],
}

const TOWN_TEXT = v(
  'Živim u malom gradu blizu rijeke. U centru je trg, a na trgu je crkva. Ujutro idem na posao autobusom. Moja žena radi u ljekarni. Djeca idu u školu pješice, jer je škola blizu. Vikendom idemo na tržnicu.',
  'Živim u malom gradu blizu rijeke. U centru je trg, a na trgu je džamija. Ujutro idem na posao autobusom. Moja žena radi u apoteci. Djeca idu u školu pješke, jer je škola blizu. Vikendom idemo na pijacu.',
  'Živim u malom gradu blizu reke. U centru je trg, a na trgu je crkva. Ujutru idem na posao autobusom. Moja žena radi u apoteci. Deca idu u školu peške, jer je škola blizu. Vikendom idemo na pijacu.',
)

export const READING_TOWN: Lesson = {
  id: 'read-town',
  title: 'Reading: My town',
  description: 'Read, answer, then describe where you live',
  steps: [
    {
      kind: 'teach',
      title: 'Before you read',
      table: {
        rows: [
          ['u malom gradu', 'in a small town'],
          [v('blizu rijeke', 'blizu rijeke', 'blizu reke'), 'near the river'],
          ['u centru', 'in the centre'],
          [v('djeca', 'djeca', 'deca'), 'children'],
          ['jer', 'because'],
          ['vikendom', 'at the weekend'],
        ],
      },
    },
    ...(
      [
        ['How does he get to work?', ['On foot', 'By train', 'By bus'], 2],
        ['Where does his wife work?', ['At a pharmacy', 'At a school', 'At a bank'], 0],
        ['Why do the children walk to school?', ['They like walking', 'The school is near', 'There is no bus'], 1],
        ['Where do they go at the weekend?', ['To the sea', 'To the cinema', 'To the market'], 2],
      ] as const
    ).map(([prompt, options, answer]) => ({
      kind: 'choice' as const,
      passage: TOWN_TEXT,
      prompt,
      options: [...options],
      answer,
      lang: 'en' as const,
    })),
    {
      kind: 'write',
      prompt: 'Describe where you live and how you get to work or school.',
      hint: '*Živim u…*, *Idem na posao…*, *U centru je…*',
      checks: [
        { label: 'where you live', pattern: '\\bzivim\\b' },
        { label: 'where you go', pattern: '\\b(idem|idemo|ide)\\b' },
        { label: 'how, or where to', pattern: '\\b(autobusom|tramvajem|vlakom|vozom|autom|biciklom|pjesice|pjeske|peske|na posao|u skolu|na fakultet)\\b' },
      ],
      minWords: 10,
      model: v(
        'Živim u velikom gradu. U centru je park. Ujutro idem na posao tramvajem. Navečer idem kući pješice.',
        'Živim u velikom gradu. U centru je park. Ujutro idem na posao tramvajem. Navečer idem kući pješke.',
        'Živim u velikom gradu. U centru je park. Ujutru idem na posao tramvajem. Uveče idem kući peške.',
      ),
    },
  ],
}

const WEEK_TEXT = v(
  'U ponedjeljak i utorak radim do pet sati. U srijedu navečer igram tenis. U četvrtak idem u kino s prijateljicom. U petak sam umoran i rano idem spavati. U subotu idem na izlet, a u nedjelju ručam kod mame.',
  'U ponedjeljak i utorak radim do pet sati. U srijedu navečer igram tenis. U četvrtak idem u kino s prijateljicom. U petak sam umoran i rano idem spavati. U subotu idem na izlet, a u nedjelju ručam kod mame.',
  'U ponedeljak i utorak radim do pet sati. U sredu uveče igram tenis. U četvrtak idem u bioskop sa prijateljicom. U petak sam umoran i rano idem spavati. U subotu idem na izlet, a u nedelju ručam kod mame.',
)

export const READING_WEEK: Lesson = {
  id: 'read-week',
  title: 'Reading: My week',
  description: 'Read, answer, then write about your week',
  steps: [
    {
      kind: 'teach',
      title: 'Before you read',
      body: 'On a day of the week uses *u* + the accusative: feminine days change *-a* to *-u* (*srijeda → u srijedu*).',
      table: {
        rows: [
          [v('u ponedjeljak', 'u ponedjeljak', 'u ponedeljak'), 'on Monday'],
          ['do pet sati', 'until five o’clock'],
          ['izlet', 'trip, outing'],
          ['ručam', 'I have lunch'],
          ['kod mame', 'at Mum’s'],
        ],
      },
    },
    ...(
      [
        ['When does he play tennis?', ['On Monday', 'On Wednesday evening', 'On Saturday'], 1],
        ['What does he do on Thursday?', ['He goes to the cinema', 'He goes on a trip', 'He works late'], 0],
        ['Why does he go to bed early on Friday?', ['He is ill', 'He works early', 'He is tired'], 2],
        ['Where does he have lunch on Sunday?', ['At a restaurant', 'At his mum’s', 'At work'], 1],
      ] as const
    ).map(([prompt, options, answer]) => ({
      kind: 'choice' as const,
      passage: WEEK_TEXT,
      prompt,
      options: [...options],
      answer,
      lang: 'en' as const,
    })),
    {
      kind: 'write',
      prompt: 'Write about your week: what you do on at least two different days.',
      hint: '*U ponedjeljak radim… U subotu idem…*',
      checks: [
        { label: 'two days of the week', pattern: '\\b(ponedjeljak|ponedeljak|utorak|srijed[ua]|sred[ua]|cetvrtak|petak|subot[ua]|nedjelj[ua]|nedelj[ua])\\b', min: 2 },
        { label: 'something you do', pattern: VERB },
      ],
      minWords: 10,
      model: v(
        'U ponedjeljak radim do šest sati. U srijedu igram košarku. U subotu idem u kino, a u nedjelju spavam dugo.',
        'U ponedjeljak radim do šest sati. U srijedu igram košarku. U subotu idem u kino, a u nedjelju spavam dugo.',
        'U ponedeljak radim do šest sati. U sredu igram košarku. U subotu idem u bioskop, a u nedelju spavam dugo.',
      ),
    },
  ],
}

const POSTCARD = v(
  'Draga Ana,\npozdrav iz Splita! Ovdje je jako toplo i sunčano. Svaki dan idem na plažu. More je plavo i čisto. Naš apartman je mali, ali lijep: ima jednu sobu, kuhinju i kupaonicu. Navečer jedemo ribu u restoranu.\nVidimo se u subotu!\nTvoja Maja',
  'Draga Ana,\npozdrav iz Neuma! Ovdje je jako toplo i sunčano. Svaki dan idem na plažu. More je plavo i čisto. Naš apartman je mali, ali lijep: ima jednu sobu, kuhinju i kupatilo. Navečer jedemo ribu u restoranu.\nVidimo se u subotu!\nTvoja Maja',
  'Draga Ana,\npozdrav iz Budve! Ovde je jako toplo i sunčano. Svaki dan idem na plažu. More je plavo i čisto. Naš apartman je mali, ali lep: ima jednu sobu, kuhinju i kupatilo. Uveče jedemo ribu u restoranu.\nVidimo se u subotu!\nTvoja Maja',
)

export const READING_POSTCARD: Lesson = {
  id: 'read-postcard',
  title: 'Reading: A postcard',
  description: 'Read Maja’s postcard, then write your own',
  steps: [
    {
      kind: 'teach',
      title: 'Before you read',
      table: {
        rows: [
          ['Draga Ana', 'Dear Ana (to a woman; to a man: *Dragi*)'],
          ['pozdrav iz…', 'greetings from…'],
          [v('ovdje', 'ovdje', 'ovde'), 'here'],
          ['jako', 'very'],
          ['svaki dan', 'every day'],
          ['plaža', 'beach'],
          ['ali', 'but'],
          ['Vidimo se!', 'See you!'],
        ],
      },
    },
    ...(
      [
        ['What is the weather like?', ['Cold and rainy', 'Hot and sunny', 'Cloudy'], 1],
        ['What does Maja do every day?', ['She goes to the beach', 'She goes to work', 'She cooks'], 0],
        ['How many rooms does the apartment have?', ['Two', 'Three', 'One'], 2],
        ['When will they see each other?', ['On Saturday', 'On Sunday', 'Tomorrow'], 0],
      ] as const
    ).map(([prompt, options, answer]) => ({
      kind: 'choice' as const,
      passage: POSTCARD,
      prompt,
      options: [...options],
      answer,
      lang: 'en' as const,
    })),
    {
      kind: 'write',
      prompt: 'Write a postcard to a friend: say where you are, what the weather is like, and what you do there.',
      checks: [
        { label: 'a greeting', pattern: '\\b(drag[aio]|pozdrav|bok|bog|zdravo)\\b' },
        { label: 'the weather', pattern: '\\b(toplo|hladno|suncano|oblacno|kisa|snijeg|sneg|vjetrovito|vetrovito)\\b' },
        { label: 'something you do', pattern: VERB },
      ],
      minWords: 12,
      model: v(
        'Dragi Marko, pozdrav iz Zagreba! Ovdje je hladno i oblačno. Svaki dan idem u muzej i pijem kavu u gradu. Vidimo se uskoro! Tvoj Dylan',
        'Dragi Marko, pozdrav iz Sarajeva! Ovdje je hladno i oblačno. Svaki dan idem u muzej i pijem kahvu u gradu. Vidimo se uskoro! Tvoj Dylan',
        'Dragi Marko, pozdrav iz Beograda! Ovde je hladno i oblačno. Svaki dan idem u muzej i pijem kafu u gradu. Vidimo se uskoro! Tvoj Dylan',
      ),
    },
  ],
}
