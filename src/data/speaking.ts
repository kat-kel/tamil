// Loads the Speaking pages from src/building_blocks/. To change a card, edit those files.

import type { ComponentType } from 'react'

/** What each file in src/building_blocks/ exports. */
type PageFile = {
  title: string
  /** Says what the page practises. Shown on its tile. */
  subtitle: string
  /** Whether any card has Tamil script, for the Script button. */
  hasScript: boolean
  default: ComponentType
}

export type Section = Omit<PageFile, 'default'> & { id: string; Content: ComponentType }

const files = import.meta.glob<PageFile>('/src/building_blocks/*.tsx', { eager: true })

/**
 * Reference pages that show a whole pattern side by side, in the order of the number at the start of
 * each file name. “3-questions.tsx” is the page “questions”.
 */
export const buildingBlocks: Section[] = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))
  .map(([file, { default: Content, title, subtitle, hasScript }]) => ({
    id: file.match(/\d+-([a-z-]+)\.tsx$/)![1],
    title,
    subtitle,
    hasScript,
    Content,
  }))
