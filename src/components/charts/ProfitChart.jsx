import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { motion } from 'framer-motion'

const tooltipStyle = {
  backgroundColor: '#171A21',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '12px',
  color: '#F5F7FA',
}

export function ProfitChart({ results }) {
  if (!results) return null

  const breakdown = [
    { name: 'Gold Earned', value: Math.max(results.goldEarned, 0), color: '#00C2FF' },
    { name: 'Gold Spent', value: Math.max(results.goldSpent, 0), color: '#FF5B5B' },
    { name: 'Net Profit', value: Math.max(results.netProfit, 0), color: '#F4C542' },
  ]

  const weekly = [
    { name: 'Earned', value: results.goldEarnedPerWeek, fill: '#00C2FF' },
    { name: 'Spent', value: results.goldSpentPerWeek, fill: '#FF5B5B' },
    { name: 'Profit', value: results.netProfitPerWeek, fill: '#F4C542' },
  ]

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2 }}
        className="rounded-2xl border border-white/8 bg-card/90 p-5 backdrop-blur-sm"
      >
        <h3 className="mb-4 font-display text-lg tracking-wide text-text">
          Profit Breakdown
        </h3>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={breakdown}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                stroke="none"
              >
                {breakdown.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value) => [
                  Number(value).toLocaleString('en-US', {
                    maximumFractionDigits: 2,
                  }),
                  'Gold',
                ]}
              />
              <Legend wrapperStyle={{ color: '#9AA4B2', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.28 }}
        className="rounded-2xl border border-white/8 bg-card/90 p-5 backdrop-blur-sm"
      >
        <h3 className="mb-4 font-display text-lg tracking-wide text-text">
          Weekly Projection
        </h3>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weekly} barSize={36}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: '#9AA4B2', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#9AA4B2', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value) => [
                  Number(value).toLocaleString('en-US', {
                    maximumFractionDigits: 2,
                  }),
                  'Gold',
                ]}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {weekly.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  )
}
