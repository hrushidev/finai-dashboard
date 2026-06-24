import { useState } from 'react'
import {
  aging,
  impactBadge,
  inventoryKpis,
  itemMix,
  mobileTitles,
  navItems,
  purchaseKpis,
  salesTrend,
  toPolyline,
  topCustomers,
  type ScreenKey,
} from '../data'

const INK = '#14162b'
const UP = '#16a34a'
const DOWN = '#dc2626'
const AMBER = '#f59e0b'
const PRIMARY = '#3a3bd6'
const MUTED = '#6b6e85'

// Mobile-specific figures — trimmed subsets of the desktop data, and charts
// drawn into the phone's smaller viewBox.
const mobilePeriods = ['Day', 'Week', 'Month', 'Quarter', 'Custom']

const mSalesPts = toPolyline([51, 55, 59, 53, 58, 62, 58, 60, 61, 67, 64, 72], 80, 360, 150, 10)
const mBuyPts = toPolyline([29, 31, 35, 33, 38, 39, 37, 41, 40, 44, 43, 47], 80, 360, 150, 10)

const mAttention = [
  { text: 'Overdue receivables', amt: '₹6.75L' },
  { text: 'Vendor payment overdue', amt: '₹4.2L' },
  { text: 'GST mismatch detected', amt: '₹1.35L' },
]

const mMovers = [
  { label: 'Top Customer Growth', val: '₹8.4L', delta: '18%' },
  { label: 'Top Vendor Increase', val: '₹6.2L', delta: '15%' },
  { label: 'Sales Increase', val: '₹16.75L', delta: '14%' },
  { label: 'Purchase Increase', val: '₹12.4L', delta: '9%' },
]

const mReorder = [
  { item: 'Clinker', onhand: '85 t', cover: '~2 d', coverColor: DOWN, by: 'today', byColor: DOWN },
  { item: 'Diesel', onhand: '1,400 L', cover: '~4 d', coverColor: AMBER, by: 'by Friday', byColor: AMBER },
  { item: 'Packing bags', onhand: '12,000', cover: '5 d', coverColor: INK, by: 'this week', byColor: MUTED },
]

const mTopItems = [
  { name: 'Limestone', amt: '₹22L', w: '100%', bar: PRIMARY },
  { name: 'Power', amt: '₹8L', w: '40%', bar: AMBER },
  { name: 'Gypsum', amt: '₹6L', w: '30%', bar: PRIMARY },
  { name: 'Fly ash', amt: '₹5L', w: '25%', bar: PRIMARY },
]

const mChase = [
  { name: 'Soni Hardware', amt: '₹1.3L', days: '33', remark: 'paying in parts', pri: 'High' as const },
  { name: 'Bhagat & Sons', amt: '₹80k', days: '22', remark: 'disputes load', pri: 'High' as const },
  { name: 'Patel Distributors', amt: '₹60k', days: '47', remark: 'gone quiet', pri: 'High' as const },
  { name: 'Gupta Stores', amt: '₹50k', days: '18', remark: 'slow month', pri: 'Medium' as const },
]

const mAging = aging.map((a, i) => ({ ...a, label: ['Current', '1–15', '16–30', '31–45', '45+'][i] }))

const card = {
  background: '#fff',
  border: '1px solid #e6e7ee',
  borderRadius: 18,
  padding: 16,
} as const

const cardLabel = {
  fontSize: 10.5,
  letterSpacing: '.1em',
  fontWeight: 700,
  color: MUTED,
  textTransform: 'uppercase',
} as const

const sectionLabel = {
  fontSize: 12,
  letterSpacing: '.08em',
  fontWeight: 800,
  textTransform: 'uppercase',
} as const

export default function MobileApp() {
  const [active, setActive] = useState<ScreenKey>('overview')
  const title = mobileTitles[active]

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#e7e5df',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '44px 20px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ marginBottom: 26, textAlign: 'center' }}>
        <div style={{ fontSize: 11, letterSpacing: '.18em', fontWeight: 700, color: '#8a877e', textTransform: 'uppercase' }}>
          Small-business dashboard · Mobile app
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#26241f', letterSpacing: '-.02em', marginTop: 6 }}>
          Sundar Group — on the go
        </div>
        <div style={{ fontSize: 13, color: '#6b6860', marginTop: 4 }}>Tap the bottom tabs to move between screens</div>
      </div>

      {/* PHONE */}
      <div
        style={{
          width: 392,
          height: 820,
          background: '#0e1020',
          borderRadius: 52,
          padding: 13,
          boxShadow: '0 30px 70px rgba(0,0,0,.30)',
          flex: 'none',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            background: '#f1f2f6',
            borderRadius: 40,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* status bar */}
          <div
            style={{
              height: 50,
              flex: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 28px',
              background: INK,
              color: '#fff',
              position: 'relative',
              zIndex: 3,
            }}
          >
            <span className="figure" style={{ fontSize: 14, fontWeight: 700 }}>
              9:41
            </span>
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 9,
                transform: 'translateX(-50%)',
                width: 104,
                height: 26,
                background: '#0e1020',
                borderRadius: '0 0 16px 16px',
              }}
            />
            <span style={{ fontSize: 12, letterSpacing: '.05em' }}>●●● 📶 ▮</span>
          </div>

          {/* app header */}
          <div style={{ flex: 'none', padding: '6px 20px 14px', background: INK, color: '#fff' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', opacity: 0.6, fontWeight: 700 }}>
                  {title.k}
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-.02em', marginTop: 1 }}>{title.t}</div>
              </div>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,.16)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 13,
                }}
              >
                RP
              </div>
            </div>
          </div>

          {/* scroll content */}
          <div className="no-scrollbar" style={{ flex: 1, overflowY: 'auto', padding: '16px 16px 96px' }}>
            {active === 'overview' && <MobileOverview />}
            {active === 'sales' && <MobileSales />}
            {active === 'inventory' && <MobileInventory />}
            {active === 'purchase' && <MobilePurchase />}
            {active === 'payments' && <MobilePayments />}
          </div>

          {/* bottom tab bar */}
          <div
            style={{
              flex: 'none',
              background: '#fff',
              borderTop: '1px solid #e6e7ee',
              display: 'flex',
              padding: '10px 8px 22px',
              position: 'relative',
              zIndex: 3,
            }}
          >
            {navItems.map((t) => {
              const on = t.key === active
              return (
                <div
                  key={t.key}
                  onClick={() => setActive(t.key)}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ fontSize: 19, color: on ? PRIMARY : '#9a9cae' }}>{t.icon}</span>
                  <span style={{ fontSize: 10, fontWeight: on ? 700 : 500, color: on ? PRIMARY : '#9a9cae' }}>{t.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value, sub }: { label: string; value: string; sub: React.ReactNode }) {
  return (
    <div style={card}>
      <div style={cardLabel}>{label}</div>
      <div className="figure" style={{ fontSize: 28, fontWeight: 600, marginTop: 8, letterSpacing: '-.02em' }}>
        {value}
      </div>
      <div style={{ fontSize: 12, marginTop: 4 }}>{sub}</div>
    </div>
  )
}

function MobileOverview() {
  return (
    <>
      <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 14 }}>
        {mobilePeriods.map((p) => {
          const on = p === 'Month'
          return (
            <div
              key={p}
              style={{
                fontSize: 12,
                fontWeight: 600,
                padding: '7px 14px',
                borderRadius: 999,
                flex: 'none',
                cursor: 'pointer',
                background: on ? PRIMARY : '#fff',
                border: on ? 'none' : '1px solid #e6e7ee',
                color: on ? '#fff' : MUTED,
              }}
            >
              {p}
            </div>
          )
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
        <Stat label="Sales · MTD" value="₹68.5L" sub={<span style={{ color: UP, fontWeight: 700 }}>▲ 12.5%</span>} />
        <Stat label="Purchase · MTD" value="₹45.2L" sub={<span style={{ color: UP, fontWeight: 700 }}>▲ 3.2%</span>} />
      </div>

      <div style={{ background: INK, color: '#fff', borderRadius: 18, padding: 16, marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: AMBER,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: 12,
              flex: 'none',
            }}
          >
            CA
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 13.5 }}>Message from your CA</div>
            <div style={{ fontSize: 12, color: '#86e2a8', fontWeight: 600, marginTop: 1 }}>✓ All good</div>
          </div>
        </div>
        <div style={{ fontSize: 12.5, lineHeight: 1.5, marginTop: 11, opacity: 0.9 }}>
          Business looks healthy. Keep an eye on receivables to protect cash flow.
        </div>
      </div>

      <div
        style={{
          background: 'linear-gradient(180deg,#ecedfc,#fff)',
          border: '1.5px solid #3a3bd6',
          borderRadius: 18,
          padding: 18,
          textAlign: 'center',
          marginBottom: 12,
        }}
      >
        <div style={{ fontSize: 10.5, letterSpacing: '.1em', fontWeight: 800, color: MUTED, textTransform: 'uppercase' }}>
          Available Balance
        </div>
        <div className="figure" style={{ fontSize: 40, fontWeight: 600, color: PRIMARY, margin: '4px 0', letterSpacing: '-.02em' }}>
          ₹8.0L
        </div>
        <div style={{ fontSize: 11.5, color: MUTED }}>Receivables ₹29.2L − Payables ₹21.2L</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
        <div style={{ background: '#eaf6ee', borderRadius: 16, padding: 14 }}>
          <div style={{ fontSize: 10.5, letterSpacing: '.08em', fontWeight: 800, color: '#15803d', textTransform: 'uppercase' }}>
            Receivables
          </div>
          <div className="figure" style={{ fontSize: 22, fontWeight: 600, color: '#15803d', marginTop: 6 }}>
            ₹29.2L
          </div>
          <div style={{ fontSize: 11, color: MUTED, marginTop: 2 }}>across 12 parties</div>
        </div>
        <div style={{ background: '#fdecec', borderRadius: 16, padding: 14 }}>
          <div style={{ fontSize: 10.5, letterSpacing: '.08em', fontWeight: 800, color: '#dc2626', textTransform: 'uppercase' }}>
            Payables
          </div>
          <div className="figure" style={{ fontSize: 22, fontWeight: 600, color: '#dc2626', marginTop: 6 }}>
            ₹21.2L
          </div>
          <div style={{ fontSize: 11, color: MUTED, marginTop: 2 }}>across 9 vendors</div>
        </div>
      </div>

      <div style={{ ...card, marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 4 }}>
          <span style={{ color: DOWN }}>⚠</span>
          <span style={sectionLabel}>Needs Attention</span>
        </div>
        {mAttention.map((x) => (
          <div
            key={x.text}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 0',
              borderTop: '1px solid #eef0f4',
            }}
          >
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: DOWN, flex: 'none' }} />
            <div style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{x.text}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: DOWN }}>{x.amt}</div>
          </div>
        ))}
      </div>

      <div style={{ ...sectionLabel, margin: '4px 2px 10px' }}>This week's movers</div>
      <div className="no-scrollbar" style={{ display: 'flex', gap: 10, overflowX: 'auto' }}>
        {mMovers.map((m) => (
          <div key={m.label} style={{ flex: 'none', width: 130, background: '#fff', border: '1px solid #e6e7ee', borderRadius: 16, padding: 14 }}>
            <div style={{ fontSize: 10, letterSpacing: '.05em', fontWeight: 700, color: MUTED, textTransform: 'uppercase', lineHeight: 1.3, minHeight: 26 }}>
              {m.label}
            </div>
            <div className="figure" style={{ fontSize: 19, fontWeight: 600, marginTop: 8 }}>
              {m.val}
            </div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: UP, marginTop: 3 }}>▲ {m.delta}</div>
          </div>
        ))}
      </div>
    </>
  )
}

function MobileSales() {
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
        <Stat label="Revenue" value="Up 12%" sub={<span style={{ color: MUTED }}>vs April</span>} />
        <Stat label="Active Customers" value="14" sub={<span style={{ color: UP }}>▲ 2 more</span>} />
      </div>

      <div style={{ ...card, marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={sectionLabel}>Revenue Trend</div>
          <div style={{ fontSize: 11, color: MUTED }}>
            <span style={{ color: PRIMARY }}>▮</span> This yr <span style={{ color: AMBER }}>▮</span> Last yr
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height: 110 }}>
          {salesTrend.map((t) => (
            <div key={t.m} style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 2, height: '100%', justifyContent: 'center' }}>
              <div style={{ width: '40%', background: PRIMARY, borderRadius: '3px 3px 0 0', height: t.tyH }} />
              <div style={{ width: '40%', background: AMBER, borderRadius: '3px 3px 0 0', height: t.lyH }} />
            </div>
          ))}
        </div>
      </div>

      <div style={{ ...card, marginBottom: 12 }}>
        <div style={{ ...sectionLabel, marginBottom: 2 }}>Top Customers</div>
        {topCustomers.map((c) => (
          <div key={c.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 0', borderTop: '1px solid #eef0f4' }}>
            <span style={{ fontSize: 13.5, fontWeight: 600 }}>{c.name}</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: c.color }}>
              {c.arrow} {c.pct}
            </span>
          </div>
        ))}
      </div>

      <div style={card}>
        <div style={{ ...sectionLabel, marginBottom: 12 }}>Item Mix &amp; Trend</div>
        {itemMix.map((it) => (
          <div key={it.name} style={{ marginBottom: 13 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{it.name}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: it.color }}>
                {it.arrow} {it.dir}
              </span>
            </div>
            <div style={{ height: 7, background: '#f1f2f6', borderRadius: 5, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: it.w, background: PRIMARY, borderRadius: 5 }} />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function MobileInventory() {
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
        {inventoryKpis.map((k, i) => (
          <div key={k.label} style={card}>
            <div style={{ fontSize: 10, letterSpacing: '.08em', fontWeight: 700, color: MUTED, textTransform: 'uppercase' }}>
              {k.label}
            </div>
            <div className="figure" style={{ fontSize: 26, fontWeight: 600, marginTop: 7, color: k.color }}>
              {k.val}
            </div>
            <div style={{ fontSize: 11, color: MUTED, marginTop: 2 }}>{['≈1,900 t', 'per month', 'clinker critical', 'PSC + OPC 53'][i]}</div>
          </div>
        ))}
      </div>

      <div style={{ ...card, marginBottom: 12 }}>
        <div style={{ ...sectionLabel, marginBottom: 2 }}>Reorder Now</div>
        {mReorder.map((r) => (
          <div key={r.item} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 0', borderTop: '1px solid #eef0f4' }}>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 600 }}>{r.item}</div>
              <div style={{ fontSize: 11.5, color: MUTED, marginTop: 1 }}>{r.onhand} on hand</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: r.coverColor }}>{r.cover}</div>
              <div style={{ fontSize: 11.5, color: r.byColor, fontWeight: 600, marginTop: 1 }}>{r.by}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={card}>
        <div style={{ ...sectionLabel, marginBottom: 12 }}>Cycle Health</div>
        <div style={{ marginBottom: 13 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Raw material</span>
            <span style={{ fontSize: 13, fontWeight: 700 }}>₹14L</span>
          </div>
          <div style={{ height: 8, background: '#f1f2f6', borderRadius: 5, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '37%', background: PRIMARY, borderRadius: 5 }} />
          </div>
        </div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Finished cement</span>
            <span style={{ fontSize: 13, fontWeight: 700 }}>₹24L</span>
          </div>
          <div style={{ height: 8, background: '#f1f2f6', borderRadius: 5, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '63%', background: AMBER, borderRadius: 5 }} />
          </div>
        </div>
        <div style={{ fontSize: 11.5, color: AMBER, fontWeight: 600, marginTop: 10 }}>₹6L of it is slow-moving</div>
      </div>
    </>
  )
}

function MobilePurchase() {
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
        <Stat label="Spend · MTD" value="₹45L" sub={<span style={{ color: UP }}>▲ 3% vs April</span>} />
        <Stat label="Cost / Tonne" value="₹1,860" sub={<span style={{ color: MUTED }}>produced</span>} />
      </div>

      <div style={{ ...card, marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={sectionLabel}>Purchase vs Sales</div>
          <div style={{ fontSize: 11, color: MUTED }}>
            <span style={{ color: PRIMARY }}>—</span> Sales <span style={{ color: AMBER }}>—</span> Buy
          </div>
        </div>
        <svg viewBox="0 0 360 150" preserveAspectRatio="none" style={{ width: '100%', height: 110, display: 'block' }}>
          {[50, 100].map((y) => (
            <line key={y} x1="0" y1={y} x2="360" y2={y} stroke="#eef0f4" strokeWidth="1" />
          ))}
          <polyline points={mSalesPts} fill="none" stroke={PRIMARY} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
          <polyline points={mBuyPts} fill="none" stroke={AMBER} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </div>

      <div style={{ ...card, marginBottom: 12 }}>
        <div style={{ ...sectionLabel, marginBottom: 12 }}>Top Items Purchased</div>
        {mTopItems.map((it) => (
          <div key={it.name} style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{it.name}</span>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{it.amt}</span>
            </div>
            <div style={{ height: 7, background: '#f1f2f6', borderRadius: 5, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: it.w, background: it.bar, borderRadius: 5 }} />
            </div>
          </div>
        ))}
      </div>

      <div style={card}>
        <div style={{ ...sectionLabel, marginBottom: 2 }}>Monthly KPIs</div>
        {purchaseKpis.map((k) => (
          <div key={k.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '11px 0', borderTop: '1px solid #eef0f4' }}>
            <span style={{ fontSize: 13, fontWeight: 500 }}>{k.label}</span>
            <span className="figure" style={{ fontSize: 16, fontWeight: 600 }}>
              {k.val}
            </span>
          </div>
        ))}
      </div>
    </>
  )
}

function MobilePayments() {
  return (
    <>
      <div style={{ display: 'flex', gap: 6, padding: 4, background: '#fff', border: '1px solid #e6e7ee', borderRadius: 999, marginBottom: 14 }}>
        <div style={{ flex: 1, textAlign: 'center', fontSize: 12.5, fontWeight: 700, padding: 8, borderRadius: 999, background: PRIMARY, color: '#fff' }}>
          Receivables
        </div>
        <div style={{ flex: 1, textAlign: 'center', fontSize: 12.5, fontWeight: 600, padding: 8, borderRadius: 999, color: MUTED }}>
          Payables
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
        <Stat label="Owed to You" value="₹18.4L" sub={<span style={{ color: MUTED }}>12 dealers</span>} />
        <div style={{ ...card, background: '#fdecec', border: '1px solid #f6d5d5' }}>
          <div style={{ fontSize: 10.5, letterSpacing: '.1em', fontWeight: 700, color: DOWN, textTransform: 'uppercase' }}>
            Overdue
          </div>
          <div className="figure" style={{ fontSize: 28, fontWeight: 600, marginTop: 8, color: DOWN }}>
            ₹3.2L
          </div>
          <div style={{ fontSize: 11.5, color: MUTED, marginTop: 2 }}>4 dealers</div>
        </div>
      </div>

      <div style={{ ...card, marginBottom: 12 }}>
        <div style={{ ...sectionLabel, marginBottom: 4 }}>Aging</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 130, paddingTop: 20 }}>
          {mAging.map((a) => (
            <div key={a.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, marginBottom: 5, color: a.color }}>{a.val}</div>
              <div style={{ width: '100%', background: a.color, borderRadius: '5px 5px 0 0', height: a.h }} />
              <div style={{ fontSize: 9, color: MUTED, marginTop: 6, textAlign: 'center' }}>{a.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={card}>
        <div style={{ ...sectionLabel, marginBottom: 2 }}>Chase List</div>
        {mChase.map((c) => (
          <div key={c.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 0', borderTop: '1px solid #eef0f4' }}>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 600 }}>{c.name}</div>
              <div style={{ fontSize: 11.5, color: MUTED, marginTop: 1 }}>
                {c.days} days · {c.remark}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{c.amt}</div>
              <span style={{ ...impactBadge(c.pri), display: 'inline-block', marginTop: 4, fontSize: 9.5, padding: '2px 7px', borderRadius: 5 }}>
                {c.pri}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
