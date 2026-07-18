import {
  Sword,
  ScrollText,
  Coins,
  Clock,
  Gem,
  Trophy,
  TrendingUp,
  CalendarDays,
  Percent,
} from 'lucide-react'
import { InputCard } from '../components/cards/InputCard'
import { StatCard } from '../components/cards/StatCard'
import { ProfitCard } from '../components/cards/ProfitCard'
import { ProfitChart } from '../components/charts/ProfitChart'
import { Select } from '../components/ui/Select'
import { Input } from '../components/ui/Input'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { SummaryBar } from '../components/layout/SummaryBar'
import { FloatingParticles } from '../components/effects/FloatingParticles'
import { useCalculator } from '../hooks/useCalculator'
import {
  DIFFICULTY_OPTIONS,
  SCROLL_OPTIONS,
  SCROLL_GOLD_COST,
} from '../data/lookup'
import { formatDuration, signedPrefix } from '../utils/calculations'

export default function Dashboard() {
  const {
    inputs,
    setDifficulty,
    setScrolls,
    setGoldPerWyrm,
    results,
    rating,
  } = useCalculator()

  if (!results) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted">
        Invalid inputs
      </div>
    )
  }

  const weeklyAccent = results.netProfitPerWeek >= 0 ? 'secondary' : 'danger'

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="fantasy-bg" aria-hidden />
      <FloatingParticles />

      <SummaryBar
        totalWyrm={results.totalWyrm}
        goldEarned={results.goldEarned}
        netProfit={results.netProfit}
      />

      <main className="relative z-10 mx-auto max-w-7xl px-4 pb-8 md:px-6">
        <Header />

        <div className="grid gap-8 lg:grid-cols-[340px_1fr] xl:grid-cols-[380px_1fr]">
          <InputCard
            title="Farming Setup"
            description="Change any value — results update instantly."
            delay={0.05}
          >
            <Select
              label="Difficulty"
              icon={Sword}
              value={inputs.difficulty}
              onChange={(e) => setDifficulty(Number(e.target.value))}
              options={DIFFICULTY_OPTIONS.map((d) => ({
                value: d,
                label: `Difficulty ${d}`,
              }))}
            />

            <Select
              label="Scrolls Used"
              icon={ScrollText}
              value={inputs.scrolls}
              onChange={(e) => setScrolls(Number(e.target.value))}
              options={SCROLL_OPTIONS.map((s) => ({
                value: s,
                label: `${s} Scroll${s > 1 ? 's' : ''} — ${SCROLL_GOLD_COST[s]} Gold`,
              }))}
            />

            <Input
              label="Gold per Wyrm"
              icon={Coins}
              type="number"
              step="0.001"
              min="0"
              value={inputs.goldPerWyrm}
              onChange={(e) => setGoldPerWyrm(Number(e.target.value))}
            />
          </InputCard>

          <section className="space-y-6">
            <div>
              <h2 className="mb-4 font-display text-xl tracking-wide text-text md:text-2xl">
                Results
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <StatCard
                  icon={Clock}
                  label="Farming Time"
                  displayValue={formatDuration(results.farmingMinutes)}
                  accent="secondary"
                  delay={0.08}
                />
                <StatCard
                  icon={Gem}
                  label="Base Wyrm"
                  value={results.baseWyrm}
                  decimals={1}
                  accent="primary"
                  delay={0.1}
                />
                <StatCard
                  icon={Trophy}
                  label="Boss Bonus"
                  value={results.bossBonus}
                  decimals={1}
                  accent="gold"
                  delay={0.12}
                />
                <StatCard
                  icon={Gem}
                  label="Total Wyrm"
                  value={results.totalWyrm}
                  decimals={1}
                  accent="primary"
                  delay={0.14}
                />
                <StatCard
                  icon={Coins}
                  label="Gold Earned"
                  value={results.goldEarned}
                  decimals={2}
                  accent="secondary"
                  delay={0.16}
                />
                <StatCard
                  icon={Coins}
                  label="Gold Spent"
                  value={results.goldSpent}
                  decimals={0}
                  accent="danger"
                  delay={0.18}
                />
                <ProfitCard
                  netProfit={results.netProfit}
                  rating={rating}
                  delay={0.2}
                />
                <StatCard
                  icon={TrendingUp}
                  label="Profit / Hour (Gold)"
                  value={results.profitPerHour}
                  decimals={2}
                  prefix={signedPrefix(results.profitPerHour)}
                  accent="gold"
                  delay={0.22}
                />
                <StatCard
                  icon={CalendarDays}
                  label="Weekly Profit (Gold)"
                  value={results.netProfitPerWeek}
                  decimals={2}
                  prefix={signedPrefix(results.netProfitPerWeek)}
                  accent={weeklyAccent}
                  delay={0.24}
                />
                <StatCard
                  icon={Gem}
                  label="Weekly Wyrm"
                  value={results.totalWyrmPerWeek}
                  decimals={1}
                  accent="primary"
                  delay={0.26}
                />
                <StatCard
                  icon={Percent}
                  label="ROI"
                  value={(results.roi ?? 0) * 100}
                  decimals={1}
                  suffix="%"
                  accent={results.roi >= 0 ? 'secondary' : 'danger'}
                  delay={0.28}
                />
              </div>
            </div>

            <div>
              <h2 className="mb-4 font-display text-xl tracking-wide text-text md:text-2xl">
                Analytics
              </h2>
              <ProfitChart results={results} />
            </div>
          </section>
        </div>

        <Footer />
      </main>
    </div>
  )
}
