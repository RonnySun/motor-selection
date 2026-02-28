'use client'

import { useState } from 'react'
import { MotorSpec } from '@/types'
import MotorCard from '@/components/MotorCard'
import ViewToggle, { ViewMode } from '@/components/ViewToggle'

interface Props {
  motors: MotorSpec[]
  title?: string
  showDetail?: boolean
  onDelete?: (id: string) => void
}

export default function MotorList({ motors, title, showDetail = false, onDelete }: Props) {
  const [viewMode, setViewMode] = useState<ViewMode>('grid')

  return (
    <div>
      {title && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
            {title}
            <span style={{ fontSize: 14, fontWeight: 400, color: 'var(--text-tertiary)', marginLeft: 8 }}>
              {motors.length} 个
            </span>
          </h2>
          <ViewToggle value={viewMode} onChange={setViewMode} />
        </div>
      )}
      {!title && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
          <ViewToggle value={viewMode} onChange={setViewMode} />
        </div>
      )}

      {motors.length === 0 ? (
        <div
          style={{
            background: 'white',
            borderRadius: 'var(--radius)',
            boxShadow: 'var(--shadow-sm)',
            padding: 48,
            textAlign: 'center',
          }}
        >
          <p style={{ color: 'var(--text-tertiary)', fontSize: 15 }}>暂无电机</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
          {motors.map((motor) => (
            <MotorCard
              key={motor.id}
              motor={motor}
              viewMode="grid"
              showDetail={showDetail}
              onDelete={onDelete && motor.source === 'user' ? onDelete : undefined}
            />
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {motors.map((motor) => (
            <MotorCard
              key={motor.id}
              motor={motor}
              viewMode="list"
              showDetail={showDetail}
              onDelete={onDelete && motor.source === 'user' ? onDelete : undefined}
            />
          ))}
        </div>
      )}
    </div>
  )
}
