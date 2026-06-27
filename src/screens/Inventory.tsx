import { useState } from 'react'
import { Card, Footnote, HeaderActions, PillToggle, ScreenHeader, SearchBox, SectionLabel } from '../components/ui'
import { fastest, inventoryInsights, inventoryKpis, reorder, slowest } from '../data'

export default function Inventory() {
  const [view, setView] = useState('All stock')

  return (
    <div style={{ padding: 28 }}>
      <ScreenHeader
        title="Inventory"
        subtitle="What's in the yard, and how fast it moves"
        right={<PillToggle options={['All stock', 'Raw material', 'Finished']} active={view} onChange={setView} />}
      />

      {/* SEARCH + ACTIONS */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <SearchBox placeholder="Search item, category or location…" width={340} />
        <div style={{ marginLeft: 'auto' }}>
          <HeaderActions />
        </div>
      </div>

      {/* KPI ROW */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 16 }}>
        {inventoryKpis.map((k) => (
          <Card key={k.label} style={{ padding: 20 }}>
            <div
              style={{
                fontSize: 11,
                letterSpacing: '.1em',
                fontWeight: 700,
                color: 'var(--muted)',
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              {k.label}
            </div>
            <div
              className="figure"
              style={{ fontSize: 36, fontWeight: 600, letterSpacing: '-.02em', lineHeight: 1, color: k.color }}
            >
              {k.val}
            </div>
            <div style={{ marginTop: 9, fontSize: 12, color: 'var(--muted)' }}>{k.sub}</div>
          </Card>
        ))}
      </div>

      {/* REORDER NOW + CYCLE HEALTH */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 16, marginBottom: 16 }}>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <SectionLabel>Reorder Now</SectionLabel>
            <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>order before stock runs out</div>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.4fr 1fr 1fr 1.2fr',
              fontSize: 11,
              letterSpacing: '.05em',
              color: 'var(--muted)',
              textTransform: 'uppercase',
              fontWeight: 700,
              padding: '10px 0 6px',
            }}
          >
            <span>Item</span>
            <span style={{ textAlign: 'right' }}>On hand</span>
            <span style={{ textAlign: 'right' }}>Days cover</span>
            <span style={{ textAlign: 'right' }}>Order by</span>
          </div>
          {reorder.map((r) => (
            <div
              key={r.item}
              style={{
                display: 'grid',
                gridTemplateColumns: '1.4fr 1fr 1fr 1.2fr',
                alignItems: 'center',
                padding: '13px 0',
                borderTop: '1px solid var(--border)',
                fontSize: 14,
              }}
            >
              <span style={{ fontWeight: 600 }}>{r.item}</span>
              <span style={{ textAlign: 'right', fontWeight: 600 }}>{r.onhand}</span>
              <span style={{ textAlign: 'right', fontWeight: 700, color: r.coverColor }}>{r.cover}</span>
              <span style={{ textAlign: 'right', fontSize: 12.5, color: r.byColor, fontWeight: 600 }}>{r.by}</span>
            </div>
          ))}
        </Card>

        <Card>
          <SectionLabel style={{ marginBottom: 4 }}>Cycle Health</SectionLabel>
          <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.45, marginBottom: 14 }}>
            Healthy overall — light on clinker, heavy on OPC 53.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <DonutGauge center="62%" caption="in healthy cycle" segments={cycleSegments} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {cycleSegments.map((s) => (
                <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 3, background: s.color, flex: 'none' }} />
                  <span style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{s.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600, marginTop: 16 }}>₹6L of it is slow-moving</div>
        </Card>
      </div>

      {/* FASTEST + SLOWEST */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <MoversList title="Fastest Moving" arrow="▲" arrowColor="var(--up)" rows={fastest} noteWidth={96} valueColor="var(--up)" />
        <MoversList title="Slowest Moving" arrow="▼" arrowColor="var(--down)" rows={slowest} noteWidth={120} valueColor="var(--down)" />
      </div>

      {/* INSIGHTS */}
      <Card>
        <SectionLabel style={{ marginBottom: 6 }}>Insights</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 28px' }}>
          {inventoryInsights.map((ins) => (
            <div key={ins.text} style={{ display: 'flex', gap: 11, padding: '12px 0', borderTop: '1px solid var(--border)' }}>
              <span style={{ color: ins.color, fontSize: 9, flex: 'none', marginTop: 5 }}>●</span>
              <span style={{ fontSize: 13.5, lineHeight: 1.45 }}>{ins.text}</span>
            </div>
          ))}
        </div>
      </Card>

      <Footnote />
    </div>
  )
}

type CycleSegment = { label: string; value: number; color: string }
const cycleSegments: CycleSegment[] = [
  { label: 'Healthy (sold < 15 d)', value: 34, color: 'var(--up)' },
  { label: 'Moderate (15–30 d)', value: 28, color: 'var(--primary)' },
  { label: 'Slow / dead (> 30 d)', value: 38, color: 'var(--accent)' },
]

// Conic-gradient donut: segments are drawn in order, with a hollow centre that
// shows a headline figure.
function DonutGauge({ center, caption, segments }: { center: string; caption: string; segments: CycleSegment[] }) {
  let acc = 0
  const stops = segments
    .map((s) => {
      const from = acc
      acc += s.value
      return `${s.color} ${from}% ${acc}%`
    })
    .join(', ')
  return (
    <div
      style={{
        width: 132,
        height: 132,
        borderRadius: '50%',
        flex: 'none',
        background: `conic-gradient(${stops})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 92,
          height: 92,
          borderRadius: '50%',
          background: 'var(--card)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div className="figure" style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-.02em' }}>
          {center}
        </div>
        <div style={{ fontSize: 10, color: 'var(--muted)', textAlign: 'center', lineHeight: 1.2, marginTop: 2, maxWidth: 72 }}>
          {caption}
        </div>
      </div>
    </div>
  )
}

function MoversList({
  title,
  arrow,
  arrowColor,
  rows,
  noteWidth,
  valueColor,
}: {
  title: string
  arrow: string
  arrowColor: string
  rows: { name: string; days: string; note: string }[]
  noteWidth: number
  valueColor: string
}) {
  return (
    <Card>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
        <span style={{ color: arrowColor }}>{arrow}</span>
        <SectionLabel>{title}</SectionLabel>
      </div>
      {rows.map((f) => (
        <div
          key={f.name}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '13px 0',
            borderTop: '1px solid var(--border)',
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 600 }}>{f.name}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ fontSize: 13.5, fontWeight: 700, color: valueColor }}>{f.days}</span>
            <span style={{ fontSize: 12, color: 'var(--muted)', width: noteWidth, textAlign: 'right' }}>{f.note}</span>
          </span>
        </div>
      ))}
    </Card>
  )
}
