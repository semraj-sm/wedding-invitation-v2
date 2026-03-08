import { useMemo } from 'react'

const PETAL_COUNT = 18

export default function Petals() {
  const petals = useMemo(() => {
    return Array.from({ length: PETAL_COUNT }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      width: `${8 + Math.random() * 8}px`,
      height: `${12 + Math.random() * 10}px`,
      animationDuration: `${7 + Math.random() * 8}s`,
      animationDelay: `${Math.random() * 10}s`,
      type: i % 3 === 0 ? 'ivory' : i % 3 === 1 ? 'gold' : 'burgundy',
      rotate: Math.random() > 0.5 ? 'petalFall' : 'petalFallLeft',
      borderRadius: i % 2 === 0 ? '50% 0 50% 0' : '0 50% 0 50%',
    }))
  }, [])

  const bgMap = {
    gold: 'linear-gradient(135deg, #e8c56a, #d4a843)',
    ivory: 'linear-gradient(135deg, #f8f3e8, #e0d4b8)',
    burgundy: 'linear-gradient(135deg, #8b2438, #6b1a2e)',
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {petals.map(p => (
        <div
          key={p.id}
          className="petal absolute"
          style={{
            left: p.left,
            top: '-20px',
            width: p.width,
            height: p.height,
            background: bgMap[p.type],
            borderRadius: p.borderRadius,
            animationName: p.rotate,
            animationDuration: p.animationDuration,
            animationDelay: p.animationDelay,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            opacity: 0,
          }}
        />
      ))}
    </div>
  )
}
