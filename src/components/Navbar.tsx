import Link from 'next/link'

const NAV = [
  { href: '/motors', label: '电机百科' },
  { href: '/selection', label: '选型工具' },
  { href: '/library', label: '电机库' },
]

export default function Navbar() {
  return (
    <nav className="apple-nav">
      <div className="apple-nav-inner">
        <Link href="/" className="apple-nav-logo">
          MotorKit
        </Link>
        <div className="apple-nav-links">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="nav-pill">
              {item.label}
            </Link>
          ))}
          <Link href="/selection" className="btn-blue" style={{ fontSize: 14, padding: '6px 16px' }}>
            开始选型
          </Link>
        </div>
      </div>
    </nav>
  )
}
