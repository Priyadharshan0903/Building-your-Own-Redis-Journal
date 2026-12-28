'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'

const steps = [
  [
    'Client',
    'The client encodes SET, name and Ada as three strings and sends them over TCP.',
    'SET name Ada',
  ],
  [
    'Server',
    'Redis reads the bytes until it has a complete command, then calls the SET handler.',
    '3 arguments',
  ],
  [
    'Keyspace',
    'The server stores Ada under the key name in memory, replacing any previous value.',
    'name → Ada',
  ],
  [
    'Reply',
    'Redis sends a simple string reply back to the client. The write succeeded.',
    '+OK',
  ],
]

function Diagram({ step }) {
  return (
    <svg
      viewBox="0 0 660 172"
      aria-hidden="true"
      className="write-path"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r=".85" fill="var(--line)" />
        </pattern>
      </defs>
      <rect width="660" height="172" fill="url(#grid)" />
      <g fill="none" stroke="var(--sub)" strokeWidth="1.5">
        <path d="M147 86H269M392 86H510" strokeDasharray="4 6" />
        <path
          d={step === 3 ? 'm159 80-7 6 7 6' : 'm258 80 7 6-7 6m234-12 7 6-7 6'}
        />
      </g>
      <g stroke="currentColor" strokeWidth="1.6" fill="var(--surface)">
        <g className={step === 0 || step === 3 ? 'lit' : ''}>
          <path
            d="M44 45 74 29 147 65V122L117 138 44 102Z"
            fill="var(--face)"
          />
          <path d="M44 45 117 81 147 65M117 81V138" fill="none" />
          <path d="M44 45 117 81V138L44 102Z" />
          <path d="M52 56 109 84V124L52 96Z" fill="var(--bg)" />
          <path d="M31 112 94 143 113 133 50 102Z" fill="var(--face)" />
          <path d="M31 112v6l63 31 19-10v-6M94 143v6" fill="var(--face)" />
          <path d="M45 112l48 24m-42-27 48 24" strokeDasharray="3 3" />
          <path d="M62 72 70 83 62 87M76 94l12 6" fill="none" strokeWidth="3" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${124 + i * 4} ${89 - i * 2}v17`} />
          ))}
        </g>
        <g className={step === 1 ? 'lit' : ''}>
          {[2, 1, 0].map((i) => (
            <g key={i} transform={`translate(330 ${48 + i * 27})`}>
              <path d="M-55 0 0-27 55 0V18L0 46-55 18Z" />
              <path d="M-55 0 0-27 55 0 0 28Z" fill="var(--face)" />
              <path d="M0 28v18M-46 13l23 11" fill="none" />
              {[0, 1, 2].map((k) => (
                <circle
                  key={k}
                  cx={30 + 7 * k}
                  cy={22 - k * 3.5}
                  r="1.4"
                  fill="currentColor"
                />
              ))}
            </g>
          ))}
          <path
            d="m308 48 22-11 22 11-22 11z"
            fill="currentColor"
            stroke="none"
          />
          <path
            d="m319 48 11-5.5 11 5.5-11 5.5z"
            fill="var(--surface)"
            stroke="none"
          />
        </g>
        <g className={step >= 2 ? 'lit' : ''}>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(510 ${81 + i * 16})`}>
              <path
                d="M0 0 115-57v13L0 13Z"
                fill={i === 1 && step >= 2 ? 'currentColor' : 'var(--surface)'}
              />
              <path
                d="M0 0 -8-4 107-61 115-57ZM0 0 -8-4v13l8 4Z"
                fill="var(--face)"
              />
              <path
                d="M44-22v13M9 2l25-12M55-21l46-23"
                stroke={i === 1 && step >= 2 ? 'var(--bg)' : 'currentColor'}
                strokeDasharray={i === 1 && step >= 2 ? undefined : '3 4'}
              />
            </g>
          ))}
        </g>
      </g>
      <g key={step} transform={`translate(${step === 2 ? 452 : 205} 86)`}>
        <path
          className={step === 3 ? 'packet back' : 'packet'}
          d="m-12 0 12-6 12 6-12 6z"
          fill="var(--ink)"
        />
      </g>
    </svg>
  )
}

export default function WritePath() {
  const [step, setStep] = useState(0)
  const [label, text, value] = steps[step]
  const last = step === steps.length - 1
  return (
    <figure className="viz" aria-label="One SET command, step by step">
      <div className="step-head">
        <code>{value}</code>
        <span>
          {step + 1} / {steps.length}
        </span>
      </div>
      <Diagram step={step} />
      <div className="nodes" aria-hidden="true">
        <span>Client</span>
        <span>Redis server</span>
        <span>Keyspace</span>
      </div>
      <figcaption aria-live="polite">
        <strong>{label}</strong> {text}
      </figcaption>
      <div className="step-foot">
        <button disabled={!step} onClick={() => setStep(step - 1)}>
          <ArrowLeft />
          Back
        </button>
        <button
          className="primary"
          onClick={() => setStep(last ? 0 : step + 1)}
        >
          {last ? 'Replay' : 'Next step'}
          {last ? <RotateCcw /> : <ArrowRight />}
        </button>
      </div>
    </figure>
  )
}
