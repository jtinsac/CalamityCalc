import { Gem } from 'lucide-react'
import { motion } from 'framer-motion'

export function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-8 text-center md:mb-10 md:text-left"
    >
      <div className="mb-4 inline-flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/40 bg-primary/15 shadow-[0_0_24px_rgba(122,59,255,0.35)]">
          <Gem className="h-6 w-6 text-primary" strokeWidth={1.75} />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-secondary">
            Calamity Companion
          </p>
          <h1 className="font-display text-3xl tracking-wide text-text md:text-4xl lg:text-5xl">
            Wyrm Shard Calculator
          </h1>
        </div>
      </div>
      <p className="max-w-xl text-sm text-muted md:text-base">
        Instant profit projections for Wyrm shard farming — every formula from
        your spreadsheet, none of the spreadsheet UI.
      </p>
    </motion.header>
  )
}
