// Demo data for the Sundar Group dashboard — a ready-mix / building-materials
// business. All amounts in INR. Figures mirror the approved designs.
import type { CSSProperties } from 'react'

export const UP = 'var(--up)'
export const DOWN = 'var(--down)'
export const MUTED = 'var(--muted)'

// ---------------------------------------------------------------- Overview ---
export const receivables = [
  { name: 'Metro Traders', amt: '₹12.5L' },
  { name: 'Shree Enterprises', amt: '₹8.2L' },
  { name: 'Global Infra Pvt Ltd', amt: '₹5.1L' },
  { name: 'Krishna Retailers', amt: '₹2.45L' },
  { name: 'Bright Exports', amt: '₹1.35L' },
  { name: 'Others', amt: '₹1.6L' },
]

export const payables = [
  { name: 'Shree Suppliers', amt: '₹9.5L' },
  { name: 'Apex Distributors', amt: '₹6.4L' },
  { name: 'National Textiles', amt: '₹3.2L' },
  { name: 'Om Metals Pvt Ltd', amt: '₹1.5L' },
  { name: 'Super Pack Industries', amt: '₹0.45L' },
  { name: 'Others', amt: '₹1.15L' },
]

export type Impact = 'High' | 'Medium' | 'Low'
export const actions: { n: number; text: string; impact: Impact }[] = [
  { n: 1, text: 'Follow up on overdue receivables', impact: 'High' },
  { n: 2, text: 'Review high-value pending payments', impact: 'High' },
  { n: 3, text: 'Verify GST mismatches', impact: 'Medium' },
  { n: 4, text: 'Reconcile vendor balances', impact: 'Medium' },
  { n: 5, text: 'Complete pending compliance activities', impact: 'Low' },
]

export const attention = [
  { text: 'High-value overdue receivables', amt: '₹6.75L' },
  { text: 'Vendor payment overdue', amt: '₹4.2L' },
  { text: 'GST mismatch detected', amt: '₹1.35L' },
  { text: 'Negative cash flow in next 15 days', amt: '₹2.1L' },
  { text: 'Unreconciled transactions', amt: '₹85k' },
]

const NBSP = ' '
export const movers = [
  { label: 'Top Customer Growth', sub: 'Metro Traders', val: '₹8.4L', delta: '18%' },
  { label: 'Top Vendor Increase', sub: 'Shree Enterprises', val: '₹6.2L', delta: '15%' },
  { label: 'Purchase Increase', sub: NBSP, val: '₹12.4L', delta: '9%' },
  { label: 'Sales Increase', sub: NBSP, val: '₹16.75L', delta: '14%' },
  { label: 'Balance Movement', sub: NBSP, val: '₹3.25L', delta: '8%' },
]

export const overviewPeriods = ['Day', 'Week', 'Month', 'Quarter', 'Custom']

// ------------------------------------------------------------------- Sales ---
export const salesMonths = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May']
const salesThisYear = [52, 58, 55, 53, 60, 59, 57, 62, 60, 65, 63, 68]
const salesLastYear = [44, 48, 46, 45, 49, 48, 47, 50, 49, 52, 51, 55]
const salesMax = 75
export const salesTrend = salesMonths.map((m, i) => ({
  m,
  tyH: Math.round((salesThisYear[i] / salesMax) * 100) + '%',
  lyH: Math.round((salesLastYear[i] / salesMax) * 100) + '%',
}))

export const topCustomers = [
  { name: 'Mehta Traders', pct: '27%', arrow: '▲', color: UP, note: 'on time' },
  { name: 'Krishna Cement', pct: '5%', arrow: '▼', color: DOWN, note: '1 wk late' },
  { name: 'Desai & Sons', pct: '8%', arrow: '▲', color: UP, note: 'on time' },
  { name: 'Naik Hardware', pct: '5%', arrow: '▼', color: DOWN, note: 'on time' },
  { name: 'Lodha Site', pct: '6%', arrow: '▲', color: UP, note: 'project' },
]

export const itemMix = [
  { name: 'OPC 43', dir: 'Up', arrow: '▲', color: UP, w: '82%' },
  { name: 'PPC', dir: 'Steady', arrow: '■', color: MUTED, w: '58%' },
  { name: 'OPC 53', dir: 'Down', arrow: '▼', color: DOWN, w: '40%' },
  { name: 'PSC', dir: 'Down', arrow: '▼', color: DOWN, w: '28%' },
]

export const slipping = [
  { name: 'Patel Distributors', pct: '45%' },
  { name: 'Gupta Stores', pct: '50%' },
  { name: 'Soni Hardware', pct: '50%' },
]

export const salesInsights = [
  { icon: '↗', color: UP, text: 'Mehta is your growth engine — up 27% and still climbing.' },
  { icon: '↘', color: DOWN, text: 'Patel has halved over two months. Worth a visit before it slips away.' },
  { icon: '↗', color: UP, text: 'Demand is shifting from OPC 53 / PSC toward OPC 43.' },
  { icon: '◷', color: MUTED, text: 'Profitability per item unlocks once cost data is linked.' },
]

// --------------------------------------------------------------- Inventory ---
const INK = 'var(--ink)'
const AMBER = 'var(--accent)'
export const inventoryKpis = [
  { label: 'Inventory Value', val: '₹38L', sub: '≈ 1,900 tonnes', color: INK },
  { label: 'Stock Turns', val: '2.1×', sub: 'per month', color: INK },
  { label: 'Below Reorder', val: '3', sub: 'clinker critical', color: DOWN },
  { label: 'Dead Stock', val: '₹6L', sub: 'PSC + OPC 53', color: AMBER },
]

export const reorder = [
  { item: 'Clinker', onhand: '85 t', cover: '~2 d', coverColor: DOWN, by: 'today, before noon', byColor: DOWN },
  { item: 'Diesel', onhand: '1,400 L', cover: '~4 d', coverColor: AMBER, by: 'by Friday', byColor: AMBER },
  { item: 'Packing bags', onhand: '12,000', cover: '5 d', coverColor: INK, by: 'this week', byColor: MUTED },
]

export const fastest = [
  { name: 'Clinker', days: 'turns ~2 d', note: 'as fast as it arrives' },
  { name: 'OPC 43 cement', days: '~4 d', note: 'best seller' },
  { name: 'Limestone', days: '~6 d', note: 'healthy' },
]

export const slowest = [
  { name: 'PSC cement', days: '~52 d', note: 'barely sells' },
  { name: 'OPC 53 cement', days: '~38 d', note: 'demand shifting away' },
  { name: 'Old packing bags', days: '~30 d', note: "last season's print" },
]

export const inventoryInsights = [
  { color: DOWN, text: 'Clinker runs out in two days — replenish before it stalls production.' },
  { color: AMBER, text: '₹6L sits in slow-moving OPC 53 and PSC. Worth a clearance push.' },
  { color: 'var(--primary)', text: 'Working capital is healthy at 2.1 turns; raw material is lean.' },
  { color: UP, text: 'Demand is concentrating in OPC 43 — plan procurement around it.' },
]

// ---------------------------------------------------------------- Purchase ---
export const purchaseMonths = salesMonths
const purchaseSales = [51, 55, 59, 53, 58, 62, 58, 60, 61, 67, 64, 72]
const purchaseBuy = [29, 31, 35, 33, 38, 39, 37, 41, 40, 44, 43, 47]

// Build polyline point strings for an SVG line chart.
export function toPolyline(arr: number[], max: number, w: number, h: number, pad: number): string {
  return arr
    .map((v, i) => {
      const x = (i / (arr.length - 1)) * (w - 2 * pad) + pad
      const y = h - (v / max) * (h - 2 * pad) - pad
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
}

export const purchaseSalesPts = toPolyline(purchaseSales, 80, 1000, 280, 20)
export const purchaseBuyPts = toPolyline(purchaseBuy, 80, 1000, 280, 20)

// Grouped-bar heights (% of axis max) for the Purchase vs Sales chart.
const purchaseChartMax = 80
export const purchaseTrend = purchaseMonths.map((m, i) => ({
  m,
  salesH: Math.round((purchaseSales[i] / purchaseChartMax) * 100) + '%',
  buyH: Math.round((purchaseBuy[i] / purchaseChartMax) * 100) + '%',
}))

export const topItems = [
  { name: 'Limestone', amt: '₹22L', w: '100%', bar: 'var(--primary)', note: NBSP },
  { name: 'Power', amt: '₹8L', w: '40%', bar: 'var(--accent)', note: 'up 6% on the rate revision' },
  { name: 'Gypsum', amt: '₹6L', w: '30%', bar: 'var(--primary)', note: NBSP },
  { name: 'Fly ash', amt: '₹5L', w: '25%', bar: 'var(--primary)', note: NBSP },
  { name: 'Diesel', amt: '₹4L', w: '20%', bar: 'var(--primary)', note: NBSP },
]

export const suppliers = [
  { name: 'Yadav & Co.', spend: '₹22L', note: 'concentration' },
  { name: 'MSEDCL (power)', spend: '₹8L', note: 'rate up' },
  { name: 'Konkan Minerals', spend: '₹6L', note: 'steady' },
  { name: 'Indo Fly Ash', spend: '₹5L', note: 'best price' },
  { name: 'BharatBenz', spend: '₹4L', note: 'steady' },
]

export const purchaseKpis = [
  { label: 'Purchase as % of sales', val: '66%' },
  { label: 'On-time delivery', val: '94%' },
  { label: 'Average lead time', val: '1.4 d' },
  { label: 'Supplier concentration', val: '49%' },
]

export const purchaseInsights = [
  { color: 'var(--primary)', text: 'Limestone is two-thirds of spend through one supplier — a 5% slip adds ₹1L a month.' },
  { color: AMBER, text: 'Power is the only rising cost. Check the tariff hike against running hours.' },
  { color: UP, text: 'Purchases are flat while sales climb — your margin is widening.' },
]

// ---------------------------------------------------------------- Payments ---
export const paymentsPeriods = ['Today', '5 Days', 'Week', '15 Days']

export const paymentsKpis = [
  { label: 'Owed to You', val: '₹18.4L', sub: '12 dealers', color: INK },
  { label: 'Overdue', val: '₹3.2L', sub: '4 dealers', color: DOWN },
  { label: 'Avg Days to Pay', val: '9', sub: 'days', color: INK },
  { label: 'Collected (MTD)', val: '₹52L', sub: 'level with April', color: UP },
]

const agingVals = [9.2, 6.0, 2.0, 0.9, 0.3]
const agingMax = 9.2
const agingColors = [MUTED, AMBER, '#e07a3a', DOWN, DOWN]
const agingLabels = ['Current', '1–15 D', '16–30 D', '31–45 D', '45 D +']
export const aging = agingVals.map((v, i) => ({
  val: '₹' + v.toFixed(1) + 'L',
  h: Math.max(6, Math.round((v / agingMax) * 100)) + '%',
  color: agingColors[i],
  label: agingLabels[i],
}))

export const collectMonths = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May']
const collectVals = [44, 47, 46, 43, 50, 52]
export const collectPts = toPolyline(collectVals, 60, 500, 200, 14)

export const chase: { name: string; amt: string; days: string; daysColor: string; last: string; remark: string; pri: Impact }[] = [
  { name: 'Soni Hardware', amt: '₹1.3L', days: '33', daysColor: DOWN, last: '5 days ago', remark: 'paying in parts', pri: 'High' },
  { name: 'Bhagat & Sons', amt: '₹80k', days: '22', daysColor: AMBER, last: '2 days ago', remark: 'disputes load', pri: 'High' },
  { name: 'Patel Distributors', amt: '₹60k', days: '47', daysColor: DOWN, last: '8 days ago', remark: 'gone quiet', pri: 'High' },
  { name: 'Gupta Stores', amt: '₹50k', days: '18', daysColor: AMBER, last: 'yesterday', remark: 'slow this month', pri: 'Medium' },
]

export const paymentsInsights = [
  { color: DOWN, text: '₹3.2L is overdue across 4 dealers — Patel at 47 days needs a call today.' },
  { color: UP, text: 'Collection speed is steady at 9 days, well inside your 15-day terms.' },
  { color: 'var(--primary)', text: 'Soni is paying in parts. A payment plan beats writing it off.' },
  { color: AMBER, text: 'Clearing the overdue bucket would free ₹3.2L of cash this month.' },
]

// ---------------------------------------------------- badge style helpers ---
const impactMap: Record<Impact, [string, string]> = {
  High: ['#fdecec', '#c0392b'],
  Medium: ['#fdf3e3', '#b8791f'],
  Low: ['#eaf6ec', '#2f8a45'],
}
export function impactBadge(impact: Impact): CSSProperties {
  const [bg, color] = impactMap[impact]
  return { fontSize: 11, fontWeight: 700, padding: '4px 9px', borderRadius: 6, background: bg, color }
}

// ----------------------------------------------------- profitability data ---
// Format a rupee amount with Indian digit grouping (e.g. 7,16,24,084).
export function inr(n: number): string {
  const neg = n < 0
  const s = Math.round(Math.abs(n)).toString()
  let last3 = s.slice(-3)
  let rest = s.slice(0, -3)
  if (rest) last3 = ',' + last3
  rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',')
  return (neg ? '−₹' : '₹') + rest + last3
}

export function pct(n: number): string {
  return (n < 0 ? '−' : '') + Math.abs(n).toFixed(1) + '%'
}

export type ProfitRow = {
  name: string
  qty: string
  sales: number
  purchase: number
  gross: number
  grossPct: number
  expense: number
  net: number
  netPct: number
}

// Build a row from sales, gross-margin fraction and an expense fraction of
// gross — so every derived figure stays internally consistent.
function profit(name: string, qty: string, sales: number, gpr: number, expFrac: number): ProfitRow {
  const gross = Math.round(sales * gpr)
  const purchase = sales - gross
  const expense = Math.round(gross * expFrac)
  const net = gross - expense
  return {
    name,
    qty,
    sales,
    purchase,
    gross,
    grossPct: (gross / sales) * 100,
    expense,
    net,
    netPct: (net / sales) * 100,
  }
}

export function profitTotals(rows: ProfitRow[]): Omit<ProfitRow, 'name' | 'qty'> & { name: string; qty: string } {
  const sum = (sel: (r: ProfitRow) => number) => rows.reduce((a, r) => a + sel(r), 0)
  const sales = sum((r) => r.sales)
  const gross = sum((r) => r.gross)
  const net = sum((r) => r.net)
  return {
    name: 'TOTAL',
    qty: '',
    sales,
    purchase: sum((r) => r.purchase),
    gross,
    grossPct: (gross / sales) * 100,
    expense: sum((r) => r.expense),
    net,
    netPct: (net / sales) * 100,
  }
}

// Item-wise (ready-mix concrete grades).
export const itemProfit: ProfitRow[] = [
  profit('M-30', '1,22,150 m³', 71624084, 0.39, 0.62),
  profit('M-30 FF', '78,400 m³', 46740250, 0.33, 0.68),
  profit('M-35', '94,300 m³', 58210900, 0.36, 0.6),
  profit('M-35 FF', '41,200 m³', 27430500, 0.31, 0.71),
  profit('M-40', '63,500 m³', 41250000, 0.34, 0.66),
  profit('M-45', '28,900 m³', 19840000, 0.29, 0.78),
  profit('M-20', '15,400 m³', 9860000, 0.22, 1.15),
  profit('M-25', '11,200 m³', 7130000, 0.18, 1.32),
]

// Customer-wise (top 10 by sales).
export const customerProfit: ProfitRow[] = [
  profit('SVN Constructions Pvt Ltd', '46,800 m³', 31260000, 0.31, 0.6),
  profit('Krija Engineers LLP', '38,200 m³', 25430000, 0.34, 0.58),
  profit('UC Punawale Skyscrapers LLP', '34,500 m³', 22810000, 0.33, 0.61),
  profit('Shree Infra Solution', '29,900 m³', 19640000, 0.3, 0.64),
  profit('Arun Sheth and Company', '24,700 m³', 16120000, 0.28, 0.67),
  profit('Unique Spaces LLP', '21,300 m³', 13980000, 0.32, 0.62),
  profit('ZSN Infra LLP', '18,600 m³', 11740000, 0.26, 0.74),
  profit('Sapthagiri Infra', '14,200 m³', 8910000, 0.21, 0.98),
  profit('BR Square LLP', '10,800 m³', 6620000, 0.17, 1.28),
  profit('Pinnacle Realty LLP', '8,400 m³', 5040000, 0.15, 1.42),
]

// --------------------------------------------------------- navigation map ---
export type ScreenKey = 'overview' | 'sales' | 'inventory' | 'purchase' | 'payments'
export const navItems: { key: ScreenKey; label: string; icon: string; path: string }[] = [
  { key: 'overview', label: 'Overview', icon: '◧', path: '/overview' },
  { key: 'sales', label: 'Sales', icon: '↗', path: '/sales' },
  { key: 'inventory', label: 'Inventory', icon: '▦', path: '/inventory' },
  { key: 'purchase', label: 'Purchase', icon: '⇄', path: '/purchase' },
  { key: 'payments', label: 'AR & AP', icon: '₹', path: '/ar-ap' },
]

// Secondary sidebar items below the dashboards group.
export const secondaryNavItems: { label: string; icon: string; path: string }[] = [
  { label: 'Reports', icon: '▤', path: '/reports' },
  { label: 'Settings', icon: '⚙', path: '/settings' },
]

export const mobileTitles: Record<ScreenKey, { k: string; t: string }> = {
  overview: { k: 'Sundar Group', t: 'Overview' },
  sales: { k: 'This month vs last year', t: 'Sales' },
  inventory: { k: "What's in the yard", t: 'Inventory' },
  purchase: { k: 'What you spend', t: 'Purchase' },
  payments: { k: 'Money in, money owed', t: 'AR & AP' },
}
