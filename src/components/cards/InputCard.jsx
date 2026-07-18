import { motion } from 'framer-motion'

export function InputCard({ title, description, children, delay = 0 }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-white/8 bg-card/90 p-6 backdrop-blur-sm"
    >
      <div className="mb-6">
        <h2 className="font-display text-xl tracking-wide text-text md:text-2xl">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-sm text-muted">{description}</p>
        )}
      </div>
      <div className="space-y-5">{children}</div>
    </motion.section>
  )
}
