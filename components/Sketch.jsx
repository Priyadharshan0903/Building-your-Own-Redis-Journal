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
