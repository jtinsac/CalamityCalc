import { motion } from 'framer-motion'
import CountUp from '../ui/CountUp'
import { Star, TrendingUp } from 'lucide-react'
import { signedPrefix } from '../../utils/calculations'

export function ProfitCard({
  netProfit,
  rating,
  delay = 0.15,
}) {
  const isPositive = netProfit >= 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      className="relative overflow-hidden rounded-2xl border border-gold/25 bg-gradient-to-br from-card via-[#1c1628] to-card p-6 shadow-[0_0_40px_rgba(244,197,66,0.08)] md:col-span-2 md:p-8"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-primary/15 blur-3xl" />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <TrendingUp
              className={`h-5 w-5 ${isPositive ? 'text-gold' : 'text-danger'}`}
              strokeWidth={1.75}
            />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Net Profit
            </p>
          </div>
          <p
            className={`font-display text-4xl md:text-5xl ${
              isPositive ? 'text-gold' : 'text-danger'
            }`}
          >
            {signedPrefix(netProfit)}
            <CountUp
              end={netProfit}
              decimals={2}
              duration={0.8}
              separator=","
              preserveValue
            />
            <span className="ml-2 text-2xl text-muted md:text-3xl">Gold</span>
          </p>
        </div>

        <div className="space-y-2 text-left sm:text-right">
          <div className="flex gap-1 sm:justify-end">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-5 w-5 ${
                  i < rating.stars
                    ? 'fill-gold text-gold'
                    : 'fill-transparent text-muted/40'
                }`}
                strokeWidth={1.5}
              />
            ))}
          </div>
          <p className="font-display text-lg tracking-wide text-text">
            {rating.label}
          </p>
        </div>
      </div>
    </motion.div>
  )
}
