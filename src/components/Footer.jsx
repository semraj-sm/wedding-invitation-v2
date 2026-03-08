import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer
      className="relative py-16 md:py-20 px-6 text-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #2d1218 0%, #1a0a0f 100%)' }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center bottom, rgba(212,168,67,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Monogram */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold-500/60" />
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(212,168,67,0.1)',
              border: '1px solid rgba(212,168,67,0.4)',
              boxShadow: '0 0 30px rgba(212,168,67,0.2)',
            }}
          >
            <span className="font-script text-gold-300 text-2xl">S&amp;A</span>
          </div>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold-500/60" />
        </motion.div>

        {/* Main message */}
        <motion.p
          className="font-script text-gold-300 text-3xl md:text-4xl mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          With Love & Blessings
        </motion.p>

        <motion.div
          className="flex items-center justify-center gap-3 mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <span className="font-serif text-ivory/60 text-lg tracking-wider">S. Sam Raj</span>
          <motion.span
            className="text-xl"
            animate={{ scale: [1, 1.3, 1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
          >
            ❤️
          </motion.span>
          <span className="font-serif text-ivory/60 text-lg tracking-wider">P. Abisha Jenet</span>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="flex items-center gap-4 mb-8"
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold-500/30" />
          <span className="text-gold-500/40 text-sm">✦ ✦ ✦</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold-500/30" />
        </motion.div>

        {/* Date reminder */}
        <motion.div
          className="space-y-2 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <p className="font-sans text-ivory/40 text-xs tracking-widest uppercase">
            Reception &nbsp;·&nbsp; 5th April 2026 &nbsp;·&nbsp; Sunday &nbsp;·&nbsp; 6:00 PM
          </p>
          <p className="font-sans text-ivory/40 text-xs tracking-widest uppercase">
            Wedding &nbsp;·&nbsp; 6th April 2026 &nbsp;·&nbsp; Monday &nbsp;·&nbsp; 9:00 AM
          </p>
          <p className="font-sans text-ivory/30 text-xs tracking-widest uppercase">
            Puliyangkudi — 627855
          </p>
        </motion.div>

        {/* Bottom note */}
        <motion.p
          className="font-sans text-ivory/20 text-xs tracking-widest"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          Made with ❤️ for our special day
        </motion.p>
      </div>
    </footer>
  )
}
