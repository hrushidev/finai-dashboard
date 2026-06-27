import { useState } from 'react'
import { Card, Footnote, HeaderActions, PillToggle, ScreenHeader, SearchBox, SectionLabel } from '../components/ui'
import { aging, chase, collectMonths, collectPts, impactBadge, paymentsInsights, paymentsKpis, paymentsPeriods } from '../data'

export default function Payments() {
  const [view, setView] = useState('Receivables')
  const [period, setPeriod] = useState('Today')

  return (
    <div style={{ padding: 28 }}>
      <ScreenHeader
        title="AR & AP"
        subtitle="Money in, money owed"
        right={<PillToggle options={['Receivables', 'Payables']} active={view} onChange={setView} />}
      />

      {/* SEARCH + PERIOD FILTER */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
        <SearchBox placeholder={`Search ${view.toLowerCase()}…`} />
        <div style={{ display: 'flex', gap: 8 }}>
        {paymentsPeriods.map((label) => {
          const on = label === period
          return (
            <div
              key={label}
              onClick={() => setPeriod(label)}
              style={{
                fontSize: 12.5,
                fontWeight: 600,
                padding: '7px 16px',
                borderRadius: 999,
                cursor: 'pointer',
                border: on ? '1px solid var(--ink)' : '1px solid var(--border)',
                background: on ? 'var(--ink)' : 'var(--card)',
                color: on ? '#fff' : 'var(--muted)',
              }}
            >
              {label}
            </div>
          )
        })}
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <HeaderActions />
        </div>
      </div>

      {/* KPI ROW */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 16 }}>
        {paymentsKpis.map((k) => (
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
              style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-.02em', lineHeight: 1, color: k.color }}
            >
              {k.val}
            </div>
            <div style={{ marginTop: 9, fontSize: 12, color: 'var(--muted)' }}>{k.sub}</div>
          </Card>
        ))}
      </div>

      {/* AGING + COLLECTIONS */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 16, marginBottom: 16 }}>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <SectionLabel>Aging</SectionLabel>
            <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>where the ₹18.4L sits</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, height: 190, paddingTop: 24 }}>
            {aging.map((a) => (
              <div
                key={a.label}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  height: '100%',
                  justifyContent: 'flex-end',
                }}
              >
                <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 7, color: a.color }}>{a.val}</div>
                <div style={{ width: '100%', background: a.color, borderRadius: '6px 6px 0 0', height: a.h }} />
                <div
                  style={{ fontSize: 10.5, color: 'var(--muted)', marginTop: 8, textAlign: 'center', letterSpacing: '.03em' }}
                >
                  {a.label}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionLabel style={{ marginBottom: 14 }}>Collections · 6 months</SectionLabel>
          <svg viewBox="0 0 500 200" preserveAspectRatio="none" style={{ width: '100%', height: 150, display: 'block' }}>
            {[50, 100, 150].map((y) => (
              <line key={y} x1="0" y1={y} x2="500" y2={y} stroke="var(--border)" strokeWidth="1" />
            ))}
            <polyline points={collectPts} fill="none" stroke="var(--primary)" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11, color: 'var(--muted)' }}>
            {collectMonths.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 14 }}>
            Collections at <b style={{ color: 'var(--ink)' }}>₹52L</b> — level with April, trending up.
          </div>
        </Card>
      </div>

      {/* CHASE LIST */}
      <Card style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <SectionLabel>Overdue · Chase List</SectionLabel>
          <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>sorted by priority</div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.4fr .9fr .8fr 1fr 1.1fr .9fr',
            fontSize: 11,
            letterSpacing: '.05em',
            color: 'var(--muted)',
            textTransform: 'uppercase',
            fontWeight: 700,
            padding: '10px 0 6px',
          }}
        >
          <span>Customer</span>
          <span style={{ textAlign: 'right' }}>Amount</span>
          <span style={{ textAlign: 'right' }}>Days</span>
          <span style={{ textAlign: 'right' }}>Last contact</span>
          <span style={{ textAlign: 'right' }}>Remark</span>
          <span style={{ textAlign: 'right' }}>Priority</span>
        </div>
        {chase.map((c) => (
          <div
            key={c.name}
            style={{
              display: 'grid',
              gridTemplateColumns: '1.4fr .9fr .8fr 1fr 1.1fr .9fr',
              alignItems: 'center',
              padding: '13px 0',
              borderTop: '1px solid var(--border)',
              fontSize: 13.5,
            }}
          >
            <span style={{ fontWeight: 600 }}>{c.name}</span>
            <span style={{ textAlign: 'right', fontWeight: 700 }}>{c.amt}</span>
            <span style={{ textAlign: 'right', fontWeight: 700, color: c.daysColor }}>{c.days}</span>
            <span style={{ textAlign: 'right', fontSize: 12.5, color: 'var(--muted)' }}>{c.last}</span>
            <span style={{ textAlign: 'right', fontSize: 12, color: 'var(--muted)', fontStyle: 'italic' }}>{c.remark}</span>
            <span style={{ textAlign: 'right' }}>
              <span style={{ ...impactBadge(c.pri), display: 'inline-block' }}>{c.pri}</span>
            </span>
          </div>
        ))}
      </Card>

      {/* INSIGHTS */}
      <Card>
        <SectionLabel style={{ marginBottom: 6 }}>Insights</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 28px' }}>
          {paymentsInsights.map((ins) => (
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
