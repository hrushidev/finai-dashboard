import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'

// The desktop workspace: fixed sidebar + a global date-range toolbar over a
// centred, max-width content column that the screens render into.
export function DashboardLayout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      <Sidebar />
      <div style={{ flex: 1, minWidth: 0, overflowX: 'hidden' }}>
        <TopBar />
        <div style={{ maxWidth: 1340, margin: '0 auto' }}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
