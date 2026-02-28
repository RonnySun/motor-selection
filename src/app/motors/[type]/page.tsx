import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MOTOR_CATEGORIES, RADAR_DIMENSIONS } from '@/data/parameters'
import { PRESET_MOTORS } from '@/data/motors'
import MotorRadarChart from '@/components/MotorRadarChart'
import MotorList from '@/components/MotorList'

interface Props {
  params: Promise<{ type: string }>
}

export function generateStaticParams() {
  return MOTOR_CATEGORIES.map((c) => ({ type: c.key }))
}

export default async function MotorTypePage({ params }: Props) {
  const { type } = await params
  const cat = MOTOR_CATEGORIES.find((c) => c.key === type)
  if (!cat) notFound()

  const motors = PRESET_MOTORS.filter((m) => m.category === type)

  const card = { background: 'white', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-sm)', padding: '24px' }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
      {/* 返回 */}
      <Link
        href="/motors"
        style={{ fontSize: 14, color: 'var(--text-tertiary)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
      >
        ← 电机百科
      </Link>

      {/* 标题 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: cat.color + '18',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ width: 14, height: 14, borderRadius: '50%', background: cat.color }} />
        </div>
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)', lineHeight: 1 }}>
            {cat.label}
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-tertiary)', marginTop: 4 }}>{cat.labelEn}</p>
        </div>
      </div>

      {/* 工作原理 */}
      <section style={card}>
        <h2 style={{ fontSize: 17, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 10 }}>工作原理</h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 18 }}>{cat.description}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {cat.principles.map((p, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: cat.color,
                  color: 'white',
                  fontSize: 11,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: 1,
                }}
              >
                {i + 1}
              </div>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 优缺点 */}
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div style={card}>
          <h2 style={{ fontSize: 15, fontWeight: 600, color: '#34C759', marginBottom: 12 }}>优点</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {cat.pros.map((p) => (
              <div key={p} style={{ fontSize: 14, color: 'var(--text-secondary)', display: 'flex', gap: 8 }}>
                <span style={{ color: '#34C759', fontWeight: 600 }}>+</span> {p}
              </div>
            ))}
          </div>
        </div>
        <div style={card}>
          <h2 style={{ fontSize: 15, fontWeight: 600, color: '#FF3B30', marginBottom: 12 }}>缺点</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {cat.cons.map((c) => (
              <div key={c} style={{ fontSize: 14, color: 'var(--text-secondary)', display: 'flex', gap: 8 }}>
                <span style={{ color: '#FF3B30', fontWeight: 600 }}>−</span> {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 雷达图 */}
      {motors.length > 0 && (
        <section style={card}>
          <h2 style={{ fontSize: 17, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>参数特性雷达图</h2>
          <p style={{ fontSize: 13, color: 'var(--text-tertiary)', marginBottom: 20 }}>
            各维度满分 10 分，展示前 {Math.min(motors.length, 3)} 个型号对比
          </p>
          <MotorRadarChart motors={motors.slice(0, 3)} dimensions={RADAR_DIMENSIONS} height={360} />
        </section>
      )}

      {/* 型号列表 */}
      <section>
        {motors.length === 0 ? (
          <div style={{ ...card, textAlign: 'center', padding: 48 }}>
            <p style={{ color: 'var(--text-tertiary)', fontSize: 15 }}>
              暂无预置型号，可在{' '}
              <Link href="/library" style={{ color: 'var(--blue)', textDecoration: 'none' }}>
                电机库
              </Link>{' '}
              中添加
            </p>
          </div>
        ) : (
          <MotorList motors={motors} title="常见型号" showDetail />
        )}
      </section>
    </div>
  )
}
