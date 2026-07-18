import { motion } from 'framer-motion'
import CountUp from '../ui/CountUp'

export function StatCard({
  icon: Icon,
  label,
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  delay = 0,
  accent = 'primary',
  displayValue,
}) {
  const accents = {
    primary: 'group-hover:border-primary/50 group-hover:shadow-[0_0_28px_rgba(122,59,255,0.18)]',
    secondary: 'group-hover:border-secondary/50 group-hover:shadow-[0_0_28px_rgba(0,194,255,0.18)]',
    gold: 'group-hover:border-gold/50 group-hover:shadow-[0_0_28px_rgba(244,197,66,0.18)]',
    danger: 'group-hover:border-danger/50 group-hover:shadow-[0_0_28px_rgba(255,91,91,0.18)]',
  }

  const iconColors = {
    primary: 'text-primary',
    secondary: 'text-secondary',
    gold: 'text-gold',
    danger: 'text-danger',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className={`group rounded-2xl border border-white/8 bg-card/90 p-5 backdrop-blur-sm transition-shadow duration-300 ${accents[accent]}`}
    >
      <div className="mb-3 flex items-center gap-2">
        {Icon && (
          <Icon className={`h-5 w-5 ${iconColors[accent]}`} strokeWidth={1.75} />
        )}
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          {label}
        </p>
      </div>
      <p className="font-display text-2xl text-text md:text-3xl">
        {displayValue ?? (
          <>
            {prefix}
            <CountUp
              end={Number(value) || 0}
              decimals={decimals}
              duration={0.7}
              separator=","
              preserveValue
            />
            {suffix}
          </>
        )}
      </p>
    </motion.div>
  )
}
