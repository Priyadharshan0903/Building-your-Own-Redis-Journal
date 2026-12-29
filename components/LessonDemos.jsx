'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw, Server, SquareTerminal } from 'lucide-react'
import styles from './Conversation.module.css'

const sequence = [
  {
    time: 'Listening',
    label: 'accept()',
    text: 'The server is waiting. Predict when accept() will return, then connect the client.',
    action: 'Connect',
  },
  {
    time: '10:00:00',
    label: 'Connected',
    text: 'accept() returns a stream. The client stays silent for ten seconds while read() waits.',
    action: 'Send PING',
  },
  {
    time: '10:00:10',
    label: 'PING',
    text: 'The client sends PING. In this example the server reads the whole request in one go.',
    action: 'Reply PONG',
  },
  {
    time: '10:00:11',
    label: 'PONG',
    text: 'The reply travels back over the same connection. The server can read another command.',
    action: 'Replay',
  },
]

export function Connection() {
  const [step, setStep] = useState(0)
  const { time, label, text, action } = sequence[step]
  const last = step === sequence.length - 1

  return (
    <figure className="viz" aria-label="TCP connection simulation">
      <div className="step-head">
        <code>{time}</code>
        <span>Simulation · {step + 1} / {sequence.length}</span>
      </div>
      <div className={styles.network} aria-hidden="true">
        <div><SquareTerminal />Client</div>
        <div className={styles.link} data-connected={step > 0}>
          <code>{label}</code>
          {step > 0 && (
            <span key={step} className={styles.message} data-reply={last}>
              {last ? <ArrowLeft /> : <ArrowRight />}
            </span>
          )}
        </div>
        <div><Server />Server</div>
      </div>
      <figcaption aria-live="polite" aria-atomic="true">
        <strong>{label}</strong> {text}
      </figcaption>
      <div className="step-foot">
        <button disabled={step === 0} onClick={() => setStep(step - 1)}>
          <ArrowLeft /> Back
        </button>
        <button className="primary" onClick={() => setStep(last ? 0 : step + 1)}>
          {action} {last ? <RotateCcw /> : <ArrowRight />}
        </button>
      </div>
    </figure>
  )
}

export function Slice() {
  const [padded, setPadded] = useState(false)
  const input = padded ? '   hello\n' : 'hello\n'
  const offset = padded ? 3 : 0

  return (
    <figure className="viz" aria-label="A borrowed string slice">
      <div className="step-head">
        <code>request.trim()</code>
        <span>Simulation</span>
      </div>
      <div className={styles.memory} data-padded={padded} aria-hidden="true">
        <code>request = {JSON.stringify(input)}</code>
        <div className={styles.offsets}>
          {Array.from(input, (_, i) => <span key={i}>{i}</span>)}
        </div>
        <div className={styles.cells}>
          {padded && <div className={styles.spaces}><span>␣</span><span>␣</span><span>␣</span></div>}
          <div className={styles.slice}>
            {Array.from('hello', (letter, i) => <span key={i}>{letter}</span>)}
            <span>\n</span>
          </div>
        </div>
        <div className={styles.pointer}><code>↑ trimmed</code></div>
      </div>
      <figcaption aria-live="polite" aria-atomic="true">
        With {offset} leading spaces, <code>trimmed</code> starts at byte {offset} of{' '}
        <code>request</code>. It borrows the five bytes of <code>"hello"</code> and skips the newline.
      </figcaption>
      <div className="step-foot">
        <code>{input.length} bytes</code>
        <button className="primary" onClick={() => setPadded(!padded)}>
          {padded ? 'Remove spaces' : 'Add three spaces'}
        </button>
      </div>
    </figure>
  )
}
