import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Opening({ onComplete }) {
  const [phase, setPhase] = useState('curtain') // curtain -> reveal -> done

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('reveal'), 2800)
    const t2 = setTimeout(() => {
      setPhase('done')
      onComplete()
    }, 5000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onComplete])

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Left curtain */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 z-10"
            style={{
              background: 'linear-gradient(135deg, #1a0a0f 0%, #4a1a25 50%, #2d1218 100%)',
              transformOrigin: 'left center',
            }}
            animate={phase === 'reveal' ? { scaleX: 0 } : { scaleX: 1 }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: phase === 'reveal' ? 0 : 0 }}
          >
            <div className="absolute right-0 inset-y-0 w-px bg-gradient-to-b from-transparent via-gold-500 to-transparent opacity-60" />
          </motion.div>

          {/* Right curtain */}
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 z-10"
            style={{
              background: 'linear-gradient(225deg, #1a0a0f 0%, #4a1a25 50%, #2d1218 100%)',
              transformOrigin: 'right center',
            }}
            animate={phase === 'reveal' ? { scaleX: 0 } : { scaleX: 1 }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: phase === 'reveal' ? 0 : 0 }}
          >
            <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-transparent via-gold-500 to-transparent opacity-60" />
          </motion.div>

          {/* Center content */}
          <motion.div
            className="relative z-20 flex flex-col items-center text-center px-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            {/* Decorative ring */}
            <motion.div
              className="w-40 h-40 md:w-56 md:h-56 rounded-full border-2 border-gold-500 flex items-center justify-center mb-6"
              style={{ boxShadow: '0 0 40px rgba(212,168,67,0.3), inset 0 0 40px rgba(212,168,67,0.1)' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <motion.div
                className="w-32 h-32 md:w-44 md:h-44 rounded-full border border-gold-400 flex items-center justify-center"
                style={{ boxShadow: 'inset 0 0 30px rgba(212,168,67,0.15)' }}
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <div className="text-center" style={{ transform: 'rotate(0deg)' }}>
                  <p className="font-script text-gold-400 text-4xl md:text-5xl leading-none">S</p>
                  <p className="font-sans text-gold-500 text-xs tracking-widest uppercase my-1">&amp;</p>
                  <p className="font-script text-gold-400 text-4xl md:text-5xl leading-none">A</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.p
              className="font-script text-gold-300 text-2xl md:text-3xl mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              You are cordially invited
            </motion.p>
            <motion.p
              className="font-sans text-ivory/60 text-sm tracking-widest uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              to celebrate our wedding
            </motion.p>

            {/* Loading indicator */}
            <motion.div
              className="mt-8 flex gap-1.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-gold-500"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
