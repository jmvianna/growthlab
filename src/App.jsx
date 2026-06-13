import { useState } from 'react'
import { useFadeUp } from './hooks/useFadeUp'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Simulator from './components/Simulator'
import Features from './components/Features'
import Channels from './components/Channels'
import WhatWeAnalyze from './components/WhatWeAnalyze'
import Footer from './components/Footer'
import HistoricoModal from './components/HistoricoModal'

export default function App() {
  useFadeUp()
  const [planoDeMidia, setPlanoDeMidia] = useState(null)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [reloadEntry, setReloadEntry] = useState(null)

  const handleReload = (entry) => {
    setHistoryOpen(false)
    // Wrap with unique _loadedAt so effect re-fires if same entry is reloaded twice
    setReloadEntry({ ...entry, _loadedAt: Date.now() })
  }

  return (
    <>
      <Navbar onOpenHistory={() => setHistoryOpen(true)} />
      <main>
        <Hero planoDeMidia={planoDeMidia} />
        <HowItWorks />
        <Simulator
          onPlanoDeMidia={setPlanoDeMidia}
          reloadEntry={reloadEntry}
        />
        <Features />
        <Channels />
        <WhatWeAnalyze />
      </main>
      <Footer />
      {historyOpen && (
        <HistoricoModal
          onClose={() => setHistoryOpen(false)}
          onReload={handleReload}
        />
      )}
    </>
  )
}
