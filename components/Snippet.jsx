'use client'

import { useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

export default function Snippet({ children }) {
  const pre = useRef(null)
  const [status, setStatus] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(pre.current.textContent.trimEnd())
      setStatus('Copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(pre.current)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      setStatus('Selected')
    }
  }
  return (
    <div className="snippet">
      <pre ref={pre}>{children}</pre>
      <button title="Copy code" aria-label="Copy code" onClick={copy}
        onBlur={() => setStatus('')} onMouseLeave={() => setStatus('')}>
        <span role="status">{status}</span>
        {status === 'Copied' ? <Check /> : <Copy />}
      </button>
    </div>
  )
}
