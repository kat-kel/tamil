import { relative } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { contentFile, readPage } from './tools/content.ts'

/** Lets the app import the YAML pages in content/, after checking them. */
const content: Plugin = {
  name: 'content',
  enforce: 'pre',
  transform(text, file) {
    if (!contentFile.test(file)) return
    const { section, problems } = readPage(file, text)
    if (!section) this.error(`${relative(process.cwd(), file)}\n${problems.join('\n')}`)
    return { code: `export default ${JSON.stringify(section)}`, map: null }
  },
}

export default defineConfig({
  // Relative asset paths, so the build works under any GitHub Pages repo name.
  base: './',
  plugins: [content, react()],
})
