import { useMemo } from 'react'
import { motion } from 'framer-motion'

function randomBetween(min, max) {
  return min + Math.random() * (max - min)
}

export function FloatingParticles({ count = 28 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: `${randomBetween(0, 100)}%`,
        size: randomBetween(2, 5),
        duration: randomBetween(12, 28),
        delay: randomBetween(0, 10),
        opacity: randomBetween(0.15, 0.45),
        color: i % 3 === 0 ? '#7A3BFF' : i % 3 === 1 ? '#00C2FF' : '#F4C542',
      })),
    [count],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute bottom-[-10%] rounded-full"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
          animate={{
            y: [0, -1100],
            x: [0, randomBetween(-40, 40), 0],
            opacity: [0, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}
