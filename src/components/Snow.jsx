import { useMemo } from 'react'

const SNOWFLAKE_COUNT = 50

export default function Snow() {
  const snowflakes = useMemo(() => {
    return Array.from({ length: SNOWFLAKE_COUNT }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: `${2 + Math.random() * 4}px`,
      animationDuration: `${8 + Math.random() * 12}s`,
      animationDelay: `${Math.random() * 10}s`,
      opacity: 0.3 + Math.random() * 0.7,
      blur: Math.random() > 0.5,
    }))
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {snowflakes.map(flake => (
        <div
          key={flake.id}
          className="absolute"
          style={{
            left: flake.left,
            top: '0',
            width: flake.size,
            height: flake.size,
            background: 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.7) 100%)',
            borderRadius: '50%',
            filter: flake.blur ? 'blur(1px)' : 'none',
            boxShadow: '0 0 4px rgba(255,255,255,0.9)',
            animation: `snowfall ${flake.animationDuration} linear ${flake.animationDelay} infinite`,
            willChange: 'transform, opacity',
          }}
        />
      ))}
    </div>
  )
}
