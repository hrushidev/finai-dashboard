import { inr, pct, profitTotals, type ProfitRow } from '../data'

const COLS = '1.7fr .9fr 1.2fr 1.2fr 1.2fr .8fr 1.2fr 1.2fr .9fr'

const headers = [
  { label: 'Item / Customer', align: 'left' as const },
  { label: 'Qty', align: 'right' as const },
  { label: 'Sales', align: 'right' as const },
  { label: 'Purchase', align: 'right' as const },
  { label: 'Gross Profit', align: 'right' as const },
  { label: 'GP %', align: 'right' as const },
  { label: 'Expense Alloc.', align: 'right' as const },
  { label: 'Net Profit', align: 'right' as const },
  { label: 'NP %', align: 'right' as const },
]

// Shared profitability grid used by the Overview tab and the Item-wise /
// Customer-wise detail screens. `firstCol` relabels the leading column.
export function ProfitabilityTable({
  rows,
  firstCol = 'Item (Grade)',
}: {
  rows: ProfitRow[]
  firstCol?: string
}) {
  const totals = profitTotals(rows)

  return (
    <div style={{ overflowX: 'auto' }}>
      <div style={{ minWidth: 920 }}>
        {/* header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: COLS,
            fontSize: 11,
            letterSpacing: '.04em',
            color: 'var(--muted)',
            textTransform: 'uppercase',
            fontWeight: 700,
            padding: '0 0 10px',
          }}
        >
          {headers.map((h, i) => (
            <span key={h.label} style={{ textAlign: h.align }}>
              {i === 0 ? firstCol : h.label}
            </span>
          ))}
        </div>

        {rows.map((r) => (
          <Row key={r.name} r={r} />
        ))}

        {/* totals */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: COLS,
            alignItems: 'center',
            padding: '14px 0 4px',
            borderTop: '2px solid var(--ink)',
            fontSize: 13,
            fontWeight: 800,
          }}
        >
          <span>{totals.name}</span>
          <span style={{ textAlign: 'right' }} />
          <span style={{ textAlign: 'right' }}>{inr(totals.sales)}</span>
          <span style={{ textAlign: 'right' }}>{inr(totals.purchase)}</span>
          <span style={{ textAlign: 'right' }}>{inr(totals.gross)}</span>
          <span style={{ textAlign: 'right' }}>{pct(totals.grossPct)}</span>
          <span style={{ textAlign: 'right' }}>{inr(totals.expense)}</span>
          <span style={{ textAlign: 'right', color: totals.net < 0 ? 'var(--down)' : 'var(--ink)' }}>{inr(totals.net)}</span>
          <span style={{ textAlign: 'right', color: totals.net < 0 ? 'var(--down)' : 'var(--up)' }}>{pct(totals.netPct)}</span>
        </div>
      </div>
    </div>
  )
}

function Row({ r }: { r: ProfitRow }) {
  const neg = r.net < 0
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: COLS,
        alignItems: 'center',
        padding: '12px 0',
        borderTop: '1px solid var(--border)',
        fontSize: 13,
      }}
    >
      <span style={{ fontWeight: 600 }}>{r.name}</span>
      <span style={{ textAlign: 'right', color: 'var(--muted)' }}>{r.qty}</span>
      <span style={{ textAlign: 'right' }}>{inr(r.sales)}</span>
      <span style={{ textAlign: 'right' }}>{inr(r.purchase)}</span>
      <span style={{ textAlign: 'right', fontWeight: 600 }}>{inr(r.gross)}</span>
      <span style={{ textAlign: 'right', fontWeight: 700, color: 'var(--up)' }}>{pct(r.grossPct)}</span>
      <span style={{ textAlign: 'right', color: 'var(--muted)' }}>{inr(r.expense)}</span>
      <span style={{ textAlign: 'right', fontWeight: 700, color: neg ? 'var(--down)' : 'var(--ink)' }}>{inr(r.net)}</span>
      <span style={{ textAlign: 'right', fontWeight: 700, color: neg ? 'var(--down)' : 'var(--up)' }}>{pct(r.netPct)}</span>
    </div>
  )
}
