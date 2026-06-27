import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, Footnote, ScreenHeader, SectionLabel, ViewAll } from '../components/ui'
import { ProfitabilityTable } from '../components/ProfitabilityTable'
import {
  actions,
  attention,
  customerProfit,
  impactBadge,
  itemProfit,
  movers,
  overviewPeriods,
  payables,
  receivables,
} from '../data'

export default function Overview() {
  const [period, setPeriod] = useState('Month')

  return (
    <div style={{ padding: 28 }}>
      <ScreenHeader
        title="Overview"
        subtitle="Your business at a glance — May 2024"
        right={
          <div
            style={{
              display: 'flex',
              gap: 6,
              padding: 4,
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: 999,
            }}
          >
            {overviewPeriods.map((label) => {
              const on = label === period
              return (
                <div
                  key={label}
                  onClick={() => setPeriod(label)}
                  style={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    padding: '7px 15px',
                    borderRadius: 999,
                    cursor: 'pointer',
                    background: on ? 'var(--primary)' : 'transparent',
                    color: on ? '#fff' : 'var(--muted)',
                  }}
                >
                  {label}
                </div>
              )
            })}
          </div>
        }
      />

      {/* KPI ROW */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.25fr', gap: 16, marginBottom: 16 }}>
        <KpiCard icon="↗" label="Sales (MTD)" value="₹68.5L" delta="12.5%" last="₹60.9L" />
        <KpiCard icon="🛒" label="Purchase (MTD)" value="₹45.2L" delta="3.2%" last="₹43.8L" />
        <CaCard />
      </div>

      {/* MONEY FLOW */}
      <MoneyFlow />

      {/* PROFITABILITY */}
      <ProfitabilitySection />

      {/* ACTION + ATTENTION */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <SectionLabel>Action Plan</SectionLabel>
            <ViewAll />
          </div>
          {actions.map((a) => (
            <div
              key={a.n}
              style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderTop: '1px solid var(--border)' }}
            >
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: 'var(--primary-soft)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  fontWeight: 700,
                  flex: 'none',
                }}
              >
                {a.n}
              </div>
              <div style={{ flex: 1, fontSize: 13.5, fontWeight: 500 }}>{a.text}</div>
              <div style={{ ...impactBadge(a.impact), flex: 'none' }}>{a.impact}</div>
              <button
                style={{
                  background: 'none',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  padding: '6px 11px',
                  fontSize: 12,
                  fontWeight: 600,
                  color: 'var(--ink)',
                  cursor: 'pointer',
                  flex: 'none',
                }}
              >
                Take action
              </button>
            </div>
          ))}
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ color: 'var(--down)', fontSize: 15 }}>⚠</span>
              <SectionLabel>Needs Attention</SectionLabel>
            </div>
            <ViewAll />
          </div>
          {attention.map((x) => (
            <div
              key={x.text}
              style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderTop: '1px solid var(--border)' }}
            >
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--down)', flex: 'none' }} />
              <div style={{ flex: 1, fontSize: 13.5, fontWeight: 500 }}>{x.text}</div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--down)' }}>{x.amt}</div>
            </div>
          ))}
        </Card>
      </div>

      {/* MOVERS */}
      <div style={{ marginBottom: 14 }}>
        <SectionLabel style={{ marginBottom: 12 }}>This Week's Movers</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12 }}>
          {movers.map((m) => (
            <Card key={m.label} style={{ padding: 16, borderRadius: 14 }}>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: '.06em',
                  fontWeight: 700,
                  color: 'var(--muted)',
                  textTransform: 'uppercase',
                  lineHeight: 1.3,
                  minHeight: 28,
                }}
              >
                {m.label}
              </div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 6, minHeight: 14 }}>{m.sub}</div>
              <div className="figure" style={{ fontSize: 22, fontWeight: 600, marginTop: 8, letterSpacing: '-.01em' }}>
                {m.val}
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--up)', marginTop: 4 }}>
                ▲ {m.delta} <span style={{ color: 'var(--muted)', fontWeight: 400 }}>wk</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Footnote />
    </div>
  )
}

function KpiCard({
  icon,
  label,
  value,
  delta,
  last,
}: {
  icon: string
  label: string
  value: string
  delta: string
  last: string
}) {
  return (
    <Card>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            background: 'var(--primary-soft)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--primary)',
            fontSize: 16,
          }}
        >
          {icon}
        </div>
        <div
          style={{
            fontSize: 12,
            letterSpacing: '.12em',
            fontWeight: 700,
            color: 'var(--muted)',
            textTransform: 'uppercase',
          }}
        >
          {label}
        </div>
      </div>
      <div className="figure" style={{ fontSize: 46, fontWeight: 600, letterSpacing: '-.02em', lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10, fontSize: 13 }}>
        <span style={{ color: 'var(--up)', fontWeight: 700 }}>▲ {delta}</span>
        <span style={{ color: 'var(--muted)' }}>vs Apr '24</span>
      </div>
      <div style={{ borderTop: '1px solid var(--border)', marginTop: 16, paddingTop: 12, fontSize: 12, color: 'var(--muted)' }}>
        Last month <span style={{ color: 'var(--ink)', fontWeight: 600 }}>{last}</span>
      </div>
    </Card>
  )
}

function CaCard() {
  return (
    <div
      style={{
        background: 'var(--ca-bg)',
        color: 'var(--ca-text)',
        borderRadius: 18,
        padding: 22,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: '50%',
              background: 'var(--accent)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: 15,
              flex: 'none',
            }}
          >
            CA
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Message from your CA</div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 13,
                marginTop: 3,
                color: '#86e2a8',
                fontWeight: 600,
              }}
            >
              ✓ All good
            </div>
          </div>
        </div>
        <button
          style={{
            background: 'rgba(255,255,255,.95)',
            color: '#111',
            border: 'none',
            borderRadius: 999,
            padding: '8px 14px',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
            flex: 'none',
          }}
        >
          Message CA
        </button>
      </div>
      <div style={{ fontSize: 13.5, lineHeight: 1.55, marginTop: 16, opacity: 0.92 }}>
        Business looks healthy. Sales are up <b>12%</b> and purchases are stable. Keep an eye on receivables to protect
        your cash flow.
      </div>
      <div style={{ fontSize: 11, opacity: 0.55, marginTop: 16 }}>Last updated today, 9:30 AM</div>
    </div>
  )
}

function MoneyFlow() {
  return (
    <Card style={{ padding: 24, marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-.01em' }}>Where your money is, right now</div>
          <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 2 }}>
            Money coming in, your balance, and money going out
          </div>
        </div>
        <div
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: 'var(--muted)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: '7px 12px',
          }}
        >
          MTD (May 2024) ▾
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 32px 240px 32px 1fr', alignItems: 'center' }}>
        <LedgerColumn
          title="Receivables"
          total="₹29.2L"
          rows={receivables}
          headBg="var(--recv-soft)"
          accent="var(--recv)"
        />
        <Arrow />
        <div
          style={{
            background: 'var(--primary-soft)',
            border: '1.5px solid var(--primary)',
            borderRadius: 16,
            padding: '22px 16px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontSize: 11,
              letterSpacing: '.1em',
              fontWeight: 800,
              color: 'var(--muted)',
              textTransform: 'uppercase',
              lineHeight: 1.4,
            }}
          >
            Available
            <br />
            Balance
          </div>
          <div
            className="figure"
            style={{ fontSize: 38, fontWeight: 600, color: 'var(--primary)', margin: '8px 0 4px', letterSpacing: '-.02em' }}
          >
            ₹8.0L
          </div>
          <div style={{ fontSize: 12, color: 'var(--muted)' }}>Receivables − Payables</div>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: 'var(--primary)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '14px auto 0',
              fontSize: 16,
            }}
          >
            ₹
          </div>
        </div>
        <Arrow />
        <LedgerColumn
          title="Payables"
          total="₹21.2L"
          rows={payables}
          headBg="var(--pay-soft)"
          accent="var(--pay)"
        />
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginTop: 16,
          padding: '12px 16px',
          background: 'var(--bg)',
          borderRadius: 12,
          fontSize: 13,
        }}
      >
        <span style={{ fontSize: 16 }}>⚖️</span>
        <span style={{ fontWeight: 700 }}>Healthy cash flow</span>
        <span style={{ color: 'var(--muted)', marginLeft: 8 }}>
          Receivables <b style={{ color: 'var(--ink)' }}>₹29.2L</b> − Payables <b style={{ color: 'var(--ink)' }}>₹21.2L</b>{' '}
          = Available <b style={{ color: 'var(--up)' }}>₹8.0L</b>
        </span>
      </div>
    </Card>
  )
}

function Arrow() {
  return <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 20 }}>→</div>
}

function ProfitabilitySection() {
  const [tab, setTab] = useState<'item' | 'party'>('item')
  const isItem = tab === 'item'
  const tabBtn = (active: boolean) => ({
    fontSize: 12.5,
    fontWeight: 600,
    padding: '7px 15px',
    borderRadius: 999,
    cursor: 'pointer',
    background: active ? 'var(--primary)' : 'transparent',
    color: active ? '#fff' : 'var(--muted)',
  })

  return (
    <Card style={{ padding: 24, marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <SectionLabel>Profitability Table (MTD)</SectionLabel>
          <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 2 }}>
            Gross and net margin {isItem ? 'by product grade' : 'by customer'}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ display: 'flex', gap: 6, padding: 4, background: 'var(--bg)', borderRadius: 999 }}>
            <div onClick={() => setTab('item')} style={tabBtn(isItem)}>
              Item-wise
            </div>
            <div onClick={() => setTab('party')} style={tabBtn(!isItem)}>
              Party-wise
            </div>
          </div>
          <Link
            to={isItem ? '/profitability/items' : '/profitability/customers'}
            style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}
          >
            View full report →
          </Link>
        </div>
      </div>
      <ProfitabilityTable
        rows={isItem ? itemProfit : customerProfit}
        firstCol={isItem ? 'Item (Grade)' : 'Customer'}
      />
    </Card>
  )
}

function LedgerColumn({
  title,
  total,
  rows,
  headBg,
  accent,
}: {
  title: string
  total: string
  rows: { name: string; amt: string }[]
  headBg: string
  accent: string
}) {
  return (
    <div style={{ border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '13px 16px',
          background: headBg,
        }}
      >
        <span style={{ fontSize: 12, letterSpacing: '.1em', fontWeight: 800, color: accent, textTransform: 'uppercase' }}>
          {title}
        </span>
        <span style={{ fontSize: 15, fontWeight: 700, color: accent }}>{total}</span>
      </div>
      {rows.map((r) => (
        <div
          key={r.name}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '10px 16px',
            borderTop: '1px solid var(--border)',
            fontSize: 13.5,
          }}
        >
          <span>{r.name}</span>
          <span style={{ fontWeight: 700, color: accent }}>{r.amt}</span>
        </div>
      ))}
    </div>
  )
}
