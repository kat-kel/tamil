// Loads the Phrases pages from the YAML files in content/. To change a card, edit those.
// tools/content.ts checks each file and turns it into a Section.

import type { Section } from './cards'

export * from './cards'

/** In the order of the number at the start of each file name. */
const inOrder = (files: Record<string, Section>): Section[] =>
  Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))
    .map(([, section]) => section)

/** In teaching order: each lesson only relies on the ones before it. */
export const lessons = inOrder(
  import.meta.glob('/content/lessons/*.yaml', { eager: true, import: 'default' }),
)

/** Reference pages that show a whole pattern side by side. */
export const patterns = inOrder(
  import.meta.glob('/content/patterns/*.yaml', { eager: true, import: 'default' }),
)
