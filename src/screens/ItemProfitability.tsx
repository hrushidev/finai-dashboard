import { Card, Footnote, HeaderActions, ScreenHeader, SearchBox } from '../components/ui'
import { ProfitabilityTable } from '../components/ProfitabilityTable'
import { itemProfit } from '../data'

export default function ItemProfitability() {
  return (
    <div style={{ padding: 28 }}>
      <ScreenHeader title="Item-wise Profitability" subtitle="Margin by product grade — May 2024" right={<HeaderActions />} />
      <div style={{ marginBottom: 16 }}>
        <SearchBox placeholder="Search grade…" width={340} />
      </div>
      <Card style={{ padding: 24 }}>
        <ProfitabilityTable rows={itemProfit} firstCol="Item (Grade)" />
      </Card>
      <Footnote />
    </div>
  )
}
