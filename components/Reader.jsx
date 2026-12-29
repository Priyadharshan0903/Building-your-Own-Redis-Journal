'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Check, Link2, List, Maximize2,
  Minimize2, Moon, Search, Sun, X,
} from 'lucide-react'
import { pages } from '../content/index.mjs'

// Keep bookmarks from the original single lesson working.
const moved = {
  ownership: '/request-loop/#ownership',
  loop: '/request-loop/#loop',
  keyboard: '/request-loop/#keyboard',
  slices: '/string-slices/#slices',
  next: '/string-slices/#next',
}

export default function Reader({ children }) {
  const path = usePathname()
  const router = useRouter()
  const entry = pages.find((item) => item.href === path || item.href === path + '/')
  const index = pages.indexOf(entry)
  const dialog = useRef(null)
  const [dark, setDark] = useState(false)
  const [focus, setFocus] = useState(false)
  const [copied, setCopied] = useState('')
  const [headings, setHeadings] = useState([])
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!entry) return
    const hash = window.location.hash.slice(1)
    if (entry.slug === 'tcp-and-rust' && Object.hasOwn(moved, hash)) {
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

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(''), 2400)
    return () => clearTimeout(timer)
  }, [copied])

  if (!entry) return children
  function toggleTheme() {
    try {
      localStorage.setItem('redis-journal-theme', dark ? 'light' : 'dark')
    } catch {}
    setDark(!dark)
  }
  async function share() {
    try {
      await navigator.clipboard.writeText(location.href)
      setCopied('Copied')
    } catch {
      setCopied('Copy the address from the browser')
    }
  }
  const close = () => dialog.current?.close()
  const matches = (text) => text.toLowerCase().includes(query.trim().toLowerCase())
  const results = pages.filter(p => matches([p.title, p.tab, p.description,
    ...p.sources.map(([name]) => name)].join(' ')))
  const sections = headings.filter(h => matches(h.text))

  return (
    <div className={'paper' + (dark ? ' dark' : '') + (focus ? ' focus' : '')}>
      <a href="#lesson" className="skip">Skip to lesson</a>
      <main>
        <header>
          <div className="tools">
            <button title="Contents and search (⌘K)" aria-label="Contents and search" onClick={() => dialog.current.showModal()}>
              <Search />
            </button>
            <button title="Copy link" aria-label="Copy link" onClick={share}>
              {copied === 'Copied' ? <Check /> : <Link2 />}
            </button>
            <button title={dark ? 'Light paper' : 'Dark paper'} aria-label={dark ? 'Light paper' : 'Dark paper'} onClick={toggleTheme}>
              {dark ? <Sun /> : <Moon />}
            </button>
            <button title={focus ? 'Show chapters' : 'Focus mode'} aria-label={focus ? 'Show chapters' : 'Focus mode'} onClick={() => setFocus(!focus)}>
              {focus ? <Minimize2 /> : <Maximize2 />}
            </button>
            <span role="status">{copied}</span>
          </div>
          <h1>{entry.title}</h1>
          <p>{entry.description}</p>
          <nav className="tabs" aria-label="Chapters">
            {pages.map((p) => (
              <Link key={p.href} href={p.href} aria-current={entry === p ? 'page' : undefined}>
                {p.tab}
              </Link>
            ))}
          </nav>
        </header>
        <article id="lesson">{children}</article>
        <footer>
          <nav className="continue" aria-label="Continue reading">
            {index > 0 && <Link href={pages[index - 1].href}><ArrowLeft />{pages[index - 1].tab}</Link>}
            {index < pages.length - 1 && <Link className="next" href={pages[index + 1].href}>{pages[index + 1].tab}<ArrowRight /></Link>}
          </nav>
          <div className="sources">
            <span>Further reading</span>
            {entry.sources.map(([label, url]) => (
              <a key={url} href={url} target="_blank" rel="noreferrer">{label} <ArrowUpRight /></a>
            ))}
          </div>
          <div className="credit">
            <Link href="/">Redis Journal</Link> by <a href="https://github.com/Priyadharshan0903">Priyadharshan</a>
          </div>
        </footer>
      </main>
      <dialog ref={dialog} aria-label="Contents and search" onClose={() => setQuery('')}
        onClick={e => { if (e.target === dialog.current) close() }}>
        <div>
          <div className="dialog-title">
            <List /> Contents
            <button aria-label="Close" onClick={close}><X /></button>
          </div>
          <input aria-label="Search journal" placeholder="Find a chapter or section" autoFocus
            value={query} onChange={e => setQuery(e.target.value)} />
          {sections.length > 0 && <p>On this page</p>}
          {sections.map(h => <a key={h.id} href={'#' + h.id} onClick={close}>{h.text}</a>)}
          {results.length > 0 && <p>Chapters</p>}
          {results.map(p => <Link href={p.href} key={p.href} onClick={close}>{p.title}</Link>)}
          {!results.length && !sections.length && <p role="status">No matches found.</p>}
        </div>
      </dialog>
    </div>
  )
}
