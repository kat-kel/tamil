import { consonants, type Form } from '../data/alphabet'

// The part of each vowel sign that is written before the root.
const before: Record<string, string> = {
  'ெ': 'ெ',
  'ே': 'ே',
  'ை': 'ை',
  'ொ': 'ெ',
  'ோ': 'ே',
  'ௌ': 'ெ',
}

/** With u and ū, a native root is redrawn as a new shape, so there is no separate sign to colour. */
export const fused = ({ base, sign }: Form) =>
  (sign === 'ு' || sign === 'ூ') && consonants.some((c) => c.letter === base)

/**
 * A letter with its vowel sign, or its dot, picked out in colour. Browsers draw a root and its
 * sign as one unit, so the whole letter is coloured and the root is drawn again, plain, exactly
 * on top. This relies on the bundled font.
 */
export function TamilLetter({ form }: { form: Form }) {
  if (!form.sign || fused(form)) return form.letter
  return (
    <span className="relative inline-block text-sign group-aria-pressed:text-red-800 group-aria-[current]:text-red-800">
      {form.letter}
      <span
        className="absolute top-0 left-0 text-ink group-aria-pressed:text-on-accent group-aria-[current]:text-on-accent before:invisible before:content-[attr(data-space)] after:absolute after:top-0 after:right-0 after:content-[attr(data-root)]"
        aria-hidden
        data-root={form.base}
        data-space={form.base + (before[form.sign] ?? '')}
      />
    </span>
  )
}
