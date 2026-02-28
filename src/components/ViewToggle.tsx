'use client'

export type ViewMode = 'grid' | 'list'

interface Props {
  value: ViewMode
  onChange: (mode: ViewMode) => void
}

export default function ViewToggle({ value, onChange }: Props) {
  const btn = (mode: ViewMode) => ({
    width: 32,
    height: 32,
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: value === mode ? 'var(--blue)' : 'transparent',
    color: value === mode ? 'white' : 'var(--text-tertiary)',
    transition: 'background 0.15s, color 0.15s',
  } as const)

  return (
    <div
      style={{
        display: 'flex',
        gap: 2,
        background: 'rgba(0,0,0,0.05)',
        borderRadius: 10,
        padding: 2,
      }}
    >
      {/* 缩略图 (网格) */}
      <button onClick={() => onChange('grid')} style={btn('grid')} title="缩略图">
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
          <rect x="1" y="1" width="5.5" height="5.5" rx="1.5" fill="currentColor"/>
          <rect x="8.5" y="1" width="5.5" height="5.5" rx="1.5" fill="currentColor"/>
          <rect x="1" y="8.5" width="5.5" height="5.5" rx="1.5" fill="currentColor"/>
          <rect x="8.5" y="8.5" width="5.5" height="5.5" rx="1.5" fill="currentColor"/>
        </svg>
      </button>
      {/* 列表 */}
      <button onClick={() => onChange('list')} style={btn('list')} title="列表">
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
          <rect x="1" y="2" width="4" height="4" rx="1" fill="currentColor"/>
          <rect x="7" y="3" width="7" height="2" rx="1" fill="currentColor"/>
          <rect x="1" y="8" width="4" height="4" rx="1" fill="currentColor"/>
          <rect x="7" y="9" width="7" height="2" rx="1" fill="currentColor"/>
        </svg>
      </button>
    </div>
  )
}
