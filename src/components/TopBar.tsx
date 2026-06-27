import { useState } from 'react'
import { HeaderActions } from './ui'

const RANGES = ['Today', 'Yesterday', 'This Week', 'This Month', 'This Quarter', 'This FY']

// Global toolbar across the desktop workspace: a broad date-range selector on
// the left, the active range and Filters/Export actions on the right.
export function TopBar() {
  const [range, setRange] = useState('This Month')

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        flexWrap: 'wrap',
        padding: '16px 28px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg)',
        position: 'sticky',
        top: 0,
        zIndex: 5,
      }}
    >
      <div style={{ display: 'flex', gap: 4, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 999, padding: 4 }}>
        {RANGES.map((r) => {
          const on = r === range
          return (
            <div
              key={r}
              onClick={() => setRange(r)}
              style={{
                fontSize: 12.5,
                fontWeight: 600,
                padding: '6px 13px',
                borderRadius: 999,
                cursor: 'pointer',
                background: on ? 'var(--ink)' : 'transparent',
                color: on ? '#fff' : 'var(--muted)',
              }}
            >
              {r}
            </div>
          )
        })}
      </div>

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            fontSize: 12.5,
            fontWeight: 600,
            color: 'var(--ink)',
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: 10,
            padding: '8px 14px',
          }}
        >
          01 May 2024 – 31 May 2024 ▾
        </div>
        <HeaderActions />
      </div>
    </div>
  )
}
