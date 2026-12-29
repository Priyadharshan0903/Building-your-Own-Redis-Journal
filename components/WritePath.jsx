'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { Arrow, Box } from './Sketch'

const steps = [
  'Client A has a name to store. Redis is running, but the key is still missing.',
  'Client A sends three strings over the connection. The command is SET, the key is journal:name and the value is Ada.',
  'The parser separates the three strings and passes them to the SET handler.',
  'Redis stores Ada under the key journal:name in its keyspace.',
  'Redis sends +OK back. Client A disconnects and the value stays in Redis.',
  'Client B sends GET journal:name over a new connection. Redis replies with Ada.',
]

export default function WritePath() {
  const [step, setStep] = useState(0)
  const last = step === steps.length - 1
  const stored = step >= 3
  return (
    <figure className="drawing" aria-label="How a SET command travels through Redis">
      <div className="figure-label">One key, two connections</div>
      <svg viewBox="0 0 560 215" aria-hidden="true">
        <Box x={8} y={19} w={148} h={69} title="Client A"
          note={step === 4 || last ? 'disconnected' : 'SET'} dim={step >= 4} />
        <Box x={8} y={133} w={148} h={69} title="Client B" note={last ? 'Ada' : 'GET'} dim={!last} color="lemon" />
        <Arrow points={[[158, 53],[344, 53]]} label="journal:name  Ada" at={[250, 38]} active={step === 1} dim={step >= 4} />
        <Arrow points={[[346, 81],[160, 81]]} label="+OK" at={[253, 106]} active={step === 4} dim={step !== 4} />
        <Arrow points={[[158, 139],[344, 139]]} label="journal:name" at={[254, 129]} dim={!last} />
        <Arrow points={[[346, 170],[160, 170]]} label="Ada" at={[254, 194]} active={last} dim={!last} />
        <Box x={350} y={13} w={201} h={184} color="mint" />
        <text fontSize="23" x="450" y="49" textAnchor="middle">Redis</text>
        <Box x={367} y={68} w={166} h={76} color={stored ? 'lemon' : 'bg'}
          title={step === 2 ? 'SET handler' : 'journal:name'} note={stored ? 'Ada' : step === 2 ? '3 arguments' : 'missing'} />
        <text fontSize="18" x="450" y="175" textAnchor="middle">server memory</text>
      </svg>
      <figcaption className="walk">
        <div aria-live="polite">{steps[step]}</div>
        <div className="controls">
          <button disabled={!step} aria-label="Previous step" onClick={() => setStep(step - 1)}><ArrowLeft /></button>
          <button className="primary" onClick={() => setStep(last ? 0 : step + 1)}>
            {last ? 'Replay' : step === 4 ? 'Read with B' : step ? 'Next step' : 'Follow SET'}
            {last ? <RotateCcw /> : <ArrowRight />}
          </button>
        </div>
      </figcaption>
    </figure>
  )
}
