import type { ChartSpec } from './content'

export type Tone = {
  accent: string
  soft: string
  ink: string
  muted: string
  line: string
  mono?: string
}

/** Renders **bold** runs inside copy strings. */
export function Rich({ text }: { text: string }) {
  const parts = text.split('**')
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-medium tabular-nums text-[var(--accent)]">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  )
}

export function Bars({
  spec,
  tone,
  height = 190,
  compact = false,
}: {
  spec: Extract<ChartSpec, { kind: 'bars' }>
  tone: Tone
  height?: number
  compact?: boolean
}) {
  const w = compact ? 380 : 560
  const h = height
  const n = spec.values.length
  const max = Math.max(...spec.values) * 1.16
  const base = h - 26
  const top = 16
  const span = base - top
  const gap = n > 8 ? 6 : 12
  const bw = (w - gap * (n - 1)) / n
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label={spec.labels.join(', ')}>
      <line x1={0} y1={base} x2={w} y2={base} stroke={tone.line} strokeWidth={1} />
      {spec.values.map((v, i) => {
        const bh = Math.max(2, (span * v) / max)
        const x = i * (bw + gap)
        const y = base - bh
        const on = !spec.highlight || spec.highlight.includes(i)
        return (
          <g key={i}>
            <rect x={x} y={y} width={bw} height={bh} fill={on ? tone.accent : tone.soft} />
            <text x={x + bw / 2} y={y - 7} textAnchor="middle" fontSize={11} fill={tone.ink} fontFamily="Inter Variable, Inter, sans-serif">
              {v}
              {spec.unit ?? '%'}
            </text>
            <text x={x + bw / 2} y={base + 15} textAnchor="middle" fontSize={10} fill={tone.muted} fontFamily="Inter Variable, Inter, sans-serif">
              {spec.labels[i]}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function Meter({
  spec,
  tone,
  compact = false,
}: {
  spec: Extract<ChartSpec, { kind: 'meter' }>
  tone: Tone
  compact?: boolean
}) {
  const pct = (100 * spec.part) / spec.total
  const w = compact ? 380 : 560
  return (
    <svg viewBox={`0 0 ${w} 120`} className="w-full" role="img" aria-label={`${spec.part} of ${spec.total} late`}>
      <text x={0} y={26} fontSize={26} fill={tone.ink} fontFamily="Inter Variable, Inter, sans-serif">
        {spec.part.toLocaleString()}
      </text>
      <text x={w} y={26} textAnchor="end" fontSize={16} fill={tone.accent} fontFamily="Inter Variable, Inter, sans-serif">
        {pct.toFixed(1)}% late
      </text>
      <text x={0} y={44} fontSize={10} fill={tone.muted} fontFamily="Inter Variable, Inter, sans-serif">
        {spec.left}
      </text>
      <rect x={0} y={56} width={w} height={22} fill={tone.soft} />
      <rect x={0} y={56} width={(w * spec.part) / spec.total} height={22} fill={tone.accent} />
      <text x={0} y={100} fontSize={10} fill={tone.muted} fontFamily="Inter Variable, Inter, sans-serif">
        ARRIVED LATE
      </text>
      <text x={w} y={100} textAnchor="end" fontSize={10} fill={tone.muted} fontFamily="Inter Variable, Inter, sans-serif">
        {spec.right}
      </text>
    </svg>
  )
}

export function Curve({ spec, tone, height = 200 }: { spec: Extract<ChartSpec, { kind: 'curve' }>; tone: Tone; height?: number }) {
  const w = 560
  const h = height
  const pad = 30
  const base = h - 24
  const top = 30
  const span = base - top
  const n = spec.values.length
  const pts = spec.values.map((v, i) => ({
    x: pad + ((w - 2 * pad) / (n - 1)) * i,
    y: base - (span * v) / 100,
    v,
  }))
  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ')
  const area = `${d} L${pts[n - 1].x},${base} L${pts[0].x},${base} Z`
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="Cumulative share of revenue by customer decile">
      <path d={area} fill={tone.accent} opacity={0.12} />
      <line x1={0} y1={base} x2={w} y2={base} stroke={tone.line} />
      <path d={d} fill="none" stroke={tone.accent} strokeWidth={2} />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={3} fill={tone.accent} />
          {(i === 0 || i === 1 || i === n - 1) && (
            <text
              x={p.x}
              y={p.y - 10}
              fontSize={11}
              fill={tone.ink}
              textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}
              fontFamily="Inter Variable, Inter, sans-serif"
            >
              {p.v}%
            </text>
          )}
          <text
            x={p.x}
            y={base + 15}
            fontSize={10}
            fill={tone.muted}
            textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}
            fontFamily="Inter Variable, Inter, sans-serif"
          >
            {spec.labels[i]}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function Stats({ spec, tone }: { spec: Extract<ChartSpec, { kind: 'stats' }>; tone: Tone }) {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
      {spec.items.map((it) => (
        <div key={it.label} className="border-t pt-3" style={{ borderColor: tone.line }}>
          <div className="text-[24px] font-semibold tabular-nums" style={{ color: tone.ink }}>
            {it.value}
          </div>
          <div className="mt-2 text-[12.5px]" style={{ color: tone.muted }}>
            {it.label}
          </div>
        </div>
      ))}
    </div>
  )
}

export function Figure({
  spec,
  tone,
  height,
  compact,
}: {
  spec: ChartSpec
  tone: Tone
  height?: number
  compact?: boolean
}) {
  if (spec.kind === 'bars') return <Bars spec={spec} tone={tone} height={height} compact={compact} />
  if (spec.kind === 'meter') return <Meter spec={spec} tone={tone} compact={compact} />
  if (spec.kind === 'curve') return <Curve spec={spec} tone={tone} height={height} />
  if (spec.kind === 'stats') return <Stats spec={spec} tone={tone} />
  return <img src={spec.src} alt={spec.alt} className="w-full border" style={{ borderColor: tone.line }} />
}
