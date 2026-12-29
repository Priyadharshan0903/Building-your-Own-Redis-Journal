'use client'

import { useState } from 'react'
import { inspectCounter } from './counter-model.mjs'
import { Chain } from './Sketch'

export default function Expiry() {
  const [command, choose] = useState('INCR')
  const [time, setTime] = useState(12)
  const { value, ttl } = inspectCounter(command, time)
  const increment = command === 'INCR'
  return (
    <figure className="drawing expiry" aria-label="Redis expiration simulation">
      <Chain color="blue" title="Start with the same key" items={[
        ['SET hits 1 EX 10', 'at 0 seconds', 'sky', 'update'],
        [increment ? 'INCR hits' : 'SET hits 2', 'at 3 seconds', 'gold', 'inspect'],
        ['GET hits', 'at ' + time + ' seconds', value === null ? 'pink' : 'mint'],
      ]} />
      <div className="experiment">
        <div className="choices" role="group" aria-label="Command at 3 seconds">
          <span>At 3 seconds</span>
          <button aria-pressed={increment} onClick={() => choose('INCR')}>INCR hits</button>
          <button aria-pressed={!increment} onClick={() => choose('SET')}>SET hits 2</button>
        </div>
        <div className="timeline" aria-hidden="true">
          <span>1</span><span style={{ gridColumn: increment ? '2' : '2/4' }}>2</span>
          {increment && <span>Gone</span>}
          <i style={{ left: (time / 12) * 100 + '%' }} />
        </div>
        <div className="ticks" aria-hidden="true"><span>0 s</span><span>3 s</span><span>10 s</span><span>12 s</span></div>
        <label>Inspect at {time} s
          <input type="range" min="0" max="12" step="1" value={time} onChange={e => setTime(e.target.valueAsNumber)} />
        </label>
        <div className="readout" aria-live="polite">
          <code>GET hits → {value === null ? '(nil)' : JSON.stringify(value)}</code>
          <code>TTL hits → {ttl === -2 ? '-2 (missing)' : ttl === -1 ? '-1 (no expiry)' : ttl + ' s'}</code>
        </div>
      </div>
      <figcaption className="walk">This simulation uses a manual clock.
        {' '}{time < 3 ? 'The update has yet to run.' : increment ? 'INCR keeps the original deadline.' : 'SET clears the original deadline.'}
      </figcaption>
    </figure>
  )
}
