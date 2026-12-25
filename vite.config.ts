import { relative } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { alphabetFile, readAlphabet } from './tools/alphabet.ts'
import { contentFile, readPage } from './tools/content.ts'

/** Lets the app import the YAML files in content/, after checking them. */
const content: Plugin = {
  name: 'content',
  enforce: 'pre',
  transform(text, file) {
    const read = contentFile.test(file)
      ? () => readPage(file, text)
      : alphabetFile.test(file)
        ? () => readAlphabet(text)
        : undefined
    if (!read) return
    const { problems, ...content } = read()
    if (problems.length > 0) this.error(`${relative(process.cwd(), file)}\n${problems.join('\n')}`)
    return { code: `export default ${JSON.stringify(Object.values(content)[0])}`, map: null }
  },
}

export default defineConfig({
  // Relative asset paths, so the build works under any GitHub Pages repo name.
  base: './',
  plugins: [content, react(), tailwindcss()],
})
