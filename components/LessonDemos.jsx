'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { Arrow, InkBox } from './Sketch'

const moments = [
  ['Before the call', 'The listener is ready. Connect the client, then watch which operation waits during the ten seconds of silence.', 'Connect'],
  ['10:00:00', 'The connection is ready. The server accepts it and waits in read(). The client spends ten seconds calculating.', 'Send PING'],
  ['10:00:10', 'PING arrives. In this example the server receives the whole command in one read.', 'Reply PONG'],
  ['10:00:11', 'PONG travels back over the same stream. The next command can use that stream too.', 'Replay'],
]

export function Connection() {
  const [step, setStep] = useState(0)
  const [time, text, action] = moments[step]
  const last = step === moments.length - 1
  return (
    <figure className="drawing" aria-label="Simulate a connection followed by a delayed PING">
      <div className="figure-label">A connection can be silent</div>
      <svg className="sequence" viewBox="0 0 550 240" aria-hidden="true">
        <text x="105" y="25">Client</text>
        <text x="348" y="25">Server</text>
        <path d="M105 38v191M348 38v191" stroke="var(--muted)" strokeDasharray="5 6" fill="none" />
        {[
          ['10:00:00', 'Connect', 'accept() returns'],
          ['10:00:10', 'PING', 'read() returns'],
          ['10:00:11', 'PONG', 'write() replies'],
        ].map(([clock, event, call], i) => {
          const y = 79 + i * 65
          const active = step === i + 1
          return (
            <g key={clock} className={step && !active ? 'faint' : undefined}>
              <text x="45" y={y + 5}>{clock}</text>
              <Arrow points={i === 2 ? [[345,y],[108,y]] : [[108,y],[345,y]]}
                label={event} at={[227,y - 10]} strong={active} active={active} />
              <text x="441" y={y + 5}>{call}</text>
            </g>
          )
        })}
      </svg>
      <figcaption className="walk">
        <div aria-live="polite"><strong>{time}</strong> {text}</div>
        <div className="controls">
          <button disabled={!step} aria-label="Previous step" onClick={() => setStep(step - 1)}><ArrowLeft /></button>
          <button className="primary" onClick={() => setStep(last ? 0 : step + 1)}>
            {action} {last ? <RotateCcw /> : <ArrowRight />}
          </button>
        </div>
      </figcaption>
    </figure>
  )
}

const commands = ['PING', 'HELLO', 'PING', 'QUIT']

export function RequestLoop() {
  const [count, setCount] = useState(0)
  const done = count === commands.length
  const command = commands[count - 1]
  const reply = command === 'PING' ? 'PONG' : 'Unknown command'
  return (
    <figure className="drawing" aria-label="Trace four keyboard commands">
      <div className="figure-label">Try the keyboard loop</div>
      <div className="replay">
        <div className="console">
          <div>Server started...</div>
          {commands.slice(0, count).map((item, i) => (
            <div key={i}>
              <span>&gt; {item}</span>
              <div>{item === 'QUIT' ? 'Client disconnected' : item === 'PING' ? 'PONG' : 'Unknown command'}</div>
            </div>
          ))}
          {done ? 'Server Stopped' : <div>Waiting for Request <i /></div>}
        </div>
        <div className="loop-note">
          {done ? 'break leaves the loop' : 'read_line() waits here'}
          <svg viewBox="0 0 120 55" aria-hidden="true">
            <path d="M113 5Q87 50 8 38m11-10L6 38l10 12" />
          </svg>
        </div>
      </div>
      <figcaption className="walk">
        <div aria-live="polite">{done ? 'Client disconnected. The loop ends and the program prints Server Stopped.'
          : command ? command + ' → ' + reply + '. The next read waits for a new line.'
            : 'Waiting for input. Predict the reply, then send the first line.'}</div>
        <button className="primary" onClick={() => setCount(done ? 0 : count + 1)}>
          {done ? 'Replay' : 'Send ' + commands[count]} {done ? <RotateCcw /> : <ArrowRight />}
        </button>
      </figcaption>
    </figure>
  )
}

export function Slice() {
  const [padded, setPadded] = useState(false)
  const input = padded ? '   hello\n' : 'hello\n'
  const offset = padded ? 3 : 0
  return (
    <figure className="drawing" aria-label="A string and its borrowed slice">
      <div className="memory" data-padded={padded}>
        <div>request · the String owns {input.length} bytes of text</div>
        <InkBox dashed color="blue">
          <div className="bytes" aria-hidden="true">
            {padded && [0,1,2].map(i => <div key={i} className="space" style={{left: (100 * i / 9) + '%'}}>
              <InkBox color="sky">␣</InkBox>
            </div>)}
            <div className="shift">
              {['h','e','l','l','o','\\n'].map((letter, i) => (
                <div key={i}><InkBox color={i === 5 ? 'pink' : 'lemon'}>{letter}</InkBox></div>
              ))}
            </div>
            <div className="indices">{Array.from(input, (_, i) => <span key={i}>{i}</span>)}</div>
            <div className="shift">
              <div className="brace">trimmed · &amp;str</div>
            </div>
          </div>
        </InkBox>
      </div>
      <figcaption className="walk">
        <div aria-live="polite">In <code>{JSON.stringify(input)}</code>, the slice starts at byte {offset}.
          It borrows the five bytes of <code>"hello"</code> and skips the newline.</div>
        <button className="primary" onClick={() => setPadded(!padded)}>
          {padded ? 'Remove spaces' : 'Add three spaces'}
        </button>
      </figcaption>
    </figure>
  )
}
