'use client'

import { useEffect, useRef } from 'react'
import { ArrowUp } from 'lucide-react'

// An ink drawing of Ferris, Karen Rustad Tölva's CC0 mascot (rustacean.net).
function Ferris() {
  return (
    <svg className="ferris" viewBox="0 0 94 64" fill="#ff7848" stroke="#39241d"
      strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {[false, true].map(right => (
        <g key={String(right)} transform={right ? 'translate(94 0) scale(-1 1)' : undefined}>
          <path className="feet" d="M30 39 13 46 10 57l9-7 11-2m6-3-11 8 1 8 6-6 9-5"/>
          <g className="claw">
            <path d="M26 33 13 28l-1 7q4 7 14 6Z"/>
            <path d="M19 29Q21 18 12 13l-1 11-8-8C-1 28 5 38 15 35Z"/>
          </g>
        </g>
      ))}
      <path d="m20 31-3-8 8 1-1-10 9 4 3-11 7 6 6-10 5 11 10-6 1 11 9-3-3 11 7 1-5 9Q71 54 47 54T20 31Z"/>
      <path d="M26 41q20 14 42-1-4 11-21 11T26 41Z" fill="#eb532e" stroke="none"/>
      <g fill="#29221f" stroke="none">
        {[36, 58].map(x => (
          <g key={x}>
            <ellipse cx={x} cy="31" rx="5.3" ry="7.4"/>
            <circle cx={x + 1.4} cy="28.3" r="2" fill="#fff"/>
          </g>
        ))}
      </g>
      <path d="M43 39q4 5 9-.5" fill="none"/>
      <path d="m27 38 3 1m35 0 3-1" stroke="#ffbf92" strokeWidth="3"/>
    </svg>
  )
}

export default function FerrisTrail() {
  const trail = useRef(null)
  useEffect(() => {
    const node = trail.current
    let frame, idle, previous
    function measure() {
      const limit = document.documentElement.scrollHeight - window.innerHeight
      const progress = limit > 0 ? Math.max(0, Math.min(1, window.scrollY / limit)) : 0
      if (previous === progress) return
      node.style.setProperty('--progress', progress)
      node.toggleAttribute('data-done', limit > 0 && window.scrollY >= limit - 1)
      if (previous !== undefined) {
        node.toggleAttribute('data-moving', true)
        clearTimeout(idle)
        idle = setTimeout(() => node.removeAttribute('data-moving'), 160)
      }
      previous = progress
    }
    function schedule() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }
    measure()
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
      clearTimeout(idle)
    }
  }, [])

  function backToTop() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    trail.current.closest('header').querySelector('.brand').focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' })
  }

  return (
    <div className="trail" ref={trail}>
      <div className="trail-path" aria-hidden="true" />
      <svg className="pennant" viewBox="0 0 27 32" fill="none" stroke="var(--ink)"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 30 5 2m-4 28h9" />
        <path d="M5 3q6-3 10 0t10 0l-2 12q-4 3-10 0t-9 0Z" fill="#ff775b"/>
      </svg>
      <div className="walker">
        <button type="button" onClick={backToTop} aria-label="Back to top" title="Back to top with Ferris">
          <Ferris />
          <span aria-hidden="true">Back to top <ArrowUp /></span>
        </button>
      </div>
    </div>
  )
}
