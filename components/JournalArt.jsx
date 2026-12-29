// Drawn in ink on transparent paper so the notebook grid shows through.
function Ground({ x, y, width }) {
  return (
    <g transform={`translate(${x} ${y})`} strokeWidth="1.2" opacity=".55">
      <path d={`M0 0q${width / 2} 5 ${width} -1`} />
      {Array.from({ length: Math.floor(width / 7) }, (_, i) =>
        <path key={i} d={`M${i * 7 + 8} 0l-8 ${4 + (i * 7) % 5}`} />)}
    </g>
  )
}

function Terminal({ command, answer }) {
  return (
    <g transform="translate(24 66) rotate(-4 78 71)">
      <path fill="#c5c3b8" d="M11 9 42 1l98 3q7 0 7 9l-2 99-26 11Z" />
      <path fill="#fffbed" d="M4 16Q4 8 13 8l101 3q8 1 8 10l-1 93q0 10-8 10L9 121q-6-1-6-7Z" />
      <path fill="#e8e4d7" d="M14 24q1-6 7-5l84 2q7 1 6 9l-1 57q0 6-6 6l-83-1q-8-1-8-7Z" />
      <path fill="#303740" d="M19 29q0-4 6-4l76 2q5 1 5 7l-1 47q0 6-5 6l-76-1q-6 0-6-7Z" />
      <g fontSize="17" stroke="none" fill="#f9f9ed">
        <text x="25" y="49">{command}</text>
        <text x="25" y="72" fill="#a6f0bc">{answer}</text>
      </g>
      <path d="M133 26v41m5-43-1 40m-8-36v40M83 107l23 1M14 102h9" strokeWidth="1.8" />
      <circle cx="19" cy="111" r="3.6" fill="#ef705e" />
      <path fill="#ccc9be" d="M27 122v11l75 1 9-10Zm-35 35v7l123 2 1-7Z" />
      <path fill="#fffbed" d="M13 132l93 2 10 25-124-2Z" />
      <path d="m12 138 90 2m-95 4 97 2m-101 5 103 2m-84-19-7 16m17-15-4 13m14-13-2 12m12-12-1 12m11-12 1 12m10-12 1 12m10-12 3 15m7-15 5 17" strokeWidth="1.25" />
    </g>
  )
}

function Database({ label = 'Ada' }) {
  return (
    <g transform="translate(231 68) rotate(5 57 65)">
      {[72, 36, 0].map((y, i) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path d="M2 16 1 47c-2 28 118 30 118 2l1-33" fill={['#e35646','#f77359','#ff9277'][i]} />
          <path d="M2 16C2-6 119-6 120 16s-117 25-118 0Z" fill="#ffc2a5" />
          <path d="m100 37 12-9m-11 14 11-8m-11 13 11-8m-10 13 9-7" strokeWidth="1.35" />
          <path d="M12 33v11m5-8v9" stroke="#fff2dc" strokeWidth="3" />
        </g>
      ))}
      <path d="M14 15Q44 1 91 10" stroke="#fff8db" strokeWidth="3.5" />
      <g transform="rotate(-10 55 72)">
        <path d="m28 55 66-2-2 39-62 1Z" fill="#ffe486" />
        <text x="60" y="81" fill="#242424" fontSize="24" stroke="none" textAnchor="middle">{label}</text>
      </g>
    </g>
  )
}

function Pencil() {
  return (
    <g transform="translate(257 66) rotate(40)">
      <path fill="#ffdb62" d="M0 0h20l-1 130-10 27-10-27Z" />
      <path fill="#fff6de" d="m-1 130 6-5 4 5 5-6 5 6-10 27Z" />
      <path fill="#222" d="m5 146 8 1-4 10Z" />
      <path d="M5 125 6 20m7 105 1-105" strokeWidth="1.25" />
      <path fill="#ff9684" d="M0 14V-2q1-6 10-5 10 0 10 6v15Z" />
      <path fill="#c5d9e5" d="M-1 11h22l-1 10-21-1Z" />
    </g>
  )
}

export function JournalMark() {
  return (
    <svg viewBox="0 0 42 42" width="35" height="35" className="journal-mark" aria-hidden="true"
      stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path fill="#ee6350" d="M3 27 21 18 39 27 21 37 3 31Z" />
      <path fill="#ff9a7c" d="M3 19 21 11 39 20 39 23 21 30 3 23Z" />
      <path fill="#ff715d" d="M3 11 21 3 39 12 39 16 21 23 3 15Z" />
      <path fill="none" d="m3 11 18 8 18-7M3 19l18 8 18-7M3 27l18 7 18-7" />
      <path d="m14 10 8-3 6 3-8 3Z" stroke="none" fill="#fff5df" />
    </svg>
  )
}

export default function JournalArt({ slug }) {
  return (
    <svg className="journal-art" viewBox="0 0 380 248" fill="none" stroke="var(--drawing-ink)"
      strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {slug === 'starting-out' && <>
        <Ground x={15} y={227} width={146} />
        <Ground x={225} y={208} width={120} />
        <path d="M165 151C217 161 133 238 191 211" strokeWidth="4" />
        <path d="m184 203 15-6 6 13-16 7Zm16-3 8-4m-5 10 8-4" fill="#fffbed" />
        <path d="m206 186 1-9m5 12 9-9m-5 15 9-1" stroke="var(--accent)" strokeWidth="2.5" />
        <Terminal command="> SET" answer="OK" />
        <Database />
        <g stroke="var(--accent)">
          <path d="M227 32q45-3 53 31m-11-7 11 7 5-12" />
          <text x="123" y="42" fontSize="24" fill="var(--accent)" stroke="none" transform="rotate(-5 123 42)">Still here!</text>
        </g>
      </>}
      {slug === 'tcp-and-rust' && <>
        <Ground x={15} y={227} width={154} />
        <Terminal command="> PING" answer="PONG" />
        <path fill="#ffe499" d="M184 37q145-11 147 29t-107 41l-39 19 9-21q-40-6-38-35 1-24 28-33Z" />
        <path fill="#c6ecd8" d="M213 132q147-16 148 30 3 43-106 43l-37 14 7-16q-39-4-40-32-1-29 28-39Z" />
        <g fontSize="32" fill="#302c28" stroke="none"><text x="210" y="82">PING</text><text x="235" y="179">PONG</text></g>
        <path d="m340 46 11-10m-7 18 16-4m-90 171 14 8" />
      </>}
      {slug === 'request-loop' && <>
        <Ground x={90} y={223} width={168} />
        <g transform="translate(72 -4)"><Terminal command="> PING" answer="PONG" /></g>
        <path d="M66 172Q14 31 170 30c133-1 200 146 101 172m11-18-13 19 23 5" stroke="var(--accent)" strokeWidth="4" />
        <text x="275" y="41" transform="rotate(9 275 41)" stroke="none" fill="var(--accent)" fontSize="23">again</text>
      </>}
      {slug === 'string-slices' && <>
        <g transform="rotate(-6 178 135)">
          <path d="M28 81 338 79l-3 126-17-6-13 9-15-8-19 8-22-7-14 7-16-6-20 8-18-7-19 7-20-7-13 7-19-7-12 6-21-6-15 5-16-7-18 6Z" fill="#fffaf0" />
          <path d="M45 174h272m-272-60h271" stroke="#abc7d5" strokeWidth="1.6" />
          <path d="m55 128 190 2-3 38-193-2Z" fill="#ffe281" stroke="none" />
          <text x="62" y="161" fontSize="46" letterSpacing="17" fill="#292824" stroke="none">hello</text>
          <text x="259" y="161" fontSize="34" fill="#a64035" stroke="none">{'\\n'}</text>
          <path d="M58 120v-13l188 3v8" stroke="#a64035" />
        </g>
        <text x="77" y="60" fontSize="26" fill="var(--accent)" transform="rotate(-6 77 60)" stroke="none">5 bytes</text>
        <path d="M165 52q39-1 42 29m-9-9 9 9 5-12" stroke="var(--accent)" />
      </>}
      {slug === 'expiration' && <>
        <Ground x={51} y={209} width={264} />
        <g transform="translate(-169 -5)"><Database label="hits" /></g>
        <g transform="translate(239 133)">
          <circle r="78" fill="#ffe699" />
          <circle r="67" fill="#fff9e7" />
          {Array.from({length:12},(_,i) => <path key={i} d="M0-59v7" transform={'rotate(' + i * 30 + ')'} />)}
          <path d="M0-42 0 0 37 1" strokeWidth="5" />
          <path stroke="#dc4d3a" d="M0 0 44-23" />
          <circle r="5" fill="#fb846b" />
          <path d="m56-66 9-19m3 27 17-12m-6 24 18-4" />
        </g>
      </>}
      {slug === 'roadmap' && <>
        <g transform="translate(48 36) rotate(-4 96 81)">
          <path d="M10 12h147v180H10Z" fill="#f07865" />
          <path d="M6 2h144v181H6Z" fill="#fffbed" />
          {[0,1,2,3].map(i => <g key={i} transform={'translate(0 '+(i*36)+')'}>
            <path d="M28 28h17v17H28ZM59 38h65" />
            {i<2 && <path d="m30 34 7 7 14-20" stroke="#22825a" strokeWidth="4" />}
          </g>)}
          <path d="M15 18H1m14 22H1m14 22H1m14 22H1m14 22H1m14 22H1m14 22H1m14 22H1" />
        </g>
        <g transform="translate(60 0) rotate(3 242 144)"><Pencil /></g>
      </>}
    </svg>
  )
}
