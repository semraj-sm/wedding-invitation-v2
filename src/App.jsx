import { useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Opening from './components/Opening'
import Petals from './components/Petals'
import Snow from './components/Snow'
import Hero from './components/Hero'
import Countdown from './components/Countdown'
import Couple from './components/Couple'
import KuralQuote from './components/KuralQuote'
import Events from './components/Events'
import Footer from './components/Footer'

export default function App() {
  const [showMain, setShowMain] = useState(false)

  const handleOpeningComplete = useCallback(() => {
    setShowMain(true)
  }, [])

  return (
    <div className="min-h-screen" style={{ background: '#2d1218' }}>
      <Opening onComplete={handleOpeningComplete} />

      <AnimatePresence>
        {showMain && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Petals />
            <Snow />
            <main className="relative z-10">
              <Hero />
              <Countdown />
              <Couple />
              <KuralQuote />
              <Events />
              <Footer />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
