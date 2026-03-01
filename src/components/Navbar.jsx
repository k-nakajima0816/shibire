import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { path: '/', label: 'TOP' },
  { path: '/introduction', label: 'INTRODUCTION' },
  { path: '/story', label: 'STORY' },
  { path: '/cast', label: 'CAST' },
  { path: '/staff', label: 'STAFF' },
  { path: '/theater', label: 'THEATER' },
  { path: '/news', label: 'NEWS' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="flex items-center justify-between px-6 md:px-12 py-4">
        <Link
          to="/"
          className="font-serif text-lg tracking-[0.3em] text-text hover:text-accent transition-colors duration-300"
        >
          しびれ
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navItems.filter(item => item.path !== '/').map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`text-[11px] tracking-[0.2em] transition-colors duration-300 ${
                  location.pathname === item.path
                    ? 'text-accent'
                    : 'text-text-muted hover:text-text'
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-1.5 bg-transparent border-none cursor-pointer"
          aria-label="メニュー"
        >
          <motion.span
            className="block w-6 h-[1px] bg-text"
            animate={isOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="block w-6 h-[1px] bg-text"
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="block w-6 h-[1px] bg-text"
            animate={isOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden absolute top-full left-0 w-full bg-bg/95 backdrop-blur-md border-t border-black/5"
          >
            <ul className="flex flex-col items-center py-8 gap-6">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`text-sm tracking-[0.2em] transition-colors duration-300 ${
                      location.pathname === item.path
                        ? 'text-accent'
                        : 'text-text-muted hover:text-text'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
