import { motion } from 'framer-motion'

export default function KuralQuote() {
  return (
    <section
      className="relative py-16 md:py-20 px-6 text-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #1a0a0f 0%, #2d1218 50%, #1a0a0f 100%)' }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      {/* Kolam divider top */}
      <div className="absolute top-0 inset-x-0 flex justify-center pointer-events-none opacity-30">
        <KolamDivider />
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Section label */}
        <motion.p
          className="font-tamil text-gold-500 text-sm tracking-[0.3em] mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          ✦ திருக்குறள் ✦
        </motion.p>

        {/* Kolam ornament */}
        <motion.div
          className="flex justify-center mb-6"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <KolamOrnament />
        </motion.div>

        {/* Tamil Kural text — Kural 1122 (Kamathuppal — Love) */}
        <motion.div
          className="flex justify-center mb-3 px-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <p className="font-tamil text-ivory text-lg md:text-3xl leading-relaxed md:leading-loose text-left">
            உடம்பொ டுயிரிடை என்னமற் றன்ன
            <br />
            மடந்தையொ டெம்மிடை நட்பு
          </p>
        </motion.div>

        {/* Transliteration */}
        <motion.p
          className="font-sans text-gold-400/60 text-sm tracking-wide mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          Uḍam-pō ṭuṟiṟaite nennamaṟ ṭaṉṉa maṭaṇṭaiyō ṭemmiṭai nāṭpu
        </motion.p>

        {/* Divider */}
        <motion.div
          className="flex items-center gap-4 mb-4"
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
        >
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold-500/30" />
          <span className="text-gold-500/50 text-sm">✦</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold-500/30" />
        </motion.div>

        {/* English translation */}
        <motion.p
          className="font-serif text-ivory/60 text-base md:text-lg italic leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          The love between me and this damsel is like the union of body and soul.<br />
        </motion.p>

        {/* Attribution */}
        <motion.p
          className="font-sans text-gold-500/40 text-xs tracking-widest uppercase mt-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          — Thiruvalluvar, Thirukkural 1122 · அதிகாரம் 113
        </motion.p>
      </div>
    </section>
  )
}

function KolamOrnament() {
  return (
    <svg width="160" height="60" viewBox="0 0 160 60" fill="none">
      {/* Center dot */}
      <circle cx="80" cy="30" r="4" fill="#d4a843" opacity="0.9"/>
      {/* Inner ring dots */}
      {[0,45,90,135,180,225,270,315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180
        return (
          <circle
            key={i}
            cx={80 + 16 * Math.cos(rad)}
            cy={30 + 16 * Math.sin(rad)}
            r="2.5"
            fill="#d4a843"
            opacity="0.7"
          />
        )
      })}
      {/* Outer ring dots */}
      {[22.5,67.5,112.5,157.5,202.5,247.5,292.5,337.5].map((angle, i) => {
        const rad = (angle * Math.PI) / 180
        return (
          <circle
            key={i}
            cx={80 + 28 * Math.cos(rad)}
            cy={30 + 28 * Math.sin(rad)}
            r="1.8"
            fill="#d4a843"
            opacity="0.45"
          />
        )
      })}
      {/* Connecting lines */}
      {[0,90,180,270].map((angle, i) => {
        const rad = (angle * Math.PI) / 180
        return (
          <line
            key={i}
            x1={80 + 6 * Math.cos(rad)}
            y1={30 + 6 * Math.sin(rad)}
            x2={80 + 22 * Math.cos(rad)}
            y2={30 + 22 * Math.sin(rad)}
            stroke="#d4a843"
            strokeWidth="0.8"
            opacity="0.4"
          />
        )
      })}
      {/* Side ornaments */}
      <circle cx="20" cy="30" r="3" fill="#d4a843" opacity="0.5"/>
      <circle cx="8" cy="30" r="1.5" fill="#d4a843" opacity="0.3"/>
      <line x1="24" y1="30" x2="52" y2="30" stroke="#d4a843" strokeWidth="0.8" opacity="0.3"/>
      <circle cx="140" cy="30" r="3" fill="#d4a843" opacity="0.5"/>
      <circle cx="152" cy="30" r="1.5" fill="#d4a843" opacity="0.3"/>
      <line x1="108" y1="30" x2="136" y2="30" stroke="#d4a843" strokeWidth="0.8" opacity="0.3"/>
    </svg>
  )
}

function KolamDivider() {
  return (
    <svg width="400" height="20" viewBox="0 0 400 20" fill="none">
      {[20,50,80,110,140,170,200,230,260,290,320,350,380].map((x, i) => (
        <circle key={i} cx={x} cy="10" r={i % 3 === 0 ? 2.5 : 1.5} fill="#d4a843" opacity={i % 3 === 0 ? 0.6 : 0.3}/>
      ))}
      <line x1="0" y1="10" x2="400" y2="10" stroke="#d4a843" strokeWidth="0.5" opacity="0.2"/>
    </svg>
  )
}
