import Link from 'next/link'
import { MOTOR_CATEGORIES } from '@/data/parameters'

const FEATURES = [
  {
    icon: '⚡',
    title: '电机百科',
    desc: '从物理原理出发，理解步进、无刷、伺服等各类电机的核心差异',
    href: '/motors',
  },
  {
    icon: '◎',
    title: '智能选型',
    desc: '输入电压、扭矩、转速等需求，自动过滤匹配并排序推荐',
    href: '/selection',
  },
  {
    icon: '◫',
    title: '电机库',
    desc: '管理你积累的型号数据，预置 14 款 + 随时手动录入',
    href: '/library',
  },
]

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 72 }}>
      {/* Hero */}
      <section style={{ textAlign: 'center', paddingTop: 48, paddingBottom: 16 }}>
        <div
          style={{
            display: 'inline-block',
            fontSize: 12,
            fontWeight: 500,
            color: 'var(--blue)',
            background: 'rgba(0,113,227,0.08)',
            padding: '4px 12px',
            borderRadius: 980,
            marginBottom: 20,
            letterSpacing: '0.04em',
          }}
        >
          电机选型工具
        </div>
        <h1
          style={{
            fontSize: 52,
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
            color: 'var(--text-primary)',
            marginBottom: 20,
          }}
        >
          为每个项目，
          <br />
          找到最合适的电机
        </h1>
        <p
          style={{
            fontSize: 17,
            color: 'var(--text-secondary)',
            lineHeight: 1.65,
            maxWidth: 520,
            margin: '0 auto 36px',
          }}
        >
          从物理原理理解电机分类，用六边形雷达图看清参数制约，数据库匹配完成精准选型。
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link
            href="/selection"
            className="btn-blue"
            style={{ fontSize: 15, padding: '12px 24px' }}
          >
            开始选型
          </Link>
          <Link
            href="/motors"
            className="btn-secondary"
            style={{ fontSize: 15, padding: '12px 24px', color: 'var(--blue)' }}
          >
            浏览百科
          </Link>
        </div>
      </section>

      {/* 功能入口 */}
      <section>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {FEATURES.map((f) => (
            <Link
              key={f.href}
              href={f.href}
              className="card-hover"
              style={{
                display: 'block',
                background: 'white',
                borderRadius: 'var(--radius)',
                padding: '28px 24px',
                textDecoration: 'none',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 14 }}>{f.icon}</div>
              <div
                style={{
                  fontSize: 17,
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  marginBottom: 6,
                  letterSpacing: '-0.01em',
                }}
              >
                {f.title}
              </div>
              <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {f.desc}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 电机分类 */}
      <section>
        <div style={{ marginBottom: 20 }}>
          <h2
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
            }}
          >
            六大电机类别
          </h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>
            基于物理原理的分类体系
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {MOTOR_CATEGORIES.map((cat) => (
            <Link
              key={cat.key}
              href={`/motors/${cat.key}`}
              className="card-hover-sm"
              style={{
                display: 'block',
                background: 'white',
                borderRadius: 'var(--radius)',
                padding: '20px',
                textDecoration: 'none',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: cat.color,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {cat.label}
                </span>
                <span style={{ fontSize: 12, color: 'var(--text-tertiary)', marginLeft: 'auto' }}>
                  {cat.labelEn}
                </span>
              </div>
              <p
                style={{
                  fontSize: 13,
                  color: 'var(--text-secondary)',
                  lineHeight: 1.55,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {cat.description}
              </p>
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                {cat.pros.slice(0, 2).map((p) => (
                  <span
                    key={p}
                    style={{
                      fontSize: 11,
                      color: '#34C759',
                      background: 'rgba(52,199,89,0.08)',
                      padding: '2px 8px',
                      borderRadius: 980,
                    }}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
