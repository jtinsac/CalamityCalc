import { useEffect, useRef, useState } from 'react'

function formatValue(value, decimals, separator) {
  const fixed = Number(value).toFixed(decimals)
  if (!separator) return fixed
  const [intPart, decPart] = fixed.split('.')
  const withSep = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
  return decPart !== undefined ? `${withSep}.${decPart}` : withSep
}

/**
 * Lightweight count-up animator (replaces react-countup to avoid CJS interop issues).
 */
export default function CountUp({
  end = 0,
  decimals = 0,
  duration = 0.7,
  separator = ',',
  prefix = '',
  suffix = '',
  preserveValue = true,
}) {
  const [display, setDisplay] = useState(() =>
    formatValue(end, decimals, separator),
  )
  const fromRef = useRef(preserveValue ? end : 0)
  const frameRef = useRef(null)

  useEffect(() => {
    const from = fromRef.current
    const to = Number(end) || 0
    const startTime = performance.now()
    const ms = Math.max(duration, 0.05) * 1000

    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / ms)
      // easeOutCubic
      const eased = 1 - (1 - t) ** 3
      const current = from + (to - from) * eased
      setDisplay(formatValue(current, decimals, separator))
      if (t < 1) {
        frameRef.current = requestAnimationFrame(tick)
      } else {
        fromRef.current = to
      }
    }

    cancelAnimationFrame(frameRef.current)
    frameRef.current = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(frameRef.current)
  }, [end, decimals, duration, separator])

  return (
    <>
      {prefix}
      {display}
      {suffix}
    </>
  )
}
