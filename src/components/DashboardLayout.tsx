import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'

// The desktop workspace: fixed sidebar + a centred, max-width content column
// that the five screens render into.
export function DashboardLayout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      <Sidebar />
      <div style={{ flex: 1, minWidth: 0, overflowX: 'hidden' }}>
        <div style={{ maxWidth: 1340, margin: '0 auto' }}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
