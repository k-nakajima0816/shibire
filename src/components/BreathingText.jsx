import { motion } from 'framer-motion'

export default function BreathingText({ text, className = '', delay = 0 }) {
  const chars = text.split('')

  return (
    <span className={className} aria-label={text}>
      {chars.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, filter: 'blur(8px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{
            duration: 1.2,
            delay: delay + i * 0.12,
            ease: 'easeOut',
          }}
          className="inline-block"
          style={{ minWidth: char === ' ' ? '0.3em' : undefined }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  )
}
