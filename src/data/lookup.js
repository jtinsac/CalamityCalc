/**
 * Exact lookup table from Calamity_Wyrm_Dashboard_v4.xlsx → Lookup sheet.
 * MinFrac = minutes/scroll as Excel day-fraction (minutes / 1440)
 * ShardsHr = base shards earned per hour at that difficulty
 */
export const DIFFICULTY_LOOKUP = [
  { difficulty: 9, minFrac: 0.04166666666666666, shardsHr: 600 },
  { difficulty: 10, minFrac: 0.04005787037037037, shardsHr: 642 },
  { difficulty: 11, minFrac: 0.03851851851851852, shardsHr: 687 },
  { difficulty: 12, minFrac: 0.03703703703703703, shardsHr: 735 },
  { difficulty: 13, minFrac: 0.03561342592592592, shardsHr: 786 },
  { difficulty: 14, minFrac: 0.03424768518518519, shardsHr: 841 },
  { difficulty: 15, minFrac: 0.03292824074074074, shardsHr: 900 },
  { difficulty: 16, minFrac: 0.03166666666666667, shardsHr: 963 },
  { difficulty: 17, minFrac: 0.03045138888888889, shardsHr: 1031 },
  { difficulty: 18, minFrac: 0.02928240740740741, shardsHr: 1103 },
  { difficulty: 19, minFrac: 0.02814814814814815, shardsHr: 1180 },
  { difficulty: 20, minFrac: 0.02707175925925926, shardsHr: 1263 },
  { difficulty: 21, minFrac: 0.02603009259259259, shardsHr: 1351 },
  { difficulty: 22, minFrac: 0.02502314814814815, shardsHr: 1446 },
  { difficulty: 23, minFrac: 0.0240625, shardsHr: 1547 },
  { difficulty: 24, minFrac: 0.02313657407407407, shardsHr: 1655 },
  { difficulty: 25, minFrac: 0.02224537037037037, shardsHr: 1771 },
  { difficulty: 26, minFrac: 0.02140046296296296, shardsHr: 1895 },
  { difficulty: 27, minFrac: 0.02056712962962963, shardsHr: 2028 },
  { difficulty: 28, minFrac: 0.01978009259259259, shardsHr: 2170 },
  { difficulty: 29, minFrac: 0.01901620370370371, shardsHr: 2322 },
  { difficulty: 30, minFrac: 0.01828703703703704, shardsHr: 2485 },
  { difficulty: 31, minFrac: 0.01758101851851852, shardsHr: 2659 },
  { difficulty: 32, minFrac: 0.01690972222222222, shardsHr: 2845 },
  { difficulty: 33, minFrac: 0.01626157407407407, shardsHr: 3044 },
  { difficulty: 34, minFrac: 0.01563657407407407, shardsHr: 3257 },
  { difficulty: 35, minFrac: 0.01503472222222222, shardsHr: 3485 },
  { difficulty: 36, minFrac: 0.01445601851851852, shardsHr: 3729 },
  { difficulty: 37, minFrac: 0.01390046296296296, shardsHr: 3990 },
  { difficulty: 38, minFrac: 0.01336805555555555, shardsHr: 4269 },
  { difficulty: 39, minFrac: 0.0128587962962963, shardsHr: 4568 },
  { difficulty: 40, minFrac: 0.01236111111111111, shardsHr: 4888 },
  { difficulty: 41, minFrac: 0.01188657407407407, shardsHr: 5230 },
  { difficulty: 42, minFrac: 0.01143518518518519, shardsHr: 5596 },
  { difficulty: 43, minFrac: 0.0109837962962963, shardsHr: 5988 },
  { difficulty: 44, minFrac: 0.01056712962962963, shardsHr: 6407 },
  { difficulty: 45, minFrac: 0.01016203703703704, shardsHr: 6856 },
  { difficulty: 46, minFrac: 0.009768518518518518, shardsHr: 7336 },
  { difficulty: 47, minFrac: 0.009386574074074073, shardsHr: 7850 },
  { difficulty: 48, minFrac: 0.009027777777777777, shardsHr: 8400 },
  { difficulty: 49, minFrac: 0.008680555555555556, shardsHr: 8988 },
  { difficulty: 50, minFrac: 0.008344907407407407, shardsHr: 9617 },
]

/** Scroll cost table — exact IF chain from Dashboard!B5 */
export const SCROLL_GOLD_COST = {
  1: 100,
  2: 250,
  3: 475,
  4: 825,
}

export const SCROLL_OPTIONS = [1, 2, 3, 4]

export const DIFFICULTY_OPTIONS = DIFFICULTY_LOOKUP.map((row) => row.difficulty)

/** Excel PHP conversion rate: (gold / 100) * 60 — kept for spreadsheet parity in calculations */
export const GOLD_TO_PHP_DIVISOR = 100
export const GOLD_TO_PHP_MULTIPLIER = 60

export const DEFAULT_INPUTS = {
  difficulty: 13,
  scrolls: 1,
  goldPerWyrm: 0.082,
}
