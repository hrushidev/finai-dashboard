import type { CSSProperties, ReactNode } from 'react'

const cardBase: CSSProperties = {
  background: 'var(--card)',
  border: '1px solid var(--border)',
  borderRadius: 18,
  boxShadow: '0 1px 2px rgba(0,0,0,.03)',
}

export function Card({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ ...cardBase, padding: 22, ...style }}>{children}</div>
}

export function SectionLabel({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        fontSize: 13,
        letterSpacing: '.1em',
        fontWeight: 800,
        textTransform: 'uppercase',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

export function ViewAll({ children = 'View all' }: { children?: ReactNode }) {
  return <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 700, cursor: 'pointer' }}>{children}</div>
}

// The dark page title block shared by every screen header.
export function ScreenHeader({
  title,
  subtitle,
  right,
}: {
  title: string
  subtitle: string
  right?: ReactNode
}) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        gap: 24,
        marginBottom: 22,
      }}
    >
      <div>
        <div
          style={{
            fontSize: 11,
            letterSpacing: '.16em',
            fontWeight: 700,
            color: 'var(--muted)',
            textTransform: 'uppercase',
          }}
        >
          Sundar Group
        </div>
        <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-.02em', lineHeight: 1.05, marginTop: 4 }}>
          {title}
        </div>
        <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>{subtitle}</div>
      </div>
      {right}
    </div>
  )
}

// A rounded pill toggle group (Customers / Items / Regions, period filters, …).
export function PillToggle({
  options,
  active,
  onChange,
}: {
  options: string[]
  active: string
  onChange?: (v: string) => void
}) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 6,
        padding: 4,
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 999,
      }}
    >
      {options.map((label) => {
        const on = label === active
        return (
          <div
            key={label}
            onClick={() => onChange?.(label)}
            style={{
              fontSize: 12.5,
              fontWeight: 600,
              padding: '7px 15px',
              borderRadius: 999,
              cursor: 'pointer',
              background: on ? 'var(--primary)' : 'transparent',
              color: on ? '#fff' : 'var(--muted)',
            }}
          >
            {label}
          </div>
        )
      })}
    </div>
  )
}

// A rounded search input matching the card surface.
export function SearchBox({ placeholder, width = 280 }: { placeholder: string; width?: number | string }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        width,
        maxWidth: '100%',
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 999,
        padding: '8px 14px',
      }}
    >
      <span style={{ color: 'var(--muted)', fontSize: 14 }}>⌕</span>
      <input
        placeholder={placeholder}
        style={{
          border: 'none',
          outline: 'none',
          background: 'transparent',
          flex: 1,
          fontFamily: 'inherit',
          fontSize: 13,
          color: 'var(--ink)',
        }}
      />
    </div>
  )
}

// "Filters" + "Export" header actions shown on data-heavy screens.
export function HeaderActions() {
  const btn: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    padding: '8px 14px',
    fontSize: 12.5,
    fontWeight: 600,
    color: 'var(--ink)',
    cursor: 'pointer',
  }
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <button style={btn}>⚐ Filters</button>
      <button style={btn}>⤓ Export</button>
    </div>
  )
}

export function Footnote() {
  return (
    <div style={{ fontSize: 11.5, color: 'var(--muted)', textAlign: 'center', paddingTop: 18 }}>
      All amounts in INR · Data as of 31 May 2024, 11:59 PM
    </div>
  )
}

// A labelled insight row with a coloured leading dot/icon.
export function InsightRow({ color, icon, text }: { color: string; icon?: string; text: string }) {
  return (
    <div style={{ display: 'flex', gap: 11, padding: '12px 0', borderTop: '1px solid var(--border)' }}>
      <span
        style={{
          color,
          fontSize: icon ? 14 : 9,
          flex: 'none',
          marginTop: icon ? 0 : 5,
        }}
      >
        {icon ?? '●'}
      </span>
      <span style={{ fontSize: 13.5, lineHeight: 1.45 }}>{text}</span>
    </div>
  )
}
