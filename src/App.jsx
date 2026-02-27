import { useState, useEffect } from 'react'
import { Crown } from 'lucide-react'
import BottomNav from './components/BottomNav'
import ProGate from './components/ProGate'
import HomeView from './components/views/HomeView'
import DealsView from './components/views/DealsView'
import CardsView from './components/views/CardsView'
import LearnView from './components/views/LearnView'
import ProView from './components/views/ProView'
import PlannerView from './components/views/PlannerView'
import TrackerView from './components/views/TrackerView'

const DEMO_USER = {
  name: 'Keola',
  stats: {
    estimatedSavings: 7200,
    pointsEarned: 245000,
    dealsTracked: 12,
    tripsBooked: 3,
  },
  cards: [
    { name: 'Chase Sapphire Preferred', approvalDate: '2025-11', bonusEarned: true },
    { name: 'Chase Freedom Unlimited', approvalDate: '2025-08', bonusEarned: true },
  ],
}

export default function App() {
  const [currentView, setCurrentView] = useState('home')
  const [isPro, setIsPro] = useState(false)
  const [user] = useState(DEMO_USER)
  const [savedDeals, setSavedDeals] = useState([])
  const [showProModal, setShowProModal] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('hrt_savedDeals')
      if (saved) setSavedDeals(JSON.parse(saved))
    } catch (_) {}
  }, [])

  const toggleSaveDeal = (dealId) => {
    const next = savedDeals.includes(dealId)
      ? savedDeals.filter((id) => id !== dealId)
      : [...savedDeals, dealId]
    setSavedDeals(next)
    try { localStorage.setItem('hrt_savedDeals', JSON.stringify(next)) } catch (_) {}
  }

  const handleProGate = () => setShowProModal(true)

  const upgradeDemo = () => {
    setIsPro(true)
    setShowProModal(false)
  }

  const downgradeDemo = () => setIsPro(false)

  const sharedProps = {
    user,
    isPro,
    onProGate: handleProGate,
    savedDeals,
    onToggleSave: toggleSaveDeal,
    onNavigate: setCurrentView,
  }

  const renderView = () => {
    switch (currentView) {
      case 'home':    return <HomeView {...sharedProps} />
      case 'deals':   return <DealsView {...sharedProps} />
      case 'cards':   return <CardsView {...sharedProps} />
      case 'learn':   return <LearnView {...sharedProps} />
      case 'pro':     return <ProView {...sharedProps} onUpgrade={upgradeDemo} />
      case 'planner': return isPro
        ? <PlannerView {...sharedProps} />
        : <ProGate feature="Vacation Planner" onUpgrade={() => setCurrentView('pro')} />
      case 'tracker': return isPro
        ? <TrackerView {...sharedProps} />
        : <ProGate feature="Points Tracker" onUpgrade={() => setCurrentView('pro')} />
      default:        return <HomeView {...sharedProps} />
    }
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="min-h-screen max-w-[430px] mx-auto relative bg-slate-950">

        {/* Top header bar */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/50 px-4 h-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-orange-500 font-black text-base tracking-tight">HRT</span>
            <span className="text-slate-600 text-xs hidden">•</span>
            <span className="text-slate-500 text-xs hidden">Hawaii Reward Travel</span>
          </div>
          <div className="flex items-center gap-2">
            {isPro && (
              <span className="flex items-center gap-1 bg-orange-500/20 border border-orange-500/40 text-orange-400 text-xs px-2 py-0.5 rounded-full">
                <Crown size={10} /> Pro
              </span>
            )}
            <button
              onClick={() => (isPro ? downgradeDemo() : setShowProModal(true))}
              className={`text-xs px-3 py-1.5 rounded-full font-medium border transition-all ${
                isPro
                  ? 'border-slate-700 text-slate-400 hover:border-red-500/50 hover:text-red-400'
                  : 'border-orange-500/50 text-orange-400 hover:bg-orange-500/10'
              }`}
            >
              {isPro ? 'Switch to Free' : 'Try Pro'} (demo)
            </button>
          </div>
        </div>

        {/* Main content */}
        <div className="pt-12 pb-20">
          {renderView()}
        </div>

        {/* Bottom nav */}
        <BottomNav currentView={currentView} onNavigate={setCurrentView} isPro={isPro} />

        {/* Pro upgrade modal (sheet) */}
        {showProModal && (
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-end justify-center"
            onClick={() => setShowProModal(false)}
          >
            <div
              className="bg-slate-900 rounded-t-3xl w-full max-w-[430px] border-t border-slate-700 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Handle */}
              <div className="flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 bg-slate-700 rounded-full" />
              </div>

              <div className="px-6 pb-10 pt-4">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-500/20 rounded-2xl mb-3">
                    <Crown size={28} className="text-orange-500" />
                  </div>
                  <h2 className="text-white text-xl font-bold">Unlock Pro</h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Get the full Hawaii Reward Travel experience
                  </p>
                </div>

                <div className="space-y-2.5 mb-6">
                  {[
                    'All premium flight deals (First & Business)',
                    'Full personalized card recommendations',
                    'Points Tracker – 35+ loyalty programs',
                    '9-Step Vacation Planner',
                    'Scottie Live monthly Q&A sessions',
                    'Priority support – text Scottie directly',
                  ].map((f) => (
                    <div key={f} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-slate-200 text-sm">{f}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={upgradeDemo}
                  className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 rounded-2xl text-base transition-colors"
                >
                  Start 7-Day Free Trial →
                </button>
                <p className="text-center text-slate-500 text-xs mt-2">
                  $19.99/month after trial · Cancel anytime
                </p>
                <button
                  onClick={() => setShowProModal(false)}
                  className="w-full text-slate-500 text-sm mt-3 py-2"
                >
                  Not right now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
