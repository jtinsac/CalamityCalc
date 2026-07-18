import {
  DIFFICULTY_LOOKUP,
  SCROLL_GOLD_COST,
  GOLD_TO_PHP_DIVISOR,
  GOLD_TO_PHP_MULTIPLIER,
} from '../data/lookup'

/** VLOOKUP(difficulty, Lookup!A:C, col, FALSE) */
export function vlookupDifficulty(difficulty) {
  const row = DIFFICULTY_LOOKUP.find((r) => r.difficulty === Number(difficulty))
  if (!row) return null
  return row
}

/**
 * Exact replica of Calamity_Wyrm_Dashboard_v4.xlsx Dashboard formulas.
 *
 * Inputs map to spreadsheet cells:
 *   difficulty  → B3
 *   scrolls     → B4
 *   goldPerWyrm → B6  (Gold per Shard)
 */
export function calculateWyrmProfit({ difficulty, scrolls, goldPerWyrm }) {
  const lookup = vlookupDifficulty(difficulty)
  if (!lookup) {
    return null
  }

  const B3 = Number(difficulty)
  const B4 = Number(scrolls)
  const B6 = Number(goldPerWyrm)

  // E3 = VLOOKUP(B3, Lookup!A:C, 2, FALSE)
  const E3 = lookup.minFrac

  // E4 = B4 * E3
  const E4 = B4 * E3

  // B5 = IF(B4=1,100,IF(B4=2,250,IF(B4=3,475,IF(B4=4,825,""))))
  const B5 = SCROLL_GOLD_COST[B4] ?? null
  if (B5 === null || Number.isNaN(B6)) {
    return null
  }

  // E5 = B5 * 7
  const E5 = B5 * 7

  // E6 = B4 * (E3 * 1440) * (VLOOKUP(B3, Lookup!A:C, 3, FALSE) / 60)
  const E6 = B4 * (E3 * 1440) * (lookup.shardsHr / 60)

  // E7 = E6  (Boss Bonus equals Base Shards)
  const E7 = E6

  // E8 = E6 + E7
  const E8 = E6 + E7

  // E9 = E8 * 7
  const E9 = E8 * 7

  // E10 = E8 * B6
  const E10 = E8 * B6

  // E11 = E10 * 7
  const E11 = E10 * 7

  // E12 = E10 - B5
  const E12 = E10 - B5

  // E13 = E12 * 7
  const E13 = E12 * 7

  // E14 = (E13 / 100) * 60
  const E14 = (E13 / GOLD_TO_PHP_DIVISOR) * GOLD_TO_PHP_MULTIPLIER

  // E15 = IF(B5=0, "", E12 / B5)
  const E15 = B5 === 0 ? null : E12 / B5

  // Derived display helpers (not separate Excel cells, but from E4 time)
  const farmingMinutes = E4 * 1440
  const farmingHours = E4 * 24
  const profitPerHour = farmingHours > 0 ? E12 / farmingHours : 0

  return {
    difficulty: B3,
    scrolls: B4,
    goldPerWyrm: B6,
    minutesPerScroll: E3,
    minutesPerScrollDisplay: farmingMinutes / B4,
    totalFarmingTime: E4,
    farmingMinutes,
    farmingHours,
    goldSpent: B5,
    goldSpentPerWeek: E5,
    baseWyrm: E6,
    bossBonus: E7,
    totalWyrm: E8,
    totalWyrmPerWeek: E9,
    goldEarned: E10,
    goldEarnedPerWeek: E11,
    netProfit: E12,
    netProfitPerWeek: E13,
    netProfitPhp: E14,
    roi: E15,
    profitPerHour,
  }
}

export function getFarmingRating(roi) {
  if (roi === null || Number.isNaN(roi)) {
    return { stars: 0, label: 'No Data', tone: 'muted' }
  }
  if (roi >= 2) return { stars: 5, label: 'Legendary Farming', tone: 'gold' }
  if (roi >= 1) return { stars: 5, label: 'Excellent Farming', tone: 'gold' }
  if (roi >= 0.5) return { stars: 4, label: 'Strong Farming', tone: 'secondary' }
  if (roi >= 0.15) return { stars: 3, label: 'Solid Farming', tone: 'primary' }
  if (roi >= 0) return { stars: 2, label: 'Modest Farming', tone: 'muted' }
  return { stars: 1, label: 'Loss Farming', tone: 'danger' }
}

export function formatNumber(value, decimals = 0) {
  if (value === null || value === undefined || Number.isNaN(value)) return '—'
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

export function formatDuration(minutes) {
  if (!minutes && minutes !== 0) return '—'
  const totalSeconds = Math.round(minutes * 60)
  const hrs = Math.floor(totalSeconds / 3600)
  const mins = Math.floor((totalSeconds % 3600) / 60)
  const secs = totalSeconds % 60
  if (hrs > 0) return `${hrs}h ${mins}m ${secs}s`
  if (mins > 0) return `${mins}m ${secs}s`
  return `${secs}s`
}

/** Prefix for signed gold values (+ for profit; minus comes from the number). */
export function signedPrefix(value) {
  return Number(value) > 0 ? '+' : ''
}
