import rough from 'roughjs'

const pen = rough.generator()

// Seed each stroke so the server and browser draw the same lines.
function Stroke({ shape, dashed }) {
  return shape.sets.map((set, i) => {
    const filled = set.type === 'fillPath'
    return (
      <path key={i} d={pen.opsToPath(set, 1)}
        fill={filled ? shape.options.fill : 'none'}
        stroke={filled ? 'none' : shape.options.stroke}
        strokeWidth={shape.options.strokeWidth}
        strokeDasharray={dashed ? '9 8' : undefined}
        strokeLinecap="round" strokeLinejoin="round" />
    )
  })
}

function rectangle(x, y, w, h, fill, stroke) {
  return pen.rectangle(x, y, w, h, {
    seed: x * 57 + y * 19 + w + h,
    roughness: 1.1, strokeWidth: 1.65, fillStyle: 'solid', fill, stroke,
  })
}

export function Frame({ title, color, children, height = 376 }) {
  const ink = 'var(--' + color + ')'
  return (
    <svg className="frame" viewBox={'0 0 480 ' + height} role="img" aria-label={title}>
      <text x="18" y="24" fontSize="24" fill={ink}>{title}</text>
      <Stroke dashed shape={rectangle(6, 36, 468, height - 44, undefined, ink)} />
      {children}
    </svg>
  )
}

export function Box({ x, y, w = 172, h = 76, title, note, color = 'sky', dim }) {
  return (
    <g className={dim ? 'faint' : undefined}>
      <Stroke shape={rectangle(x, y, w, h, 'var(--' + color + ')', 'var(--ink)')} />
      <g textAnchor="middle" fill="var(--ink)">
        <text x={x + w / 2} y={y + h / 2 - (note ? 3 : -7)} fontSize="23">{title}</text>
        {note && <text x={x + w / 2} y={y + h / 2 + 21} fontSize="18">{note}</text>}
      </g>
    </g>
  )
}

export function Arrow({ points, label, at, strong, active, dim }) {
  const [x, y] = points.at(-1)
  const [u, v] = points.at(-2)
  const angle = Math.atan2(y - v, x - u) * 180 / Math.PI
  const color = strong ? 'var(--orange)' : 'var(--ink)'
  const shape = pen.linearPath(points, {
    seed: x + y * 12, roughness: 0.9, stroke: color, strokeWidth: strong ? 3 : 1.55,
  })
  return (
    <g className={dim ? 'faint' : undefined}>
      <Stroke shape={shape} />
      <path d="M-12 -6 0 0 -12 6" fill="none" stroke={color}
        strokeWidth={strong ? 3.4 : 2} strokeLinecap="round"
        transform={'translate(' + x + ' ' + y + ') rotate(' + angle + ')'} />
      {label && <text className="halo" textAnchor="middle" x={at[0]} y={at[1]}
        fontSize="18" fill={strong ? color : 'var(--purple)'}>{label}</text>}
      {active && <circle className="traveller" r="5" fill={color} cx={x} cy={y}
        style={{ '--dx': (points[0][0] - x) + 'px', '--dy': (points[0][1] - y) + 'px' }} />}
    </g>
  )
}

// The centre arrows turn vertically when the two drawings stack on a phone.
export function Bridge({ outbound, inbound, send, receive }) {
  return (
    <div className="bridge">
      <svg viewBox="0 0 152 376" className="wide" aria-hidden="true">
        <Arrow points={[[0, 112], [148, 112]]} label={outbound} at={[76, 96]} strong active={send} />
        <Arrow points={[[152, 288], [4, 288]]} label={inbound} at={[76, 272]} strong active={receive} />
      </svg>
      <svg viewBox="0 0 480 88" className="narrow" aria-hidden="true">
        <Arrow points={[[132, 2], [132, 84]]} label={outbound} at={[203, 47]} strong active={send} />
        <Arrow points={[[344, 86], [344, 4]]} label={inbound} at={[297, 47]} strong active={receive} />
      </svg>
    </div>
  )
}

// A flexible ink outline behind HTML keeps long labels readable at narrow widths.
export function InkBox({ children, color, dashed = false }) {
  return (
    <div className={dashed ? 'ink-frame' : 'ink-box'}>
      <svg aria-hidden="true" viewBox={dashed ? '0 0 920 150' : '0 0 240 96'} preserveAspectRatio="none">
        <Stroke dashed={dashed} shape={rectangle(4, 4, dashed ? 912 : 232, dashed ? 142 : 88,
          dashed ? undefined : 'var(--' + color + ')',
          dashed ? 'var(--' + color + ')' : 'var(--ink)')} />
      </svg>
      {children}
    </div>
  )
}

export function Chain({ title, items, color = 'rose' }) {
  return (
    <div className="chain">
      <div style={{ color: 'var(--' + color + ')' }}>{title}</div>
      <InkBox dashed color={color}>
        {items.map(([name, note, shade, verb]) => (
          <div className="chain-link" key={name}>
            <InkBox color={shade}><span>{name}</span><small>{note}</small></InkBox>
            {verb && <div className="verb">{verb}
              <svg viewBox="0 0 100 18" aria-hidden="true">
                <Arrow points={[[2, 9], [96, 9]]} />
              </svg>
            </div>}
          </div>
        ))}
      </InkBox>
    </div>
  )
}
