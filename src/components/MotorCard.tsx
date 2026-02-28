import Image from 'next/image'
import { MotorSpec } from '@/types'
import { ViewMode } from '@/components/ViewToggle'

interface Props {
  motor: MotorSpec
  score?: number
  warnings?: string[]
  showDetail?: boolean
  onDelete?: (id: string) => void
  viewMode?: ViewMode
}

const CATEGORY_LABEL: Record<string, string> = {
  stepper: '步进电机',
  bldc: '无刷直流',
  brushed_dc: '有刷直流',
  coreless: '空心杯',
  servo: '伺服电机',
  linear: '线性电机',
}

const CATEGORY_DOT: Record<string, string> = {
  stepper: '#6366f1',
  bldc: '#0ea5e9',
  brushed_dc: '#f59e0b',
  coreless: '#10b981',
  servo: '#ef4444',
  linear: '#8b5cf6',
}

const CATEGORY_IMAGE: Record<string, string> = {
  stepper: '/motors/stepper.svg',
  bldc: '/motors/bldc.svg',
  brushed_dc: '/motors/brushed_dc.svg',
  coreless: '/motors/coreless.svg',
  servo: '/motors/servo.svg',
  linear: '/motors/linear.svg',
}

export default function MotorCard({
  motor,
  score,
  warnings = [],
  showDetail = false,
  onDelete,
  viewMode = 'grid',
}: Props) {
  const catLabel = CATEGORY_LABEL[motor.category] ?? motor.category
  const dotColor = CATEGORY_DOT[motor.category] ?? '#86868B'
  const imgSrc = CATEGORY_IMAGE[motor.category]
  const dimStr = motor.dimensions.diameter
    ? `Ø${motor.dimensions.diameter} × ${motor.dimensions.length ?? '?'} mm`
    : `${motor.dimensions.width ?? '?'} × ${motor.dimensions.height ?? '?'} × ${motor.dimensions.length ?? '?'} mm`

  // ── 列表模式 ──────────────────────────────────────────
  if (viewMode === 'list') {
    return (
      <div
        style={{
          background: 'white',
          borderRadius: 14,
          padding: '14px 18px',
          boxShadow: 'var(--shadow-sm)',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          transition: 'box-shadow 0.2s',
        }}
      >
        {/* 图片 */}
        {imgSrc && (
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 10,
              background: dotColor + '12',
              flexShrink: 0,
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Image src={imgSrc} alt={catLabel} width={48} height={48} style={{ objectFit: 'contain' }} />
          </div>
        )}

        {/* 名称 + 分类 */}
        <div style={{ flex: '0 0 200px', minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {motor.name}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>
            {motor.manufacturer} · {motor.model}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 5 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: dotColor, flexShrink: 0 }} />
            <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{catLabel}</span>
            {motor.hasGearbox && (
              <span style={{ fontSize: 10, color: 'var(--text-tertiary)', background: 'rgba(0,0,0,0.05)', padding: '1px 6px', borderRadius: 980 }}>
                减速箱
              </span>
            )}
            {motor.source === 'user' && (
              <span style={{ fontSize: 10, color: '#f59e0b', background: 'rgba(245,158,11,0.1)', padding: '1px 6px', borderRadius: 980 }}>
                自定义
              </span>
            )}
          </div>
        </div>

        {/* 关键参数 */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px 16px' }}>
          <ListParam label="电压" value={`${motor.voltageMin}–${motor.voltageMax} V`} />
          <ListParam label="额定转速" value={`${motor.ratedSpeed.toLocaleString()} RPM`} />
          <ListParam label="堵转扭矩" value={`${motor.stallTorque.toLocaleString()} mN·m`} />
          <ListParam label="效率" value={`${motor.efficiency}%`} />
          <ListParam label="尺寸" value={dimStr} />
          <ListParam label="重量" value={`${motor.weight} g`} />
        </div>

        {/* 右侧：评分/价格 + 删除 */}
        <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 12 }}>
          {score !== undefined && (
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--blue)', lineHeight: 1 }}>{score.toFixed(0)}</div>
              <div style={{ fontSize: 10, color: 'var(--text-tertiary)', marginTop: 1 }}>评分</div>
            </div>
          )}
          {motor.price && !score && (
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>¥{motor.price}</div>
              <div style={{ fontSize: 10, color: 'var(--text-tertiary)', marginTop: 1 }}>参考价</div>
            </div>
          )}
          {onDelete && motor.source === 'user' && (
            <button onClick={() => onDelete(motor.id)} className="btn-delete">×</button>
          )}
        </div>
      </div>
    )
  }

  // ── 网格模式 (缩略图) ─────────────────────────────────
  return (
    <div
      style={{
        background: 'white',
        borderRadius: 'var(--radius)',
        boxShadow: 'var(--shadow-sm)',
        transition: 'box-shadow 0.2s',
        overflow: 'hidden',
      }}
    >
      {/* 图片区域 */}
      {imgSrc && (
        <div
          style={{
            background: dotColor + '0e',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px 0 12px',
            borderBottom: '1px solid rgba(0,0,0,0.04)',
          }}
        >
          <Image src={imgSrc} alt={catLabel} width={96} height={96} style={{ objectFit: 'contain' }} />
        </div>
      )}

      <div style={{ padding: '16px 20px 20px' }}>
        {/* 头部 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            {/* 类别 + 标签行 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: dotColor, flexShrink: 0 }} />
              <span style={{ fontSize: 12, color: 'var(--text-tertiary)', fontWeight: 500 }}>{catLabel}</span>
              {motor.hasGearbox && (
                <span style={{ fontSize: 11, color: 'var(--text-tertiary)', background: 'rgba(0,0,0,0.05)', padding: '1px 7px', borderRadius: 980 }}>
                  减速箱
                </span>
              )}
              {motor.source === 'user' && (
                <span style={{ fontSize: 11, color: '#f59e0b', background: 'rgba(245,158,11,0.1)', padding: '1px 7px', borderRadius: 980 }}>
                  自定义
                </span>
              )}
            </div>
            <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
              {motor.name}
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginTop: 2 }}>
              {motor.manufacturer} · {motor.model}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            {score !== undefined && (
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--blue)', lineHeight: 1 }}>{score.toFixed(0)}</div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 2 }}>评分</div>
              </div>
            )}
            {onDelete && motor.source === 'user' && (
              <button onClick={() => onDelete(motor.id)} className="btn-delete">×</button>
            )}
          </div>
        </div>

        {/* 参数网格 */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '6px 16px',
            padding: '14px 0',
            borderTop: '1px solid rgba(0,0,0,0.06)',
            borderBottom: showDetail || warnings.length > 0 || motor.price ? '1px solid rgba(0,0,0,0.06)' : 'none',
            marginBottom: showDetail || warnings.length > 0 || motor.price ? 14 : 0,
          }}
        >
          <Param label="电压" value={`${motor.voltageMin}–${motor.voltageMax} V`} />
          <Param label="额定转速" value={`${motor.ratedSpeed.toLocaleString()} RPM`} />
          <Param label="堵转扭矩" value={`${motor.stallTorque.toLocaleString()} mN·m`} />
          <Param label="效率" value={`${motor.efficiency}%`} />
          <Param label="尺寸" value={dimStr} />
          <Param label="重量" value={`${motor.weight} g`} />
        </div>

        {/* 描述 */}
        {showDetail && motor.description && (
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 12 }}>
            {motor.description}
          </p>
        )}

        {/* 用途标签 */}
        {motor.useCases.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: warnings.length > 0 || motor.price ? 12 : 0 }}>
            {motor.useCases.slice(0, 4).map((uc) => (
              <span key={uc} style={{ fontSize: 11, color: 'var(--text-secondary)', background: 'rgba(0,0,0,0.04)', padding: '3px 9px', borderRadius: 980 }}>
                {uc}
              </span>
            ))}
          </div>
        )}

        {/* 警告 */}
        {warnings.map((w, i) => (
          <div key={i} style={{ fontSize: 12, color: '#F59E0B', background: 'rgba(245,158,11,0.08)', borderRadius: 8, padding: '6px 10px', marginBottom: 6 }}>
            ⚠ {w}
          </div>
        ))}

        {/* 参考价 */}
        {motor.price && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid rgba(0,0,0,0.06)' }}>
            <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>参考价格</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>¥{motor.price}</span>
          </div>
        )}
      </div>
    </div>
  )
}

function Param({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
      <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{label}</span>
      <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>{value}</span>
    </div>
  )
}

function ListParam({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{label}</div>
      <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-primary)' }}>{value}</div>
    </div>
  )
}
