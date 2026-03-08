import { motion } from 'framer-motion'
import { MapPin, Clock, Calendar, ExternalLink } from 'lucide-react'

function EventCard({ type, icon, title, date, day, time, venue, address, mapUrl, delay }) {
  return (
    <motion.div
      className="glass-card rounded-2xl overflow-hidden flex-1 max-w-md w-full"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay, duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -6 }}
    >
      {/* Card header */}
      <div
        className="relative px-8 pt-10 pb-6 text-center"
        style={{
          background: 'linear-gradient(135deg, rgba(212,168,67,0.12) 0%, rgba(74,26,37,0.6) 100%)',
          borderBottom: '1px solid rgba(212,168,67,0.2)',
        }}
      >
        {/* Top accent line */}
        <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

        <motion.div
          className="text-4xl mb-3"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          {icon}
        </motion.div>

        <p className="font-sans text-gold-500/70 text-xs tracking-[0.3em] uppercase mb-2">{type}</p>
        <h3 className="font-serif text-ivory text-2xl md:text-3xl font-light tracking-wide">{title}</h3>
      </div>

      {/* Card body */}
      <div className="px-8 py-7 space-y-5">
        {/* Date */}
        <div className="flex items-start gap-4">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ background: 'rgba(212,168,67,0.15)', border: '1px solid rgba(212,168,67,0.3)' }}
          >
            <Calendar className="w-4 h-4 text-gold-400" />
          </div>
          <div>
            <p className="font-serif text-ivory text-lg font-light">{date}</p>
            <p className="font-sans text-gold-400/70 text-xs tracking-wide">{day}</p>
          </div>
        </div>

        {/* Time */}
        <div className="flex items-start gap-4">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ background: 'rgba(212,168,67,0.15)', border: '1px solid rgba(212,168,67,0.3)' }}
          >
            <Clock className="w-4 h-4 text-gold-400" />
          </div>
          <div>
            <p className="font-serif text-ivory text-lg font-light">{time}</p>
            <p className="font-sans text-gold-400/70 text-xs tracking-wide">onwards</p>
          </div>
        </div>

        {/* Venue */}
        <div className="flex items-start gap-4">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ background: 'rgba(212,168,67,0.15)', border: '1px solid rgba(212,168,67,0.3)' }}
          >
            <MapPin className="w-4 h-4 text-gold-400" />
          </div>
          <div>
            <p className="font-serif text-ivory text-base font-light leading-snug">{venue}</p>
            <p className="font-sans text-ivory/40 text-xs mt-1">{address}</p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

        {/* Map button */}
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl text-sm font-sans tracking-widest uppercase transition-all duration-300"
          style={{
            background: 'linear-gradient(135deg, #d4a843 0%, #e8c56a 50%, #d4a843 100%)',
            backgroundSize: '200% auto',
          }}
        >
          <MapPin className="w-4 h-4" />
          Get Directions
          <ExternalLink className="w-3.5 h-3.5 ml-1" />
        </a>
      </div>
    </motion.div>
  )
}

export default function Events() {
  return (
    <section
      id="events"
      className="relative py-20 md:py-32 px-6 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #2d1218 0%, #1a0a0f 50%, #2d1218 100%)' }}
    >
      {/* Decorative bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 0% 50%, rgba(212,168,67,0.05) 0%, transparent 50%),
            radial-gradient(ellipse at 100% 50%, rgba(212,168,67,0.05) 0%, transparent 50%)
          `,
        }}
      />

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.p
            className="font-sans text-gold-500 text-xs tracking-[0.4em] uppercase mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            ✦ The Celebrations ✦
          </motion.p>
          <motion.h2
            className="font-serif text-ivory text-4xl md:text-5xl font-light tracking-wider mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Join Us
          </motion.h2>
          <motion.p
            className="font-serif text-ivory/50 text-lg italic"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Your presence will make our special days complete
          </motion.p>
        </div>

        {/* Event cards */}
        <div className="flex flex-col md:flex-row items-start justify-center gap-8 md:gap-10">
          <EventCard
            type="Event One"
            icon="🥂"
            title="Reception"
            date="5th April 2026"
            day="Sunday"
            time="6:00 PM"
            venue="NVS Kamarajar Mahal"
            address="TNP, Puliyangkudi — 627855"
            mapUrl="https://maps.app.goo.gl/mSm3c9r1XMkvY9w8A?g_st=ic"
            delay={0.2}
          />

          {/* Center ornament */}
          <motion.div
            className="hidden md:flex flex-col items-center self-center gap-4 py-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <div className="w-px h-16 bg-gradient-to-b from-transparent via-gold-500/50 to-transparent" />
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                background: 'rgba(201,168,76,0.1)',
                border: '1px solid rgba(201,168,76,0.4)',
                boxShadow: '0 0 20px rgba(201,168,76,0.2)',
              }}
            >
              <span className="text-gold-400 text-base">✦</span>
            </div>
            <div className="w-px h-16 bg-gradient-to-b from-transparent via-gold-500/50 to-transparent" />
          </motion.div>

          <EventCard
            type="Event Two"
            icon="⛪"
            title="Wedding Ceremony"
            date="6th April 2026"
            day="Monday"
            time="9:00 AM"
            venue="Holy Redeemer's Church (RC)"
            address="TNP, Puliyangkudi — 627855"
            mapUrl="https://maps.app.goo.gl/veKRcnEZUcArb3c67?g_st=ic"
            delay={0.35}
          />
        </div>

        {/* Additional note */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div
            className="inline-block px-8 py-5 rounded-2xl"
            style={{
              background: 'rgba(212,168,67,0.06)',
              border: '1px solid rgba(212,168,67,0.2)',
            }}
          >
            <p className="font-script text-gold-300 text-2xl mb-2">With Joyful Hearts</p>
            <p className="font-sans text-ivory/50 text-sm leading-relaxed max-w-md">
              We humbly request the honour of your presence to share in the joy of our union.<br />
              Your blessings mean the world to us.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
