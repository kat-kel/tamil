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
    <span className="joined">
      {form.letter}
      <span
        className="root"
        aria-hidden
        data-root={form.base}
        data-space={form.base + (before[form.sign] ?? '')}
      />
    </span>
  )
}
