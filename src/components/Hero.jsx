import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-24 overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at center top, #4a1a25 0%, #2d1218 40%, #1a0a0f 100%)',
      }}
    >
      {/* Decorative top border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      {/* Mango Leaf Toranam (Tamil cultural garland) */}
      <motion.div
        className="absolute top-0 inset-x-0 flex justify-center pointer-events-none z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <svg viewBox="0 0 600 70" className="w-full max-w-2xl opacity-70" fill="none">
          {/* Hanging string */}
          <path d="M0,5 Q150,35 300,10 Q450,35 600,5" stroke="#d4a843" strokeWidth="1.2" fill="none" opacity="0.6"/>
          {/* Mango leaves */}
          {[30,80,130,180,230,280,330,380,430,480,530,570].map((x, i) => (
            <g key={i} transform={`translate(${x}, ${i % 2 === 0 ? 8 : 14})`}>
              <ellipse cx="0" cy="8" rx="6" ry="11" fill={i % 3 === 0 ? '#2a5c35' : i % 3 === 1 ? '#3a7a45' : '#1e4528'} opacity="0.85"/>
              <line x1="0" y1="2" x2="0" y2="16" stroke="#d4a843" strokeWidth="0.5" opacity="0.6"/>
            </g>
          ))}
          {/* Gold dots on string */}
          {[60,120,180,240,300,360,420,480,540].map((x, i) => (
            <circle key={i} cx={x} cy={i % 2 === 0 ? 20 : 27} r="3" fill="#d4a843" opacity="0.7"/>
          ))}
        </svg>
      </motion.div>

      {/* Background ornamental circles */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 20% 80%, rgba(212,168,67,0.06) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(212,168,67,0.06) 0%, transparent 50%)',
        }}
      />

      {/* Ornamental corner top-left */}
      <svg className="absolute top-8 left-8 opacity-30 w-24 h-24" viewBox="0 0 100 100" fill="none">
        <path d="M5,5 L5,50 M5,5 L50,5" stroke="#d4a843" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M5,5 C5,5 30,5 30,30" stroke="#d4a843" strokeWidth="1" fill="none" strokeLinecap="round"/>
        <circle cx="5" cy="5" r="3" fill="#d4a843"/>
        <circle cx="50" cy="5" r="1.5" fill="#d4a843" opacity="0.5"/>
        <circle cx="5" cy="50" r="1.5" fill="#d4a843" opacity="0.5"/>
      </svg>

      {/* Ornamental corner top-right */}
      <svg className="absolute top-8 right-8 opacity-30 w-24 h-24" viewBox="0 0 100 100" fill="none">
        <path d="M95,5 L95,50 M95,5 L50,5" stroke="#d4a843" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M95,5 C95,5 70,5 70,30" stroke="#d4a843" strokeWidth="1" fill="none" strokeLinecap="round"/>
        <circle cx="95" cy="5" r="3" fill="#d4a843"/>
      </svg>

      {/* Ornamental corner bottom-left */}
      <svg className="absolute bottom-8 left-8 opacity-30 w-24 h-24" viewBox="0 0 100 100" fill="none">
        <path d="M5,95 L5,50 M5,95 L50,95" stroke="#d4a843" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="5" cy="95" r="3" fill="#d4a843"/>
      </svg>

      {/* Ornamental corner bottom-right */}
      <svg className="absolute bottom-8 right-8 opacity-30 w-24 h-24" viewBox="0 0 100 100" fill="none">
        <path d="M95,95 L95,50 M95,95 L50,95" stroke="#d4a843" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="95" cy="95" r="3" fill="#d4a843"/>
      </svg>

      {/* Main content */}
      <motion.div
        className="relative z-10 max-w-3xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Vanakkam greeting */}
        <motion.p
          className="font-tamil text-gold-400 text-3xl md:text-4xl mb-1"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          வணக்கம்
        </motion.p>
        <motion.p
          className="font-sans text-gold-500 text-xs tracking-[0.4em] uppercase mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          ✦ Together Forever ✦
        </motion.p>

        {/* Groom name */}
        <motion.h1
          className="font-serif text-ivory text-5xl md:text-7xl lg:text-8xl font-light tracking-wide leading-none mb-1"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          S. Sam Raj
        </motion.h1>
        <motion.p
          className="font-tamil text-gold-400/70 text-lg md:text-xl mb-2 tracking-wider"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          சாம் ராஜ்
        </motion.p>

        {/* Ampersand */}
        <motion.div
          className="flex items-center justify-center my-4 gap-6"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.8, type: 'spring' }}
        >
          <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-gold-500" />
          <p className="font-script text-gold-400 text-5xl md:text-7xl leading-none">&amp;</p>
          <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-gold-500" />
        </motion.div>

        {/* Bride name */}
        <motion.h1
          className="font-serif text-ivory text-5xl md:text-7xl lg:text-8xl font-light tracking-wide leading-none mb-1"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.0, duration: 1 }}
        >
          P. Abisha Jenet
        </motion.h1>
        <motion.p
          className="font-tamil text-gold-400/70 text-lg md:text-xl mb-8 tracking-wider"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.15, duration: 0.8 }}
        >
          அபிஷா ஜெனட்
        </motion.p>

        {/* Tagline */}
        <motion.p
          className="font-script text-gold-300 text-2xl md:text-3xl mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
        >
          Two Hearts, One Love
        </motion.p>

        {/* Date badge */}
        <motion.div
          className="inline-flex flex-col items-center gap-3"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <div
            className="px-10 py-4 rounded-full border border-gold-500/50"
            style={{
              background: 'rgba(212,168,67,0.1)',
              boxShadow: '0 0 30px rgba(212,168,67,0.15)',
            }}
          >
            <p className="font-sans text-gold-300 text-sm md:text-base tracking-widest uppercase">
              5th & 6th April 2026 ✦ Puliyangkudi
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        onClick={() => document.getElementById('countdown')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <p className="font-sans text-gold-500/60 text-xs tracking-widest uppercase">Scroll</p>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="text-gold-500/60 w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  )
}
