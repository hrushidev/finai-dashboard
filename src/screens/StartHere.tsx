import { Link } from 'react-router-dom'

// Landing page — entry point that routes to the desktop workspace, the mobile
// app, and the colour-direction reference.
export default function StartHere() {
  return (
    <div style={{ minHeight: '100vh', boxSizing: 'border-box', background: '#f1f2f6', color: '#14162b', padding: '64px 40px' }}>
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 13, marginBottom: 8 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              background: '#3a3bd6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: 19,
              color: '#fff',
            }}
          >
            S
          </div>
          <div style={{ fontSize: 11, letterSpacing: '.18em', fontWeight: 700, color: '#6b6e85', textTransform: 'uppercase' }}>
            Sundar Group · Business dashboard
          </div>
        </div>
        <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.05 }}>
          Your business, at a glance.
        </div>
        <div style={{ fontSize: 16, color: '#6b6e85', marginTop: 12, maxWidth: 620, lineHeight: 1.5 }}>
          Five simple screens — Overview, Sales, Inventory, Purchase and Payments — built for an owner to read in seconds.
          Big numbers, plain language, no data-science degree required.
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20, marginTop: 40 }}>
          <Link
            to="/overview"
            style={{
              display: 'block',
              background: '#fff',
              border: '1px solid #e6e7ee',
              borderRadius: 22,
              padding: 28,
              boxShadow: '0 1px 3px rgba(0,0,0,.05)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ fontSize: 11, letterSpacing: '.12em', fontWeight: 700, color: '#3a3bd6', textTransform: 'uppercase' }}>
                Web app
              </div>
              <span style={{ color: '#3a3bd6', fontSize: 20 }}>→</span>
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-.02em', marginTop: 14 }}>The desktop dashboard</div>
            <div style={{ fontSize: 14, color: '#6b6e85', marginTop: 7, lineHeight: 1.5 }}>
              Full sidebar workspace. Click between all five screens. This is the main build.
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 20, flexWrap: 'wrap' }}>
              {['Overview', 'Sales', 'Inventory', 'Purchase', 'Payments'].map((tag, i) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: i === 0 ? '#3a3bd6' : '#6b6e85',
                    background: i === 0 ? '#ecedfc' : '#f1f2f6',
                    padding: '6px 12px',
                    borderRadius: 999,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </Link>

          <Link
            to="/mobile"
            style={{ display: 'block', background: '#14162b', color: '#fff', borderRadius: 22, padding: 28, boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ fontSize: 11, letterSpacing: '.12em', fontWeight: 700, color: '#86e2a8', textTransform: 'uppercase' }}>
                Mobile app
              </div>
              <span style={{ color: '#fff', fontSize: 20 }}>→</span>
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-.02em', marginTop: 14 }}>On the go</div>
            <div style={{ fontSize: 14, opacity: 0.8, marginTop: 7, lineHeight: 1.5 }}>
              The same five screens in a phone, with a bottom tab bar. Tap to explore.
            </div>
            <div className="figure" style={{ fontSize: 30, fontWeight: 600, marginTop: 22 }}>
              ₹8.0L
              <span style={{ fontSize: 13, fontFamily: "'Plus Jakarta Sans'", opacity: 0.6, fontWeight: 500 }}> available</span>
            </div>
          </Link>
        </div>

        <div style={{ fontSize: 12, color: '#9a9cae', marginTop: 32 }}>
          Demo data reflects a ready-mix / building-materials business · all amounts in INR
        </div>
      </div>
    </div>
  )
}
