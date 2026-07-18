import { useMemo, useState } from 'react'
import { DEFAULT_INPUTS } from '../data/lookup'
import { calculateWyrmProfit, getFarmingRating } from '../utils/calculations'

export function useCalculator(initial = DEFAULT_INPUTS) {
  const [difficulty, setDifficulty] = useState(initial.difficulty)
  const [scrolls, setScrolls] = useState(initial.scrolls)
  const [goldPerWyrm, setGoldPerWyrm] = useState(initial.goldPerWyrm)

  const results = useMemo(
    () =>
      calculateWyrmProfit({
        difficulty,
        scrolls,
        goldPerWyrm,
      }),
    [difficulty, scrolls, goldPerWyrm],
  )

  const rating = useMemo(
    () => getFarmingRating(results?.roi ?? null),
    [results?.roi],
  )

  return {
    inputs: { difficulty, scrolls, goldPerWyrm },
    setDifficulty,
    setScrolls,
    setGoldPerWyrm,
    results,
    rating,
  }
}
