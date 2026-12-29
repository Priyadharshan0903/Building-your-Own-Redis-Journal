'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, BookOpen, CornerDownLeft, Hash, Search, X } from 'lucide-react'
import { matchStart, searchJournal } from '../content/search.mjs'

function Highlight({ text, query }) {
  const needle = query.trim().toLowerCase()
  const start = matchStart(text, needle)
  if (!needle || start < 0) return text
  const end = start + needle.length
  return <>{text.slice(0, start)}<mark>{text.slice(start, end)}</mark>{text.slice(end)}</>
}

export default function JournalSearch({ index, current }) {
  const dialog = useRef(null)
  const input = useRef(null)
  const list = useRef(null)
  const [shortcut, setShortcut] = useState('⌘ K')
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const hits = searchJournal(index, current, query)

  function open() {
    if (!dialog.current.open) dialog.current.showModal()
    input.current.focus()
    input.current.select()
  }
  function reset(value) {
    setQuery(value)
    setActive(0)
    list.current.scrollTop = 0
  }
  const close = () => dialog.current.close()

  useEffect(() => {
    if (/Win|Linux|Android/.test(navigator.platform)) setShortcut('Ctrl K')
    function shortcutKey(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        open()
      }
    }
    window.addEventListener('keydown', shortcutKey)
    return () => window.removeEventListener('keydown', shortcutKey)
  }, [])

  function navigate(event) {
    if (event.nativeEvent.isComposing || !hits.length) return
    if (event.key === 'Enter') {
      event.preventDefault()
      document.getElementById('hit-' + active)?.click()
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      const next = (active + step + hits.length) % hits.length
      setActive(next)
      document.getElementById('hit-' + next)?.scrollIntoView({ block: 'nearest' })
    }
  }

  return (
    <>
      <button className="open-search" onClick={open} title={'Search journal (' + shortcut + ')'}
        aria-label="Search journal" aria-haspopup="dialog" aria-keyshortcuts="Meta+K Control+K">
        <Search aria-hidden="true" /><span>Search</span><kbd>{shortcut}</kbd>
      </button>
      <dialog className="journal-search" aria-label="Search journal" ref={dialog}
        onClick={event => { if (event.target === dialog.current) close() }} onClose={() => reset('')}>
        <div className="search-box">
          <Search aria-hidden="true" />
          <input ref={input} role="combobox" aria-label="Search entries, sections and code"
            aria-controls="journal-hits" aria-expanded="true" aria-autocomplete="list"
            aria-activedescendant={hits[active] ? 'hit-' + active : undefined}
            placeholder="Search entries, sections or code…" autoComplete="off" spellCheck={false}
            value={query} onKeyDown={navigate} onChange={event => reset(event.target.value)} />
          {query && <button aria-label="Clear search" onClick={() => { reset(''); input.current.focus() }}>
            <X />
          </button>}
          <button aria-label="Close search" onClick={close}><kbd>Esc</kbd></button>
        </div>
        <div ref={list} className="search-results" id="journal-hits" role="listbox" aria-label="Results">
          {hits.map((hit, i) => (
            <div role="presentation" key={hit.href}>
              {hit.group !== hits[i - 1]?.group && <div className="search-group" role="presentation">{hit.group}</div>}
              <Link href={hit.href} role="option" id={'hit-' + i} aria-selected={active === i}
                tabIndex={-1} onMouseMove={() => setActive(i)} onClick={close}>
                {hit.section ? <Hash aria-hidden="true" /> : <BookOpen aria-hidden="true" />}
                <span className="result-text">
                  <span><Highlight text={hit.title} query={query} /></span>
                  {hit.excerpt && <small><Highlight text={hit.excerpt} query={query} /></small>}
                </span>
                {(hit.chapter || query.trim()) && <span className="result-chapter">
                  <Highlight text={hit.chapter || 'This entry'} query={query} />
                </span>}
                <CornerDownLeft aria-hidden="true" />
              </Link>
            </div>
          ))}
          {!hits.length && (
            <div className="no-hits" role="presentation">
              <strong>No matches found</strong>
              Try a command like PING or a Rust method like trim().
            </div>
          )}
        </div>
        <div className="search-help">
          <span><kbd><ArrowUp /></kbd><kbd><ArrowDown /></kbd> Navigate</span>
          <span><kbd><CornerDownLeft /></kbd> Open</span>
          <span><kbd>{shortcut}</kbd> Search</span>
          <span role="status">{hits.length} {hits.length === 1 ? 'result' : 'results'}</span>
        </div>
      </dialog>
    </>
  )
}
