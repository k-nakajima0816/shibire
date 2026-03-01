import { Link } from 'react-router-dom'

const navItems = [
  { path: '/introduction', label: 'INTRODUCTION' },
  { path: '/story', label: 'STORY' },
  { path: '/cast', label: 'CAST' },
  { path: '/staff', label: 'STAFF' },
  { path: '/theater', label: 'THEATER' },
  { path: '/news', label: 'NEWS' },
]

export default function Footer() {
  return (
    <footer className="border-t border-black/8 py-16 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div>
            <Link
              to="/"
              className="font-serif text-2xl tracking-[0.3em] text-text hover:text-accent transition-colors"
            >
              しびれ
            </Link>
            <p className="text-text-muted text-xs mt-2 tracking-wider">NUMB</p>
          </div>

          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="text-[11px] tracking-[0.2em] text-text-muted hover:text-text transition-colors duration-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 pt-8 border-t border-black/8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-[10px] tracking-wider">
            &copy; 2025 NAKACHIKA PICTURES
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://x.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-text transition-colors text-xs tracking-wider"
            >
              X
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-text transition-colors text-xs tracking-wider"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
