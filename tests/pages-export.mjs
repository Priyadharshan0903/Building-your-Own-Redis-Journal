import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { pages } from '../content/index.mjs'

// Run after the Pages build, separately from the pre-build unit tests.
const basePath = process.env.PAGES_BASE_PATH
assert.ok(basePath, 'Set PAGES_BASE_PATH to the repository path used for the export')

for (const route of [...pages.map(page => page.href), '/entries/']) {
  test(`Pages export serves ${route} and its internal links and assets`, () => {
    const html = readFileSync(join('out', route, 'index.html'), 'utf8')
    assert.match(html, /<h1\b/)
    for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      assert.ok(url.startsWith(basePath + '/'), `Outside the project path: ${url}`)
      const path = decodeURIComponent(url.slice(basePath.length).split(/[?#]/)[0])
      const file = join('out', path, path.endsWith('/') ? 'index.html' : '')
      assert.ok(existsSync(file), `Missing export for ${url}`)
    }
  })
}
