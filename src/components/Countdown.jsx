import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

function FlipUnit({ value, label }) {
  const display = String(value).padStart(2, '0')

  return (
    <motion.div
      className="flex flex-col items-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div
        className="relative w-16 h-16 md:w-24 md:h-24 rounded-xl flex items-center justify-center"
        style={{
          background: 'linear-gradient(145deg, rgba(74,26,37,0.9), rgba(45,18,24,0.95))',
          border: '1px solid rgba(212,168,67,0.4)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(212,168,67,0.2)',
        }}
      >
        {/* Top shine */}
        <div
          className="absolute top-0 inset-x-2 h-px rounded-full"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(212,168,67,0.5), transparent)' }}
        />
        {/* Middle line */}
        <div
          className="absolute inset-x-0 top-1/2 h-px -translate-y-px"
          style={{ background: 'rgba(0,0,0,0.4)' }}
        />
        <span className="font-serif text-3xl md:text-5xl font-light gold-text">{display}</span>
      </div>
      <p className="font-sans text-gold-500/70 text-xs tracking-widest uppercase mt-3">{label}</p>
    </motion.div>
  )
}

export default function Countdown() {
  const target = new Date('2026-04-06T09:00:00')

  const getTimeLeft = () => {
    const diff = target - new Date()
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    }
  }

  const [time, setTime] = useState(getTimeLeft)

  useEffect(() => {
    const interval = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="countdown"
      className="relative py-20 md:py-28 px-6 text-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #1a0a0f 0%, #2d1218 50%, #1a0a0f 100%)' }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(212,168,67,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.p
          className="font-script text-gold-400 text-3xl md:text-4xl mb-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Counting down to our
        </motion.p>
        <motion.h2
          className="font-serif text-ivory text-3xl md:text-5xl font-light tracking-wider mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Wedding Day
        </motion.h2>

        <div className="flex items-start justify-center gap-4 md:gap-8">
          <FlipUnit value={time.days} label="Days" />
          <div className="text-gold-500 text-3xl md:text-5xl font-light mt-3 md:mt-4 select-none">:</div>
          <FlipUnit value={time.hours} label="Hours" />
          <div className="text-gold-500 text-3xl md:text-5xl font-light mt-3 md:mt-4 select-none">:</div>
          <FlipUnit value={time.minutes} label="Minutes" />
          <div className="text-gold-500 text-3xl md:text-5xl font-light mt-3 md:mt-4 select-none">:</div>
          <FlipUnit value={time.seconds} label="Seconds" />
        </div>

        <motion.p
          className="font-sans text-ivory/40 text-sm tracking-widest uppercase mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          ✦ Monday, 6th April 2026 ✦
        </motion.p>
      </div>
    </section>
  )
}
