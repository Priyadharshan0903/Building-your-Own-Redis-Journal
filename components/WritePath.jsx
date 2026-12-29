'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { Arrow, Box, Frame, Bridge, Chain } from './Sketch'

const steps = [
  'Follow the orange arrows across the connection. The command goes to Redis. The reply comes back to the client.',
  'Client A sends three strings over TCP. They are the command SET, the key name and the value Ada.',
  'Redis reads the request. Its parser separates the three strings so the server can run SET.',
  'The server stores Ada under the key name in memory. The entry belongs to the database.',
  'Redis sends +OK back. The client displays OK and can now send another command or disconnect.',
]

export default function WritePath() {
  const [step, setStep] = useState(0)
  const dim = (...visible) => step !== 0 && !visible.includes(step)
  const last = step === steps.length - 1
  return (
    <figure className="drawing" aria-label="How a SET command travels through Redis">
      <div className="panels">
        <Frame title="The client · one terminal" color="blue">
          <Box x={26} y={74} title="SET name Ada" note="type a command" dim={dim(1)} />
          <Arrow points={[[200,112],[279,112]]} label="to" at={[240,99]} dim={dim(1)} />
          <Box x={282} y={74} title="redis-cli" note="encodes the bytes" dim={dim(1)} />
          <Box x={282} y={250} title="redis-cli" note="reads the reply" dim={dim(4)} />
          <Arrow points={[[280,288],[201,288]]} label="shows" at={[240,275]} dim={dim(4)} />
          <Box x={26} y={250} title="OK" note="on your screen" color="mint" dim={dim(4)} />
          <text className="halo" x="240" y="206" fill="var(--blue)" textAnchor="middle" fontSize="21">One TCP connection, both ways</text>
        </Frame>
        <Bridge outbound="request" inbound="reply" send={step === 1} receive={last} />
        <Frame title="The server · Redis" color="green">
          <Box x={26} y={74} title="RESP parser" note="reads 3 strings" color="lemon" dim={dim(1,2)} />
          <Arrow points={[[200,112],[279,112]]} label="calls" at={[240,99]} active={step === 2} dim={dim(2)} />
          <Box x={282} y={74} title="SET" note="handles the write" color="gold" dim={dim(2,3)} />
          <Arrow points={[[368,152],[368,247]]} label="stores" at={[328,206]} active={step === 3} dim={dim(3)} />
          <Box x={282} y={250} title="name = Ada" note="in memory" color="mint" dim={dim(3,4)} />
          <Arrow points={[[280,288],[201,288]]} label="then" at={[240,275]} dim={dim(3,4)} />
          <Box x={26} y={250} title="+OK" note="success reply" color="lemon" dim={dim(4)} />
        </Frame>
      </div>
      <Chain title="After the write" items={[
        ['Client A quits', 'the connection closes', 'pink', 'afterwards'],
        ['Redis keeps Ada', 'the server keeps running', 'mint', 'then'],
        ['Client B reads Ada', 'GET name', 'lilac'],
      ]} />
      <figcaption className="walk">
        <div aria-live="polite">{steps[step]}</div>
        <div className="controls">
          <button disabled={!step} aria-label="Previous step" onClick={() => setStep(step - 1)}><ArrowLeft /></button>
          <button className="primary" onClick={() => setStep(last ? 0 : step + 1)}>
            {last ? 'Replay' : step ? 'Next step' : 'Follow SET'}
            {last ? <RotateCcw /> : <ArrowRight />}
          </button>
        </div>
      </figcaption>
    </figure>
  )
}
