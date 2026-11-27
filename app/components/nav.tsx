import Link from 'next/link'
import { github } from 'app/data'

const navItems = [
  { href: '/#work', name: 'work' },
  { href: '/#stack', name: 'stack' },
  { href: '/blog', name: 'writing' },
  { href: '/hamsterman', name: 'archive' },
]

export function Navbar() {
  return (
    <aside className="side">
      <div className="side-inner">
        <Link href="/" className="logo">
          rvk<span>!</span>
        </Link>
        <div className="who">
          <p className="who-name">efe</p>
          <p className="who-role">reverse engineer and developer</p>
        </div>
        <p className="status">
          <span className="dot" aria-hidden="true" />
          open for commissions
        </p>
        <nav className="sidenav">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.name}
            </Link>
          ))}
        </nav>
        <a className="side-ext" href={github} target="_blank" rel="noopener noreferrer">
          github.com/jo0d5 ↗
        </a>
      </div>
    </aside>
  )
}
