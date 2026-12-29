import '@fontsource-variable/newsreader'
import '@fontsource-variable/inter'
import '@fontsource/patrick-hand/latin-400.css'
import './journal.css'
import Reader from '../components/Reader'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { pages } from '../content/index.mjs'
import { indexEntry } from '../content/search.mjs'

export const metadata = {
  title: { default: 'Priyadharshan’s Journal', template: '%s · Priyadharshan’s Journal' },
  description: 'Priyadharshan’s engineering journal about building Redis in Rust, one small experiment at a time.',
}

export default function Layout({ children }) {
  const searchIndex = pages.map(page => indexEntry(page,
    readFileSync(join(process.cwd(), 'content', page.slug + '.mdx'), 'utf8')))
  return (
    <html lang="en">
      <body>
        <Reader searchIndex={searchIndex}>{children}</Reader>
      </body>
    </html>
  )
}
