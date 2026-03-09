import { motion } from 'framer-motion'

function PersonCard({ name, role, org, side, delay }) {
  const isGroom = name.includes('Sam')
  const initials = isGroom ? ['S', 'R'] : ['A', 'J']
  
  return (
    <motion.div
      className="glass-card rounded-2xl p-8 md:p-10 flex flex-col items-center text-center flex-1 max-w-sm"
      initial={{ opacity: 0, x: side === 'left' ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(212,168,67,0.15)' }}
    >
      {/* Monogram Avatar */}
      <motion.div
        className="w-28 h-28 md:w-36 md:h-36 rounded-full mb-6 flex items-center justify-center relative"
        style={{
          background: 'linear-gradient(135deg, #4a1a25, #8b2438)',
          border: '2px solid rgba(212,168,67,0.5)',
          boxShadow: '0 0 30px rgba(212,168,67,0.2)',
        }}
        animate={{ boxShadow: ['0 0 20px rgba(212,168,67,0.15)', '0 0 40px rgba(212,168,67,0.35)', '0 0 20px rgba(212,168,67,0.15)'] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        {/* Dual initials monogram */}
        <div className="flex items-center justify-center gap-0.5">
          <span 
            className="font-script text-4xl md:text-5xl uppercase"
            style={{ 
              color: '#d4a843',
              textShadow: '0 2px 8px rgba(0,0,0,0.3)',
              textTransform: 'uppercase'
            }}
          >
            {initials[0]}
          </span>
          <span 
            className="font-script text-4xl md:text-5xl uppercase"
            style={{ 
              color: '#f8f3e8',
              textShadow: '0 2px 8px rgba(0,0,0,0.3)',
              textTransform: 'uppercase'
            }}
          >
            {initials[1]}
          </span>
        </div>
        {/* Ring orbit */}
        <div
          className="absolute inset-0 rounded-full border border-gold-500/20"
          style={{ animation: 'float 6s ease-in-out infinite' }}
        />
      </motion.div>

      {/* Name */}
      <h3 className="font-serif text-ivory text-2xl md:text-3xl font-light tracking-wide mb-1">
        {name}
      </h3>

      {/* Divider */}
      <div className="flex items-center gap-2 my-3 w-full">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold-500/40" />
        <span className="text-gold-500 text-sm">✦</span>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold-500/40" />
      </div>

      {/* Role */}
      <p className="font-sans text-gold-300 text-sm tracking-wide mb-1">{role}</p>
      <p className="font-sans text-ivory/50 text-xs tracking-widest uppercase">{org}</p>
    </motion.div>
  )
}

export default function Couple() {
  return (
    <section
      id="couple"
      className="relative py-20 md:py-32 px-6 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #2d1218 0%, #4a1a25 50%, #2d1218 100%)' }}
    >
      {/* Decorative background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 10% 50%, rgba(212,168,67,0.04) 0%, transparent 40%),
            radial-gradient(circle at 90% 50%, rgba(212,168,67,0.04) 0%, transparent 40%)
          `,
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.p
            className="font-sans text-gold-500 text-xs tracking-[0.4em] uppercase mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            ✦ The Couple ✦
          </motion.p>
          <motion.h2
            className="font-script text-gold-300 text-5xl md:text-6xl mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Sam &amp; Abisha
          </motion.h2>
          <motion.p
            className="font-serif text-ivory/60 text-lg italic"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            "Where two souls meet, a beautiful story begins"
          </motion.p>
        </div>

        {/* Cards */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          <PersonCard
            name="S. Sam Raj"
            role="Software Design Engineer"
            org="CIQ"
            side="left"
            delay={0.2}
          />

          {/* Center heart */}
          <motion.div
            className="flex flex-col items-center gap-3 py-4"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
          >
            <div className="h-px w-px" />
            <motion.div
              animate={{ scale: [1, 1.2, 1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 0.5 }}
            >
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path
                  d="M24 42s-18-10.5-18-23a10 10 0 0 1 18-6 10 10 0 0 1 18 6c0 12.5-18 23-18 23z"
                  fill="url(#heartGrad)"
                />
                <defs>
                  <linearGradient id="heartGrad" x1="6" y1="6" x2="42" y2="42">
                    <stop stopColor="#e8c56a" />
                    <stop offset="1" stopColor="#c9a84c" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>
            <p className="font-script text-gold-400 text-xl">forever</p>
          </motion.div>

          <PersonCard
            name="P. Abisha Jenet"
            role="Staff Nurse"
            org="SRMC"
            side="right"
            delay={0.3}
          />
        </div>
      </div>
    </section>
  )
}
