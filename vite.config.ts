import { relative } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { alphabetFile, readAlphabet } from './tools/alphabet.ts'

/** Lets the app import content/alphabet.yaml, after checking it. */
const content: Plugin = {
  name: 'content',
  enforce: 'pre',
  transform(text, file) {
    if (!alphabetFile.test(file)) return
    const { problems, examples } = readAlphabet(text)
    if (problems.length > 0) this.error(`${relative(process.cwd(), file)}\n${problems.join('\n')}`)
    return { code: `export default ${JSON.stringify(examples)}`, map: null }
  },
}

export default defineConfig({
  // Relative asset paths, so the build works under any GitHub Pages repo name.
  base: './',
  plugins: [content, react(), tailwindcss()],
})
