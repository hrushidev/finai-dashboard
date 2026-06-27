import { Card, Footnote, ScreenHeader } from '../components/ui'

// Stub screen for nav destinations not yet designed (Reports, Settings).
export default function Placeholder({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div style={{ padding: 28 }}>
      <ScreenHeader title={title} subtitle={subtitle} />
      <Card style={{ padding: 48, textAlign: 'center' }}>
        <div style={{ fontSize: 15, fontWeight: 700 }}>{title} is coming soon</div>
        <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 6 }}>
          This section is part of the dashboard navigation but hasn't been designed yet.
        </div>
      </Card>
      <Footnote />
    </div>
  )
}
