'use client'

import { useState } from 'react'
import { inspectCounter } from './counter-model.mjs'

export default function Expiry() {
  const [command, choose] = useState('INCR')
  const [time, setTime] = useState(12)
  const { value, ttl } = inspectCounter(command, time)
  const increment = command === 'INCR'
  return (
    <figure className="viz expiry" aria-label="Redis expiration simulation">
      <div className="step-head">
        <code>SET hits 1 EX 10</code>
        <span>0 s</span>
      </div>
      <div className="choices" role="group" aria-label="Command at 3 seconds">
        <button aria-pressed={increment} onClick={() => choose('INCR')}>
          INCR hits
        </button>
        <button aria-pressed={!increment} onClick={() => choose('SET')}>
          SET hits 2
        </button>
        <span>3 s</span>
      </div>
      <div
        className="timeline"
        aria-label={
          increment
            ? 'The key expires at 10 seconds'
            : 'The key stays after 10 seconds'
        }
      >
        <span>1</span>
        <span style={{ gridColumn: increment ? '2' : '2/4' }}>2</span>
        {increment && <span className="gone">Gone</span>}
        <i style={{ left: (time / 12) * 100 + '%' }} />
      </div>
      <div className="ticks" aria-hidden="true">
        <span>0 s</span>
        <span>3 s</span>
        <span>10 s</span>
        <span>12 s</span>
      </div>
      <label>
        Inspect at {time} s
        <input
          type="range"
          min="0"
          max="12"
          step="1"
          value={time}
          onChange={(e) => setTime(e.target.valueAsNumber)}
        />
      </label>
      <div className="readout" aria-live="polite">
        <div>
          <code>GET hits</code>
          <strong>{value === null ? '(nil)' : JSON.stringify(value)}</strong>
        </div>
        <div>
          <code>TTL hits</code>
          <strong>
            {ttl === -2
              ? '-2 (missing)'
              : ttl === -1
                ? '-1 (no expiry)'
                : ttl + ' s'}
          </strong>
        </div>
      </div>
      <figcaption>
        {increment
          ? 'INCR keeps the original deadline.'
          : 'SET clears the original deadline.'}{' '}
        This simulation uses a manual clock.
      </figcaption>
    </figure>
  )
}
