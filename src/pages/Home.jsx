import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import WaveCanvas from '../components/WaveCanvas'
import BreathingText from '../components/BreathingText'

const navItems = [
  { path: '/introduction', label: 'INTRODUCTION' },
  { path: '/story', label: 'STORY' },
  { path: '/cast', label: 'CAST' },
  { path: '/staff', label: 'STAFF' },
  { path: '/theater', label: 'THEATER' },
  { path: '/news', label: 'NEWS' },
]

export default function Home() {
  return (
    <PageTransition>
      <div className="relative w-full h-dvh overflow-hidden bg-bg flex flex-col items-center justify-center">
        {/* Wave animation background */}
        <WaveCanvas />

        {/* Subtle gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-transparent to-bg/70 pointer-events-none" />

        {/* Center content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          {/* Catchcopy */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="text-text-muted text-xs md:text-sm tracking-[0.3em] mb-8"
          >
            声を失くした少年が、海辺の町で取り戻すもの——
          </motion.p>

          {/* Main title */}
          <h1 className="font-serif font-light">
            <BreathingText
              text="しびれ"
              className="text-6xl md:text-8xl lg:text-9xl tracking-[0.2em] text-text"
              delay={0.8}
            />
          </h1>

          {/* English title */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 2.0 }}
            className="text-text-muted text-[11px] md:text-xs tracking-[0.5em] mt-4"
          >
            NUMB
          </motion.p>

          {/* Info line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.5 }}
            className="mt-8 flex items-center gap-4 text-text-muted text-[10px] md:text-xs tracking-wider"
          >
            <span>監督：内山拓也</span>
            <span className="w-px h-3 bg-text-muted/30" />
            <span>2025</span>
            <span className="w-px h-3 bg-text-muted/30" />
            <span>118分</span>
          </motion.div>

          {/* Navigation links */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.0 }}
            className="mt-14"
          >
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 md:gap-x-10">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.path}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 3.0 + i * 0.1 }}
                >
                  <Link
                    to={item.path}
                    className="group relative text-[11px] md:text-xs tracking-[0.2em] text-text-muted hover:text-accent transition-colors duration-500"
                  >
                    {item.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-500 group-hover:w-full" />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        </div>

        {/* Distribution credit */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 3.5 }}
          className="absolute bottom-6 text-text-muted/40 text-[9px] tracking-[0.3em] z-10"
        >
          NAKACHIKA PICTURES
        </motion.p>
      </div>
    </PageTransition>
  )
}
