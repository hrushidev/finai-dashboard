import { Card, Footnote, HeaderActions, ScreenHeader, SearchBox } from '../components/ui'
import { ProfitabilityTable } from '../components/ProfitabilityTable'
import { customerProfit } from '../data'

export default function CustomerProfitability() {
  return (
    <div style={{ padding: 28 }}>
      <ScreenHeader title="Customer-wise Profitability" subtitle="Top 10 customers by sales — May 2024" right={<HeaderActions />} />
      <div style={{ marginBottom: 16 }}>
        <SearchBox placeholder="Search customer…" width={340} />
      </div>
      <Card style={{ padding: 24 }}>
        <ProfitabilityTable rows={customerProfit} firstCol="Customer (Top 10 by sales)" />
      </Card>
      <Footnote />
    </div>
  )
}
