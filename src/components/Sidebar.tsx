import { NavLink } from 'react-router-dom'
import { navItems, secondaryNavItems } from '../data'

export function Sidebar() {
  return (
    <div
      style={{
        width: 248,
        flex: 'none',
        background: '#14162b',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        position: 'sticky',
        top: 0,
        height: '100vh',
        boxSizing: 'border-box',
        padding: '26px 18px',
      }}
    >
      {/* brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '0 6px 24px' }}>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 11,
            background: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: 17,
            flex: 'none',
          }}
        >
          S
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 15, letterSpacing: '-.01em' }}>Sundar Group</div>
          <div style={{ fontSize: 11, color: '#9092ab' }}>Owner workspace</div>
        </div>
      </div>

      <div
        style={{
          fontSize: 10.5,
          letterSpacing: '.14em',
          color: '#6e7193',
          textTransform: 'uppercase',
          fontWeight: 700,
          padding: '6px 10px 8px',
        }}
      >
        Dashboards
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {navItems.map((n) => (
          <NavLink key={n.key} to={n.path} style={{ textDecoration: 'none' }}>
            {({ isActive }) => (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 11,
                  padding: '11px 10px',
                  borderRadius: 11,
                  fontSize: 14,
                  fontWeight: isActive ? 700 : 500,
                  cursor: 'pointer',
                  background: isActive ? 'var(--primary)' : 'transparent',
                  color: isActive ? '#fff' : '#b9bbcf',
                }}
              >
                <span style={{ width: 24, textAlign: 'center', fontSize: 15, flex: 'none' }}>{n.icon}</span>
                <span style={{ flex: 1 }}>{n.label}</span>
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: isActive ? '#fff' : 'transparent',
                    flex: 'none',
                  }}
                />
              </div>
            )}
          </NavLink>
        ))}
      </nav>

      <div
        style={{
          fontSize: 10.5,
          letterSpacing: '.14em',
          color: '#6e7193',
          textTransform: 'uppercase',
          fontWeight: 700,
          padding: '18px 10px 8px',
        }}
      >
        Workspace
      </div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {secondaryNavItems.map((n) => (
          <NavLink key={n.path} to={n.path} style={{ textDecoration: 'none' }}>
            {({ isActive }) => (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 11,
                  padding: '11px 10px',
                  borderRadius: 11,
                  fontSize: 14,
                  fontWeight: isActive ? 700 : 500,
                  cursor: 'pointer',
                  background: isActive ? 'var(--primary)' : 'transparent',
                  color: isActive ? '#fff' : '#b9bbcf',
                }}
              >
                <span style={{ width: 24, textAlign: 'center', fontSize: 15, flex: 'none' }}>{n.icon}</span>
                <span style={{ flex: 1 }}>{n.label}</span>
              </div>
            )}
          </NavLink>
        ))}
      </nav>

      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ background: '#1d2038', borderRadius: 14, padding: 14 }}>
          <div
            style={{
              fontSize: 11,
              color: '#9092ab',
              letterSpacing: '.06em',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}
          >
            Available balance
          </div>
          <div className="figure" style={{ fontSize: 26, fontWeight: 600, marginTop: 6 }}>
            ₹8.0L
          </div>
          <div style={{ fontSize: 11.5, color: '#86e2a8', marginTop: 2 }}>▲ healthy cash flow</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 6px' }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: 13,
              flex: 'none',
            }}
          >
            RP
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>Ravi Patel</div>
            <div style={{ fontSize: 11, color: '#9092ab' }}>Owner</div>
          </div>
          <span style={{ color: '#6e7193', fontSize: 16 }}>⚙</span>
        </div>
      </div>
    </div>
  )
}
