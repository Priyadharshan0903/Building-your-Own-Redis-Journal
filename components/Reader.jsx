'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  FlaskConical,
  Link2,
  Map,
  Maximize2,
  Menu,
  Minimize2,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react'
import { pages } from '../content/index.mjs'

const icons = { Journal: BookOpen, Experiment: FlaskConical, Roadmap: Map }

function Navigation({ current, close }) {
  return (
    <nav aria-label="Journal contents">
      {Object.entries(icons).map(([kind, Icon]) => (
        <div className="group" key={kind}>
          <strong>
            <Icon size={16} />
            {kind === 'Experiment'
              ? 'Experiments'
              : kind === 'Roadmap'
                ? 'Project'
                : kind}
          </strong>
          {pages
            .filter((p) => p.kind === kind)
            .map((p) => (
              <Link
                key={p.slug}
                href={p.href}
                aria-current={p === current ? 'page' : undefined}
                onClick={close}
              >
                {p.title}
              </Link>
            ))}
        </div>
      ))}
    </nav>
  )
}

function OnThisPage({ entry }) {
  const [items, setItems] = useState([])
  const [active, setActive] = useState('')
  useEffect(() => {
    const headings = Array.from(document.querySelectorAll('article h2[id]'))
    setItems(headings.map((h) => ({ id: h.id, title: h.textContent })))
    function update() {
      const end =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      const heading = end
        ? headings.at(-1)
        : headings.findLast((h) => h.getBoundingClientRect().top <= 136)
      setActive((heading || headings[0])?.id)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [entry])
  return (
    <aside className="outline">
      <nav aria-label="On this page">
        <strong>On this page</strong>
        {items.map((h) => (
          <a
            key={h.id}
            href={'#' + h.id}
            aria-current={h.id === active ? 'location' : undefined}
          >
            {h.title}
          </a>
        ))}
      </nav>
      <div className="sources">
        <strong>Further reading</strong>
        {entry.sources.map(([label, url]) => (
          <a key={url} href={url} target="_blank" rel="noreferrer">
            {label}
            <ArrowUpRight size={14} />
          </a>
        ))}
      </div>
      <a
        className="author"
        href="https://github.com/Priyadharshan0903"
        target="_blank"
        rel="noreferrer"
      >
        Priyadharshan on GitHub <ArrowUpRight size={15} />
      </a>
    </aside>
  )
}

export default function Reader({ children }) {
  const pathname = usePathname()
  const index = pages.findIndex(
    (p) => p.href.replace(/\/$/, '') === pathname.replace(/\/$/, ''),
  )
  const entry = pages[index]
  const dialog = useRef(null)
  const [panel, setPanel] = useState('')
  const [query, setQuery] = useState('')
  const [light, setLight] = useState(false)
  const [focus, setFocus] = useState(false)
  const [copy, setCopy] = useState('')
  const results = pages.filter((p) =>
    [p.title, p.kind, p.description, ...p.sources.map(([name]) => name)]
      .join(' ')
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  )

  useEffect(() => {
    try {
      setLight(localStorage.getItem('redis-journal-theme') === 'light')
    } catch {}
    function keyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPanel('Search')
      } else if (e.key === 'Escape' && !dialog.current?.open) setFocus(false)
    }
    window.addEventListener('keydown', keyDown)
    return () => window.removeEventListener('keydown', keyDown)
  }, [])
  useEffect(() => {
    if (panel && dialog.current) {
      dialog.current.showModal()
      dialog.current.querySelector('input')?.focus()
    }
  }, [panel])
  useEffect(() => {
    if (!copy) return
    const timer = setTimeout(() => setCopy(''), 2200)
    return () => clearTimeout(timer)
  }, [copy])
  function toggleTheme() {
    setLight(!light)
    try {
      localStorage.setItem('redis-journal-theme', light ? 'dark' : 'light')
    } catch {}
  }
  async function share() {
    try {
      await navigator.clipboard.writeText(location.href)
      setCopy('Copied')
    } catch {
      setCopy('Copy the URL from your browser')
    }
  }
  function close() {
    dialog.current?.close()
  }
  if (!entry) return children
  return (
    <div
      className={'reader' + (light ? ' light' : '') + (focus ? ' focus' : '')}
    >
      <a href="#article" className="skip">
        Skip to entry
      </a>
      <header className="top">
        <button
          className="mobile icon"
          aria-label="Open journal navigation"
          onClick={() => setPanel('Contents')}
        >
          <Menu />
        </button>
        <Link className="brand" href="/">
          <svg
            width="30"
            height="30"
            viewBox="0 0 36 36"
            aria-hidden="true"
            fill="currentColor"
          >
            <path d="M1 10 18 2l17 8-17 8zM1 18l5-2.5 12 5.7 12-5.7 5 2.5-17 8zM1 26l5-2.5 12 5.7 12-5.7 5 2.5-17 8z" />
          </svg>
          Redis Journal
        </Link>
        <div className="actions">
          <button
            className="search"
            aria-label="Search journal"
            onClick={() => setPanel('Search')}
          >
            <Search />
            <span>Search journal</span>
            <kbd>⌘ K</kbd>
          </button>
          <Link href="/roadmap/" className="roadmap">
            <Map />
            Roadmap
          </Link>
          <button
            className="icon"
            aria-label={light ? 'Use dark theme' : 'Use light theme'}
            title="Switch theme"
            onClick={toggleTheme}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <button
            className="icon expand"
            aria-label={focus ? 'Exit focus mode' : 'Enter focus mode'}
            title="Toggle focus mode"
            onClick={() => setFocus(!focus)}
          >
            {focus ? <Minimize2 /> : <Maximize2 />}
          </button>
        </div>
      </header>
      <div className="layout">
        <div className="sidebar">
          <Navigation current={entry} />
        </div>
        <div className="spread">
          <main id="article">
            <div className="meta">
              {entry.kind}
              {entry.date && (
                <>
                  <ChevronRight size={13} />
                  <time dateTime={entry.date}>
                    {new Date(entry.date).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      timeZone: 'UTC',
                    })}
                  </time>
                </>
              )}
              <button
                onClick={share}
                className="share"
                title="Copy link"
                aria-label="Copy link"
              >
                <span role="status">{copy}</span>
                <Link2 />
              </button>
            </div>
            <article>
              <h1>{entry.title}</h1>
              {children}
            </article>
            <nav aria-label="Continue reading" className="continue">
              {pages[index - 1] && (
                <Link href={pages[index - 1].href}>
                  <ArrowLeft />
                  {pages[index - 1].title}
                </Link>
              )}
              {pages[index + 1] && (
                <Link className="next" href={pages[index + 1].href}>
                  {pages[index + 1].title}
                  <ArrowRight />
                </Link>
              )}
            </nav>
          </main>
          <OnThisPage entry={entry} key={entry.slug} />
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label={panel}
        onClose={() => {
          setPanel('')
          setQuery('')
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
      >
        <div className="dialog-inner">
          <div className="dialog-heading">
            <strong>{panel}</strong>
            <button className="icon" aria-label="Close" onClick={close}>
              <X />
            </button>
          </div>
          {panel === 'Contents' ? (
            <Navigation current={entry} close={close} />
          ) : (
            <>
              <input
                type="search"
                placeholder="Search entries and experiments"
                aria-label="Search entries and experiments"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {results.map((p) => (
                <Link
                  className="result"
                  key={p.slug}
                  href={p.href}
                  onClick={close}
                >
                  {p.title}
                  <ArrowRight size={15} />
                </Link>
              ))}
              {!results.length && (
                <p role="status">No entries match that search.</p>
              )}
            </>
          )}
        </div>
      </dialog>
    </div>
  )
}
