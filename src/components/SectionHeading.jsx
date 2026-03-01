import { motion } from 'framer-motion'

export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-16 md:mb-20">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-[11px] md:text-xs tracking-[0.4em] text-text-muted"
      >
        {title}
      </motion.h1>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-serif text-2xl md:text-3xl tracking-[0.1em] mt-4 text-text"
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
        className="h-px bg-accent/30 mt-6 origin-left"
      />
    </div>
  )
}
