import CountUp from '../ui/CountUp'
import { Gem, Coins, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'
import { signedPrefix } from '../../utils/calculations'

export function SummaryBar({ totalWyrm, goldEarned, netProfit }) {
  const isPositive = netProfit >= 0

  const items = [
    {
      icon: Gem,
      label: 'Wyrm',
      value: totalWyrm,
      decimals: 0,
      color: 'text-primary',
      prefix: '',
    },
    {
      icon: Coins,
      label: 'Gold',
      value: goldEarned,
      decimals: 2,
      color: 'text-secondary',
      prefix: '',
    },
    {
      icon: TrendingUp,
      label: 'Profit',
      value: netProfit,
      decimals: 2,
      color: isPositive ? 'text-gold' : 'text-danger',
      prefix: signedPrefix(netProfit),
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-40 mb-8 border-b border-white/8 bg-[#0B0D12]/85 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-4 px-4 py-3 sm:justify-between sm:gap-6 md:px-6">
        {items.map(({ icon: Icon, label, value, decimals, color, prefix }) => (
          <div
            key={label}
            className="flex min-w-[140px] items-center justify-center gap-2.5 sm:justify-start"
          >
            <Icon className={`h-5 w-5 ${color}`} strokeWidth={1.75} />
            <p className={`font-display text-lg ${color} md:text-xl`}>
              {prefix}
              <CountUp
                end={Number(value) || 0}
                decimals={decimals}
                duration={0.65}
                separator=","
                preserveValue
              />{' '}
              <span className="text-sm font-sans font-medium text-muted">
                {label}
              </span>
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
