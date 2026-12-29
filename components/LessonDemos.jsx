'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { Arrow, Box, Bridge, Chain, Frame, InkBox } from './Sketch'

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
      <div className="panels">
        <Frame title="Client · redis-cli" color="blue">
          <Box x={26} y={74} title="Connect" note="10:00:00" />
          <Arrow points={[[200,112],[279,112]]} label="10 sec" at={[240,99]} />
          <Box x={282} y={74} title="PING" note="10:00:10" color="gold" dim={step === 1} />
          <Box x={26} y={250} title="PONG" note="10:00:11" color="mint" dim={step > 0 && !last} />
          <Arrow points={[[280,288],[201,288]]} label="shows" at={[240,275]} dim={step > 0 && !last} />
          <Box x={282} y={250} title="Read reply" note="same connection" dim={step > 0 && !last} />
        </Frame>
        <Bridge outbound="PING" inbound="PONG" send={step === 2} receive={last} />
        <Frame title="Server · two different waits" color="green">
          <Box x={282} y={74} title="accept()" note="wait for a client" color="lemon" />
          <Arrow points={[[280,112],[201,112]]} label="stream" at={[240,99]} active={step === 1} />
          <Box x={26} y={74} title="read()" note="wait for bytes" color="gold" />
          <Arrow points={[[112,152],[112,247]]} label="command" at={[171,206]} dim={step === 1} />
          <Box x={26} y={250} title="write()" note="send the reply" color="mint" dim={step === 1} />
          <Arrow points={[[200,288],[279,288]]} label="then" at={[240,275]} dim={step > 0 && !last} />
          <Box x={282} y={250} title="read()" note="wait again" color="lemon" dim={step > 0 && !last} />
        </Frame>
      </div>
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
      <div className="panels compact">
        <Frame title="The keyboard · one line at a time" color="blue">
          {commands.map((item, i) => {
            const left = i === 0 || i === 3
            return <Box key={i} x={left ? 26 : 282} y={i < 2 ? 74 : 250}
              title={item} note={'input ' + (i + 1)}
              color={i === 3 ? 'pink' : count === i + 1 ? 'gold' : 'sky'}
              dim={count > 0 && count !== i + 1} />
          })}
          <Arrow points={[[200,112],[279,112]]} />
          <Arrow points={[[368,152],[368,247]]} />
          <Arrow points={[[280,288],[201,288]]} />
        </Frame>
        <Frame title="The loop · one pass per line" color="green">
          <Box x={26} y={74} title="read_line()" note="wait for input" />
          <Arrow points={[[200,112],[279,112]]} label="trim" at={[240,99]} />
          <Box x={282} y={74} title="Check input" note={command || 'which command?'} color="gold" />
          <Arrow points={[[368,152],[368,247]]} label="QUIT" at={[334,206]} dim={count && !done} active={done} />
          <Box x={282} y={250} title="break" note="leave the loop" color="pink" dim={count && !done} />
          <Arrow points={[[295,153],[196,248]]} label="other" at={[224,192]} dim={done} />
          <Box x={26} y={250} title="Print reply" note={count && !done ? reply : 'PONG or error'} color="mint" dim={done} />
          <Arrow points={[[112,248],[112,153]]} label="again" at={[71,206]} dim={done} active={count > 0 && !done} key={count} />
        </Frame>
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

export function Plan() {
  return (
    <figure className="drawing" aria-label="Redis learning sequence">
      <Chain color="blue" title="Start with Redis" items={[
        ['Two clients', 'write and disconnect', 'sky', 'trace'],
        ['One request', 'follow the bytes', 'lemon', 'test'],
        ['A restart', 'find what survives', 'pink'],
      ]} />
      <Chain color="green" title="Build it again in Rust" items={[
        ['Input loop', 'answer PING', 'sky', 'parse'],
        ['RESP', 'join partial reads', 'gold', 'store'],
        ['Two clients', 'share a keyspace', 'mint'],
      ]} />
    </figure>
  )
}
