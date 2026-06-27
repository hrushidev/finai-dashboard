import { useState } from 'react'
import { Card, Footnote, InsightRow, PillToggle, ScreenHeader, SectionLabel } from '../components/ui'
import { itemMix, salesInsights, salesTrend, slipping, topCustomers } from '../data'

export default function Sales() {
  const [view, setView] = useState('Items')

  return (
    <div style={{ padding: 28 }}>
      <ScreenHeader
        title="Sales"
        subtitle="Where the business is moving — this month vs last year"
        right={<PillToggle options={['Customers', 'Items', 'Regions']} active={view} onChange={setView} />}
      />

      {/* KPI ROW */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 16 }}>
        <SimpleKpi label="Revenue (MTD)" value="₹68.5L" delta="▲ 12%" note="vs April" deltaColor="var(--up)" />
        <SimpleKpi label="Gross Profit (MTD)" value="₹15.4L" delta="▲ 14.1%" note="vs April" deltaColor="var(--up)" />
        <SimpleKpi label="Active Customers" value="14" delta="▲ 2 more" note="vs April" deltaColor="var(--up)" />
        <SimpleKpi label="Top Item" value="OPC 43" delta="▲ 9%" note="share of sales" deltaColor="var(--up)" />
      </div>

      {/* REVENUE TREND */}
      <Card style={{ padding: 24, marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <SectionLabel>Revenue Trend</SectionLabel>
          <div style={{ display: 'flex', gap: 18, fontSize: 12, color: 'var(--muted)' }}>
            <LegendSwatch color="var(--primary)" label="This year" />
            <LegendSwatch color="var(--accent)" label="Last year" />
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 10,
            height: 180,
            paddingBottom: 24,
            position: 'relative',
          }}
        >
          {salesTrend.map((t) => (
            <div
              key={t.m}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                height: '100%',
                justifyContent: 'flex-end',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, width: '100%', height: '100%', justifyContent: 'center' }}>
                <div style={{ width: '38%', background: 'var(--primary)', borderRadius: '4px 4px 0 0', height: t.tyH }} />
                <div style={{ width: '38%', background: 'var(--accent)', borderRadius: '4px 4px 0 0', height: t.lyH }} />
              </div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 8, position: 'absolute', bottom: 0 }}>{t.m}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* TOP CUSTOMERS + ITEM MIX */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <Card>
          <SectionLabel style={{ marginBottom: 6 }}>Top Customers</SectionLabel>
          {topCustomers.map((c) => (
            <div
              key={c.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                padding: '13px 0',
                borderTop: '1px solid var(--border)',
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 600 }}>{c.name}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span style={{ fontSize: 13.5, fontWeight: 700, color: c.color }}>
                  {c.arrow} {c.pct}
                </span>
                <span style={{ fontSize: 12, color: 'var(--muted)', width: 64, textAlign: 'right' }}>{c.note}</span>
              </div>
            </div>
          ))}
        </Card>

        <Card>
          <SectionLabel style={{ marginBottom: 14 }}>Item Mix &amp; Trend</SectionLabel>
          {itemMix.map((it) => (
            <div key={it.name} style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
                <span style={{ fontSize: 13.5, fontWeight: 600 }}>{it.name}</span>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: it.color }}>
                  {it.arrow} {it.dir}
                </span>
              </div>
              <Bar width={it.w} />
            </div>
          ))}
        </Card>
      </div>

      {/* SLIPPING + INSIGHTS */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Card>
          <SectionLabel style={{ marginBottom: 6 }}>Slipping Customers</SectionLabel>
          {slipping.map((s) => (
            <div
              key={s.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '13px 0',
                borderTop: '1px solid var(--border)',
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 600 }}>{s.name}</div>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--down)' }}>▼ {s.pct}</span>
            </div>
          ))}
        </Card>

        <Card>
          <SectionLabel style={{ marginBottom: 6 }}>Insights</SectionLabel>
          {salesInsights.map((ins) => (
            <InsightRow key={ins.text} color={ins.color} icon={ins.icon} text={ins.text} />
          ))}
        </Card>
      </div>

      <Footnote />
    </div>
  )
}

export function SimpleKpi({
  label,
  value,
  delta,
  note,
  deltaColor,
}: {
  label: string
  value: string
  delta: string
  note: string
  deltaColor: string
}) {
  return (
    <Card>
      <div
        style={{
          fontSize: 12,
          letterSpacing: '.12em',
          fontWeight: 700,
          color: 'var(--muted)',
          textTransform: 'uppercase',
          marginBottom: 12,
        }}
      >
        {label}
      </div>
      <div className="figure" style={{ fontSize: 44, fontWeight: 600, letterSpacing: '-.02em', lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ marginTop: 10, fontSize: 13 }}>
        <span style={{ color: deltaColor, fontWeight: 700 }}>{delta}</span>{' '}
        <span style={{ color: 'var(--muted)' }}>{note}</span>
      </div>
    </Card>
  )
}

export function LegendSwatch({ color, label, line }: { color: string; label: string; line?: boolean }) {
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <span
        style={{
          width: line ? 14 : 11,
          height: line ? 3 : 11,
          borderRadius: line ? 2 : 3,
          background: color,
          display: 'inline-block',
        }}
      />
      {label}
    </span>
  )
}

export function Bar({ width, color = 'var(--primary)' }: { width: string; color?: string }) {
  return (
    <div style={{ height: 8, background: 'var(--bg)', borderRadius: 6, overflow: 'hidden' }}>
      <div style={{ height: '100%', width, background: color, borderRadius: 6 }} />
    </div>
  )
}
