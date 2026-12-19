/**
 * Latin <-> Serbian Cyrillic transliteration.
 *
 * The mapping is one-to-one (Vuk's alphabet), so it is deterministic in both
 * directions, with one wrinkle: the Latin digraphs lj, nj, dž are single
 * Cyrillic letters (љ, њ, џ). A handful of words contain "n"+"j" or "d"+"ž"
 * as separate letters (e.g. injekcija, nadžupan); those are listed in
 * SPLIT_STEMS so they are not merged.
 */

const LAT_TO_CYR: Record<string, string> = {
  a: 'а', b: 'б', c: 'ц', č: 'ч', ć: 'ћ', d: 'д', đ: 'ђ', e: 'е', f: 'ф',
  g: 'г', h: 'х', i: 'и', j: 'ј', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о',
  p: 'п', r: 'р', s: 'с', š: 'ш', t: 'т', u: 'у', v: 'в', z: 'з', ž: 'ж',
}

const LAT_DIGRAPHS: Record<string, string> = { lj: 'љ', nj: 'њ', dž: 'џ' }

const CYR_TO_LAT: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ђ: 'đ', е: 'e', ж: 'ž', з: 'z',
  и: 'i', ј: 'j', к: 'k', л: 'l', љ: 'lj', м: 'm', н: 'n', њ: 'nj', о: 'o',
  п: 'p', р: 'r', с: 's', т: 't', ћ: 'ć', у: 'u', ф: 'f', х: 'h', ц: 'c',
  ч: 'č', џ: 'dž', ш: 'š',
}

/** [stem, offset of the split inside the stem]. Keep small; extend as needed. */
const SPLIT_STEMS: Array<[string, number]> = [
  ['injekcij', 1], // in|jekcija
  ['konjunk', 2], // kon|junkcija
  ['konjugac', 2], // kon|jugacija
  ['nadžupan', 2], // nad|župan
  ['nadživ', 2], // nad|živjeti
]

function forbiddenDigraphPositions(text: string): Set<number> {
  const lower = text.toLowerCase()
  const blocked = new Set<number>()
  for (const [stem, offset] of SPLIT_STEMS) {
    let from = 0
    for (;;) {
      const at = lower.indexOf(stem, from)
      if (at === -1) break
      blocked.add(at + offset)
      from = at + 1
    }
  }
  return blocked
}

const isUpper = (ch: string) => ch !== ch.toLowerCase()

export function toCyrillic(text: string): string {
  const blocked = forbiddenDigraphPositions(text)
  let out = ''
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    const pair = text.slice(i, i + 2).toLowerCase()
    if (!blocked.has(i) && pair in LAT_DIGRAPHS) {
      const c = LAT_DIGRAPHS[pair]
      out += isUpper(ch) ? c.toUpperCase() : c
      i++
      continue
    }
    const mapped = LAT_TO_CYR[ch.toLowerCase()]
    if (mapped === undefined) {
      out += ch
    } else {
      out += isUpper(ch) ? mapped.toUpperCase() : mapped
    }
  }
  return out
}

export function toLatin(text: string): string {
  const chars = Array.from(text)
  let out = ''
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i]
    const mapped = CYR_TO_LAT[ch.toLowerCase()]
    if (mapped === undefined) {
      out += ch
      continue
    }
    if (!isUpper(ch)) {
      out += mapped
    } else if (mapped.length === 1) {
      out += mapped.toUpperCase()
    } else {
      // Љ, Њ, Џ -> "Lj"/"LJ", "Nj"/"NJ", "Dž"/"DŽ" depending on neighbours
      const neighbour = chars[i + 1] ?? chars[i - 1] ?? ''
      const allCaps = neighbour !== '' && isUpper(neighbour) && neighbour !== neighbour.toLowerCase()
      out += allCaps ? mapped.toUpperCase() : mapped[0].toUpperCase() + mapped.slice(1)
    }
  }
  return out
}

export function hasCyrillic(text: string): boolean {
  return /[\u0400-\u04FF]/.test(text)
}
