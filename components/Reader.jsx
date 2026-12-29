'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Check, Link2, Maximize2,
  Minimize2, Moon, Search, Sun, X,
} from 'lucide-react'
import { pages, entries, displayDate } from '../content/index.mjs'
import JournalArt, { JournalMark } from './JournalArt'

// Keep bookmarks from the original single lesson working.
const moved = {
  ownership: '/request-loop/#ownership',
  loop: '/request-loop/#loop',
  keyboard: '/request-loop/#keyboard',
  slices: '/string-slices/#slices',
  next: '/string-slices/#next',
}

function Sections({ headings }) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const nodes = headings.map(h => document.getElementById(h.id)).filter(Boolean)
    function update() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      const current = atEnd ? nodes.at(-1) : nodes.findLast(h => h.getBoundingClientRect().top <= 125)
      setActive((current || nodes[0])?.id)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [headings])
  return (
    <nav className="sections" aria-label="In this entry">
      <h2>In this entry</h2>
      {headings.map(h =>
        <a key={h.id} href={'#' + h.id} aria-current={h.id === active ? 'location' : undefined}>{h.text}</a>)}
    </nav>
  )
}

function ReadingTools({ focus, setFocus }) {
  const [copied, setCopied] = useState('')
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(''), 2400)
    return () => clearTimeout(timer)
  }, [copied])
  async function share() {
    try {
      await navigator.clipboard.writeText(location.href)
      setCopied('Link copied')
    } catch {
      setCopied('Copy the address from your browser')
    }
  }
  return (
    <div className="tools">
      <button title="Copy link" aria-label="Copy link" onClick={share}>
        {copied === 'Link copied' ? <Check /> : <Link2 />}
      </button>
      <button title={focus ? 'Exit focus mode' : 'Focus mode'}
        aria-label={focus ? 'Exit focus mode' : 'Focus mode'} onClick={() => setFocus(!focus)}>
        {focus ? <Minimize2 /> : <Maximize2 />}
      </button>
      <span role="status">{copied}</span>
    </div>
  )
}

function Article({ entry, headings, focus, setFocus, children }) {
  const index = pages.indexOf(entry)
  const previous = pages[index - 1]
  const next = pages[index + 1]
  return (
    <main className="entry">
      <header className="headline">
        <div>
          <div className="series">
            <Link href="/entries/">Building Redis in Rust</Link>
            <span aria-hidden="true">/</span>
            {entries.includes(entry) ? 'Entry ' + (index + 1) : entry.tab}
          </div>
          <h1>{entry.title}</h1>
          <p className="deck">{entry.description}</p>
          <div className="byline">
            <a href="https://github.com/Priyadharshan0903">Priyadharshan</a>
            <span>·</span>
            <time dateTime={entry.date}>{displayDate(entry.date)}</time>
            <ReadingTools key={entry.slug} focus={focus} setFocus={setFocus} />
          </div>
        </div>
        <JournalArt slug={entry.slug} />
      </header>
      <div className="spread">
        <article id="lesson">{children}</article>
        <aside>
          <Sections headings={headings} />
          <nav className="series-list" aria-label="Series">
            <h2>Building Redis in Rust</h2>
            {entries.map((p, i) => (
              <Link key={p.href} href={p.href} aria-current={entry === p ? 'page' : undefined}>
                <span>{i + 1}.</span> {p.tab}
              </Link>
            ))}
          </nav>
        </aside>
        <footer>
          <div className="sources">
            <h2>Further reading</h2>
            {entry.sources.map(([label, url]) => (
              <a key={url} href={url} target="_blank" rel="noreferrer">{label} <ArrowUpRight /></a>
            ))}
          </div>
          <nav className="continue" aria-label="Continue reading">
            {previous && <Link href={previous.href}><span><ArrowLeft /> Previous</span>{previous.title}</Link>}
            {next && <Link className="next" href={next.href}><span>Up next <ArrowRight /></span>{next.title}</Link>}
          </nav>
        </footer>
      </div>
    </main>
  )
}

export default function Reader({ children }) {
  const path = usePathname()
  const router = useRouter()
  const entry = pages.find((item) => item.href === path || item.href === path + '/')
  const dialog = useRef(null)
  const [dark, setDark] = useState(false)
  const [focus, setFocus] = useState(false)
  const [headings, setHeadings] = useState([])
  const [query, setQuery] = useState('')

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (entry?.slug === 'tcp-and-rust' && Object.hasOwn(moved, hash)) {
      router.replace(moved[hash])
    }
    setHeadings(Array.from(document.querySelectorAll('article h2[id]'),
      (h) => ({ id: h.id, text: h.textContent })))
  }, [entry, router])

  useEffect(() => {
    try {
      setDark(localStorage.getItem('redis-journal-theme') === 'dark')
    } catch {}
    function keys(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        dialog.current?.showModal()
      } else if (event.key === 'Escape' && !dialog.current?.open) {
        setFocus(false)
      }
    }
    window.addEventListener('keydown', keys)
    return () => window.removeEventListener('keydown', keys)
  }, [])

  function toggleTheme() {
    try {
      localStorage.setItem('redis-journal-theme', dark ? 'light' : 'dark')
    } catch {}
    setDark(!dark)
  }
  const close = () => dialog.current?.close()
  const matches = text => text.toLowerCase().includes(query.trim().toLowerCase())
  const results = pages.filter(p => matches([p.title, p.tab, p.subject, p.description,
    ...p.sources.map(([name]) => name)].join(' ')))
  const sections = headings.filter(h => matches(h.text))

  return (
    <div className={'paper' + (dark ? ' dark' : '') + (focus && entry ? ' focus' : '')}>
      <a href="#lesson" className="skip">Skip to content</a>
      <header className="masthead">
        <div>
          <Link className="brand" href="/"><JournalMark />Redis Journal</Link>
          <nav aria-label="Journal">
            <Link href="/entries/" aria-current={path?.startsWith('/entries') ? 'page' : undefined}>All entries</Link>
            <Link href="/roadmap/" aria-current={entry?.slug === 'roadmap' ? 'page' : undefined}>Study plan</Link>
          </nav>
          <button title="Search (⌘K)" aria-label="Search journal" onClick={() => dialog.current.showModal()}>
            <Search />
          </button>
          <button title={dark ? 'Light paper' : 'Dark paper'} aria-label={dark ? 'Light paper' : 'Dark paper'} onClick={toggleTheme}>
            {dark ? <Sun /> : <Moon />}
          </button>
        </div>
      </header>
      {entry ? (
        <Article entry={entry} headings={headings} focus={focus} setFocus={setFocus}>
          {children}
        </Article>
      ) : children}
      <dialog ref={dialog} aria-label="Search journal" onClose={() => setQuery('')}
        onClick={e => { if (e.target === dialog.current) close() }}>
        <div>
          <div className="dialog-title">
            <Search /> Search journal
            <button aria-label="Close" onClick={close}><X /></button>
          </div>
          <input aria-label="Search entries" placeholder="Find an entry or section" autoFocus
            value={query} onChange={e => setQuery(e.target.value)} />
          {sections.length > 0 && <p>In this entry</p>}
          {sections.map(h => <a key={h.id} href={'#' + h.id} onClick={close}>{h.text}</a>)}
          {results.length > 0 && <p>Journal</p>}
          {results.map(p => <Link href={p.href} key={p.href} onClick={close}>{p.title}</Link>)}
          {!results.length && !sections.length && <p role="status">No matches found.</p>}
        </div>
      </dialog>
    </div>
  )
}
