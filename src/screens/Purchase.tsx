import { useState } from 'react'
import { Card, Footnote, InsightRow, PillToggle, ScreenHeader, SectionLabel } from '../components/ui'
import { Bar, LegendSwatch, SimpleKpi } from './Sales'
import { purchaseInsights, purchaseKpis, purchaseTrend, suppliers, topItems } from '../data'

export default function Purchase() {
  const [view, setView] = useState('Items')

  return (
    <div style={{ padding: 28 }}>
      <ScreenHeader
        title="Purchase"
        subtitle="What you spend, and where it goes"
        right={<PillToggle options={['Suppliers', 'Items', '🔗 Integration']} active={view} onChange={setView} />}
      />

      {/* KPI ROW */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 16 }}>
        <SimpleKpi label="Spend (MTD)" value="₹45L" delta="▲ 3%" note="vs April" deltaColor="var(--up)" />
        <SimpleKpi label="Purchase / Sales" value="66%" delta="margin widening" note="" deltaColor="var(--up)" />
        <SimpleKpi label="Top Suppliers (MTD)" value="₹18.4L" delta="View top suppliers →" note="" deltaColor="var(--primary)" />
      </div>

      {/* PURCHASE VS SALES LINE */}
      <Card style={{ padding: 24, marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <SectionLabel>Purchase vs Sales · 12 months</SectionLabel>
          <div style={{ display: 'flex', gap: 18, fontSize: 12, color: 'var(--muted)' }}>
            <LegendSwatch color="var(--primary)" label="Sales" />
            <LegendSwatch color="var(--accent)" label="Purchase" />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 220, paddingBottom: 24, position: 'relative' }}>
          {purchaseTrend.map((t) => (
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
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, width: '100%', height: '100%', justifyContent: 'center' }}>
                <div style={{ width: '38%', background: 'var(--primary)', borderRadius: '4px 4px 0 0', height: t.salesH }} />
                <div style={{ width: '38%', background: 'var(--accent)', borderRadius: '4px 4px 0 0', height: t.buyH }} />
              </div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 8, position: 'absolute', bottom: 0 }}>{t.m}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* TOP ITEMS + TOP SUPPLIERS */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <Card>
          <SectionLabel style={{ marginBottom: 16 }}>Top Items Purchased</SectionLabel>
          {topItems.map((it) => (
            <div key={it.name} style={{ marginBottom: 15 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
                <span style={{ fontSize: 13.5, fontWeight: 600 }}>{it.name}</span>
                <span style={{ fontSize: 13.5, fontWeight: 700 }}>{it.amt}</span>
              </div>
              <Bar width={it.w} color={it.bar} />
              <div style={{ fontSize: 11.5, color: 'var(--accent)', marginTop: 5 }}>{it.note}</div>
            </div>
          ))}
        </Card>

        <Card>
          <SectionLabel style={{ marginBottom: 6 }}>Top Suppliers</SectionLabel>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 11,
              letterSpacing: '.06em',
              color: 'var(--muted)',
              textTransform: 'uppercase',
              fontWeight: 700,
              padding: '10px 0 6px',
            }}
          >
            <span>Supplier</span>
            <span style={{ display: 'flex', gap: 40 }}>
              <span style={{ width: 52, textAlign: 'right' }}>Spend</span>
              <span style={{ width: 90, textAlign: 'right' }}>Note</span>
            </span>
          </div>
          {suppliers.map((s) => (
            <div
              key={s.name}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 0',
                borderTop: '1px solid var(--border)',
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 600 }}>{s.name}</span>
              <span style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
                <span style={{ width: 52, textAlign: 'right', fontWeight: 700, fontSize: 13.5 }}>{s.spend}</span>
                <span style={{ width: 90, textAlign: 'right', fontSize: 12, color: 'var(--muted)' }}>{s.note}</span>
              </span>
            </div>
          ))}
        </Card>
      </div>

      {/* MONTHLY KPIS + INSIGHTS */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Card>
          <SectionLabel style={{ marginBottom: 6 }}>Monthly KPIs</SectionLabel>
          {purchaseKpis.map((k) => (
            <div
              key={k.label}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '14px 0',
                borderTop: '1px solid var(--border)',
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 500 }}>{k.label}</span>
              <span className="figure" style={{ fontSize: 18, fontWeight: 600 }}>
                {k.val}
              </span>
            </div>
          ))}
        </Card>

        <Card>
          <SectionLabel style={{ marginBottom: 6 }}>Insights</SectionLabel>
          {purchaseInsights.map((ins) => (
            <InsightRow key={ins.text} color={ins.color} text={ins.text} />
          ))}
        </Card>
      </div>

      <Footnote />
    </div>
  )
}
