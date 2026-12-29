import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { pages, entries, displayDate } from '../content/index.mjs'
import { indexEntry, searchJournal } from '../content/search.mjs'
import { inspectCounter } from '../components/counter-model.mjs'

test('the counter has the same value before expiration but different deadlines', () => {
  for (const cmd of ['SET', 'INCR']) {
    assert.deepEqual(inspectCounter(cmd, 0), { value: '1', ttl: 10 })
    assert.deepEqual(inspectCounter(cmd, 2), { value: '1', ttl: 8 })
    for (const t of [3, 4, 9])
      assert.deepEqual(inspectCounter(cmd, t), {
        value: '2',
        ttl: cmd === 'INCR' ? 10 - t : -1,
      })
    for (const t of [10, 11, 12])
      assert.deepEqual(
        inspectCounter(cmd, t),
        cmd === 'INCR' ? { value: null, ttl: -2 } : { value: '2', ttl: -1 },
      )
  }
})

test('every page has a unique route, real sections and working internal links', () => {
  const paths = new Set(pages.map((p) => p.href))
  assert.equal(paths.size, pages.length)
  assert.ok(paths.has('/'))
  const articles = new Map(
    pages.map((p) => [
      p.href,
      readFileSync(
        new URL('../content/' + p.slug + '.mdx', import.meta.url),
        'utf8',
      ),
    ]),
  )
  for (const article of articles.values()) {
    const headings = [...article.matchAll(/<h2 id="([^"]+)"/g)].map((m) => m[1])
    assert.ok(headings.length)
    assert.equal(headings.length, new Set(headings).size)
    for (const [, url] of article.matchAll(/\]\((\/[^)]+)\)/g)) {
      const [path, hash] = url.split('#')
      assert.ok(paths.has(path), url)
      if (hash) assert.ok(articles.get(path).includes('id="' + hash + '"'), url)
    }
  }
})

test('the journal keeps the first case study and study plan at stable routes', () => {
  assert.equal(pages[0].href, '/')
  assert.equal(pages.at(-1).href, '/roadmap/')
  assert.equal(new Set(pages.map(page => page.tab)).size, pages.length)
  for (const page of pages) {
    assert.ok(page.title && page.description && page.tab)
    assert.ok(page.href.endsWith('/'))
    assert.ok(page.sources.length > 0)
  }
})

test('the command at three seconds changes the deadline immediately', () => {
  assert.deepEqual(inspectCounter('INCR', 3), { value: '2', ttl: 7 })
  assert.deepEqual(inspectCounter('SET', 3), { value: '2', ttl: -1 })
})

test('the archive lists dated cases and the text introduces each experiment', () => {
  assert.deepEqual(entries, pages.slice(0, -1))
  for (const entry of entries) {
    assert.match(entry.date, /^\d{4}-\d{2}-\d{2}$/)
    assert.ok(entry.subject && displayDate(entry.date).includes(entry.date.slice(0,4)))
    const mdx = readFileSync(new URL('../content/' + entry.slug + '.mdx', import.meta.url), 'utf8')
    const firstHeading = mdx.indexOf('<h2')
    const firstFigure = mdx.search(/^<[A-Z]/m)
    assert.ok(firstHeading > 0 && firstFigure > firstHeading, entry.slug)
    assert.ok(mdx.slice(0, firstHeading).replace(/^import .*$/gm, '').trim().length > 0)
  }
})

test('each tabbed example pairs Rust source with saved output', () => {
  for (const entry of entries) {
    const mdx = readFileSync(new URL('../content/' + entry.slug + '.mdx', import.meta.url), 'utf8')
    const examples = [...mdx.matchAll(/<Example>([\s\S]*?)<\/Example>/g)]
    if (entry.slug === 'string-slices') assert.ok(examples.length >= 2)
    for (const [, example] of examples) {
      const fences = [...example.matchAll(/^```(\w+)\n([\s\S]*?)\n```$/gm)]
      assert.deepEqual(fences.map(match => match[1]), ['rust', 'text'], entry.slug)
      assert.ok(fences.every(match => match[2].trim().length > 0), entry.slug)
    }
  }
})

const searchIndex = pages.map(page => indexEntry(page,
  readFileSync(new URL('../content/' + page.slug + '.mdx', import.meta.url), 'utf8')))

test('empty search lists the current outline and every page in reading order', () => {
  for (const page of searchIndex) {
    const hits = searchJournal(searchIndex, page.href, ' ')
    assert.ok(page.sections.length > 0)
    assert.deepEqual(hits.map(hit => hit.href), [
      ...page.sections.map(s => '#' + s.id), ...pages.map(p => p.href),
    ])
  }
})

test('search opens the relevant section even from another entry', () => {
  const hits = searchJournal(searchIndex, '/', '  READ_LINE  ')
  assert.ok(hits.some(hit => hit.href === '/request-loop/#keyboard' && hit.excerpt.includes('read_line')))
  assert.equal(searchJournal(searchIndex, '/request-loop/', 'heartbeat')[0].href, '#idle')
  assert.ok(searchJournal(searchIndex, '/', 'trim()').some(hit => hit.href === '/string-slices/#borrow'))
  assert.equal(searchJournal(searchIndex, '/', 'noSuchMethod()').length, 0)
})

test('search prioritises title matches and avoids partial matches such as keeping for PING', () => {
  const hits = searchJournal(searchIndex, '/request-loop/', 'ping')
  assert.equal(hits[0].title, 'Who answers PING?')
  assert.ok(!hits.some(hit => hit.href === '/expiration/#under-the-hood'))
  assert.ok(!hits.some(hit => hit.href === '#ownership'))
})
