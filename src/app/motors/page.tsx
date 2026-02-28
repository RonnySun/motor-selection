import Link from 'next/link'
import { MOTOR_CATEGORIES } from '@/data/parameters'

const TABLE_DATA = [
  { key: 'stepper',    commutation: '电子换相',   control: '脉冲开环',   gearbox: '可选',    app: '3D打印、CNC' },
  { key: 'bldc',       commutation: '电子换相',   control: 'ESC 电调',  gearbox: '通常无',  app: '无人机、电动工具' },
  { key: 'brushed_dc', commutation: '碳刷机械',   control: '直接接电源', gearbox: '可选',    app: '玩具、家电' },
  { key: 'coreless',   commutation: '碳刷机械',   control: '直接接电源', gearbox: '可选',    app: '手术机器人、精密仪器' },
  { key: 'servo',      commutation: '电子换相',   control: '闭环伺服驱动', gearbox: '通常有', app: '工业自动化、机器人' },
  { key: 'linear',     commutation: '电子换相',   control: '闭环驱动',  gearbox: '无',      app: '精密平台、半导体' },
]

export default function MotorsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 52 }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)', marginBottom: 8 }}>
          电机百科
        </h1>
        <p style={{ fontSize: 16, color: 'var(--text-secondary)' }}>
          从物理原理理解各类电机的区别与特性
        </p>
      </div>

      {/* 对比表 */}
      <section>
        <h2 style={{ fontSize: 20, fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: 16 }}>
          分类维度对比
        </h2>
        <div style={{ background: 'white', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                {['类型', '动子', '换向方式', '控制方式', '减速箱', '典型应用'].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: '12px 20px',
                      textAlign: 'left',
                      fontSize: 12,
                      fontWeight: 600,
                      color: 'var(--text-tertiary)',
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      background: 'rgba(0,0,0,0.02)',
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TABLE_DATA.map(({ key, commutation, control, gearbox, app }, i) => {
                const cat = MOTOR_CATEGORIES.find((c) => c.key === key)!
                return (
                  <tr
                    key={key}
                    style={{
                      borderBottom: i < TABLE_DATA.length - 1 ? '1px solid rgba(0,0,0,0.04)' : 'none',
                    }}
                  >
                    <td style={{ padding: '14px 20px' }}>
                      <Link
                        href={`/motors/${key}`}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          fontWeight: 600,
                          color: 'var(--text-primary)',
                          textDecoration: 'none',
                        }}
                      >
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: cat.color, flexShrink: 0 }} />
                        {cat.label}
                      </Link>
                    </td>
                    <td style={{ padding: '14px 20px', color: 'var(--text-secondary)' }}>
                      {cat.rotorType === 'rotary' ? '旋转' : '线性'}
                    </td>
                    <td style={{ padding: '14px 20px', color: 'var(--text-secondary)' }}>{commutation}</td>
                    <td style={{ padding: '14px 20px', color: 'var(--text-secondary)' }}>{control}</td>
                    <td style={{ padding: '14px 20px', color: 'var(--text-secondary)' }}>{gearbox}</td>
                    <td style={{ padding: '14px 20px', color: 'var(--text-tertiary)' }}>{app}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 分类卡片 */}
      <section>
        <h2 style={{ fontSize: 20, fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: 16 }}>
          选择查看详情
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {MOTOR_CATEGORIES.map((cat) => (
            <Link
              key={cat.key}
              href={`/motors/${cat.key}`}
              className="card-hover"
              style={{
                display: 'block',
                background: 'white',
                borderRadius: 'var(--radius)',
                padding: '22px 20px',
                textDecoration: 'none',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: cat.color }} />
                <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
                  {cat.label}
                </span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 14, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {cat.description}
              </p>
              <div style={{ borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
                {cat.pros.slice(0, 2).map((p) => (
                  <div key={p} style={{ fontSize: 12, color: '#34C759', display: 'flex', gap: 5 }}>
                    <span>+</span>{p}
                  </div>
                ))}
                {cat.cons.slice(0, 2).map((c) => (
                  <div key={c} style={{ fontSize: 12, color: '#FF3B30', display: 'flex', gap: 5 }}>
                    <span>−</span>{c}
                  </div>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
