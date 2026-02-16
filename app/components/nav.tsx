import Link from 'next/link'

const navItems = {
  '/': {
    name: 'home',
  },
  '/blog': {
    name: 'blog',
  }
}

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 mb-12 py-4 backdrop-blur-sm bg-white/50 dark:bg-black/50 border-b border-neutral-200/50 dark:border-neutral-800/50">
      <div className="flex items-center justify-between px-2 md:px-0">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-neutral-900 dark:bg-neutral-100"
        >
          rvk
        </Link>
        <div className="flex flex-row space-x-4">
          {Object.entries(navItems).map(([path, { name }]) => {
            return (
              <Link
                key={path}
                href={path}
                className="text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors font-medium relative"
              >
                {name}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
