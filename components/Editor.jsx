'use client'

import { useId, useRef, useState } from 'react'
import { Check, Copy, SquareTerminal, WrapText } from 'lucide-react'

function FileIcon({ lang }) {
  if (lang !== 'rust') return <SquareTerminal aria-hidden="true" />
  return (
    <svg className="rust-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="3">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="10.5" strokeDasharray="2.2 2.2" />
      </g>
      <path fill="currentColor" fillRule="evenodd" d="M6 7h7q5 0 4 4l-1.5 1.5q2 .2 2 3H19V17h-4q-1-.4-1-2.3 0-1.4-2-1.4h-1V15h1v2H6v-2h2V9H6Zm5 2v2.3h2q2.2-1 0-2.3Z"/>
    </svg>
  )
}

export default function Editor({ panels }) {
  const id = useId()
  const editor = useRef(null)
  const [active, setActive] = useState(0)
  const [wrap, setWrap] = useState(false)
  const [status, setStatus] = useState('')
  const paired = panels.length > 1

  function onKeyDown(event, index) {
    const next = { ArrowRight: (index + 1) % panels.length, ArrowLeft: (index + panels.length - 1) % panels.length,
      Home: 0, End: panels.length - 1 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    editor.current.querySelectorAll('[role="tab"]')[next].focus()
  }

  async function copy() {
    const code = editor.current.querySelector('div:not([hidden]).editor-pane code')
    try {
      await navigator.clipboard.writeText(code.textContent)
      setStatus('Copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(code)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      setStatus('Selected')
    }
  }

  return (
    <div ref={editor} className={'snippet' + (wrap ? ' wrapped' : '')}>
      <div className="editor-bar">
        {paired ? (
          <div className="editor-tabs" role="tablist" aria-label="Example">
            {panels.map(({ name, lang }, i) => (
              <button key={i} id={id + '-tab-' + i} className="editor-tab" role="tab"
                aria-selected={active === i} tabIndex={active === i ? 0 : -1}
                aria-controls={id + '-panel-' + i} onClick={() => setActive(i)}
                onKeyDown={event => onKeyDown(event, i)}>
                <FileIcon lang={lang} />{name}
              </button>
            ))}
          </div>
        ) : (
          <span className="editor-tab"><FileIcon lang={panels[0].lang} />{panels[0].name}</span>
        )}
        <div className="editor-actions">
          <button title="Toggle word wrap" aria-label="Toggle word wrap" aria-pressed={wrap}
            onClick={() => setWrap(!wrap)}><WrapText /></button>
          <button title="Copy code" aria-label="Copy code" onClick={copy}
            onBlur={() => setStatus('')} onMouseLeave={() => setStatus('')}>
            <span role="status">{status}</span>
            {status === 'Copied' ? <Check /> : <Copy />}
          </button>
        </div>
      </div>
      {panels.map(({ name, content }, i) => (
        <div key={i} className="editor-pane" hidden={active !== i} id={id + '-panel-' + i}
          role={paired ? 'tabpanel' : 'group'} tabIndex={0} aria-label={name}>
          {content}
        </div>
      ))}
    </div>
  )
}
