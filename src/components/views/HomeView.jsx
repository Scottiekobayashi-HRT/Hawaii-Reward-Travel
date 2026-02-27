import { useState, useEffect } from 'react'
import { Crown, Star, TrendingUp, Plane, ChevronRight, Users, Clock, Lock } from 'lucide-react'
import { sampleDeals, recommendedCard } from '../../data/sampleData'

// --- Helpers ---

function getNextSessionUTC() {
  // Sessions: 1st Monday of each month at 7pm HST (UTC-10)
  // HST = UTC - 10 hours, so 7pm HST = 05:00 UTC next day
  const now = new Date()

  // Work in HST by subtracting 10h from UTC ms
  const hstMs = now.getTime() - 10 * 60 * 60 * 1000
  const hstNow = new Date(hstMs)

  function firstMondayAt7pmHST(year, month) {
    // year/month are in HST context (stored as UTC for math)
    const firstDay = new Date(Date.UTC(year, month, 1))
    const dow = firstDay.getUTCDay() // 0=Sun, 1=Mon
    const daysToMon = dow === 1 ? 0 : (8 - dow) % 7
    const monDay = 1 + daysToMon
    // 7pm HST in "HST-as-UTC" = 19:00
    const sessionHST = new Date(Date.UTC(year, month, monDay, 19, 0, 0))
    // Convert back to real UTC: add 10h
    return new Date(sessionHST.getTime() + 10 * 60 * 60 * 1000)
  }

  let yr = hstNow.getUTCFullYear()
  let mo = hstNow.getUTCMonth()
  let session = firstMondayAt7pmHST(yr, mo)

  if (session <= now) {
    mo++
    if (mo > 11) { mo = 0; yr++ }
    session = firstMondayAt7pmHST(yr, mo)
  }

  return session
}

function formatCountdown(targetDate) {
  const diff = targetDate - new Date()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, isLive: true }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    isLive: false,
  }
}

function formatValue(val) {
  if (val >= 1000) return `$${(val / 1000).toFixed(0)}k`
  return `$${val}`
}

// --- Sub-components ---

function ScottieWall() {
  const [count, setCount] = useState(347)

  useEffect(() => {
    let timeout
    function scheduleNext() {
      timeout = setTimeout(() => {
        setCount((prev) => prev + 1)
        scheduleNext()
      }, 50000 + Math.random() * 40000)
    }
    scheduleNext()
    return () => clearTimeout(timeout)
  }, [])

  return (
    <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800">
      <div className="flex items-center gap-2 mb-3">
        <Users size={16} className="text-cyan-500" />
        <span className="text-cyan-400 font-semibold text-sm">ScottieWall</span>
        <div className="flex items-center gap-1 ml-auto">
          <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
          <span className="text-green-400 text-[10px] font-medium">Live</span>
        </div>
      </div>

      <div className="text-center py-2">
        <div className="text-4xl font-black text-white tracking-tight mb-1">
          {count.toLocaleString()}
        </div>
        <p className="text-slate-300 text-sm">Hawaii locals earning free travel</p>
        <div className="flex items-center justify-center gap-4 mt-3 pt-3 border-t border-slate-800">
          <div className="flex items-center gap-1.5">
            <TrendingUp size={11} className="text-green-400" />
            <span className="text-green-400 text-xs font-medium">+3 today</span>
          </div>
          <div className="w-px h-3 bg-slate-700" />
          <div className="flex items-center gap-1.5">
            <TrendingUp size={11} className="text-green-400" />
            <span className="text-green-400 text-xs font-medium">+47 this month</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function ScottieLive({ isPro, onProGate }) {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, isLive: false })

  useEffect(() => {
    const target = getNextSessionUTC()
    function tick() { setCountdown(formatCountdown(target)) }
    tick()
    const id = setInterval(tick, 60000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className={`rounded-2xl border relative overflow-hidden ${
      isPro
        ? 'bg-gradient-to-br from-orange-900/30 to-slate-900 border-orange-700/40'
        : 'bg-slate-900 border-slate-800'
    }`}>
      {/* Pro blur gate */}
      {!isPro && (
        <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[3px] z-10 rounded-2xl flex flex-col items-center justify-center gap-3">
          <button
            onClick={onProGate}
            className="flex items-center gap-2 bg-orange-500/20 border border-orange-500/40 text-orange-300 text-sm font-medium px-4 py-2 rounded-full"
          >
            <Lock size={13} /> Pro Members Only
          </button>
          <span className="text-slate-400 text-xs">Upgrade to join monthly live Q&As</span>
        </div>
      )}

      <div className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="text-white font-semibold text-sm">Scottie Live</span>
          <span className="text-slate-400 text-xs ml-auto">1st Mon · 7pm HST</span>
        </div>

        {countdown.isLive ? (
          <div className="text-center py-2">
            <p className="text-orange-400 font-bold text-lg">🔴 Happening Now!</p>
            <p className="text-slate-400 text-xs mt-1">Join the live Q&A session</p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 mb-3">
              <Clock size={13} className="text-slate-500" />
              <span className="text-slate-400 text-xs">Next session starts in:</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[['Days', countdown.days], ['Hours', countdown.hours], ['Mins', countdown.minutes]].map(([label, val]) => (
                <div key={label} className="bg-slate-800/80 rounded-xl p-3 text-center">
                  <div className="text-2xl font-black text-white leading-none">
                    {String(val).padStart(2, '0')}
                  </div>
                  <div className="text-slate-500 text-[10px] uppercase tracking-widest mt-1">{label}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function DealCardMini({ deal, saved, onToggleSave }) {
  const alertStyles = {
    'Hot Deal': 'text-red-400 border-red-500/30 bg-red-500/10',
    'New Deal': 'text-green-400 border-green-500/30 bg-green-500/10',
    'Premium':  'text-purple-400 border-purple-500/30 bg-purple-500/10',
  }

  return (
    <div className="bg-slate-900 rounded-xl p-3.5 border border-slate-800 flex items-center gap-3">
      <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center flex-shrink-0">
        <Plane size={18} className="text-orange-500" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5">
          <span className="text-white font-bold text-sm">{deal.route}</span>
          <span className={`text-[10px] px-1.5 py-0.5 rounded-full border ${alertStyles[deal.alert]}`}>
            {deal.alert}
          </span>
        </div>
        <span className="text-slate-400 text-xs">{deal.airline} · {deal.class}</span>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-orange-400 text-xs font-semibold">{deal.points.toLocaleString()} pts</span>
          <span className="text-slate-600 text-[10px]">≈ {formatValue(deal.cashValue)} cash</span>
        </div>
      </div>
      <button
        onClick={() => onToggleSave(deal.id)}
        className={`flex-shrink-0 transition-colors ${saved ? 'text-orange-500' : 'text-slate-700 hover:text-slate-500'}`}
      >
        <Star size={18} className={saved ? 'fill-orange-500' : ''} />
      </button>
    </div>
  )
}

// --- Main HomeView ---

export default function HomeView({ user, isPro, onProGate, savedDeals, onToggleSave, onNavigate }) {
  const previewDeals = sampleDeals.filter((d) => !d.isPro).slice(0, 2)

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">

      {/* Welcome banner */}
      <div className="bg-gradient-to-br from-orange-600 to-orange-500 rounded-2xl p-5 relative overflow-hidden">
        <div className="absolute -top-6 -right-6 w-32 h-32 bg-white/10 rounded-full" />
        <div className="absolute bottom-0 right-10 w-16 h-16 bg-white/5 rounded-full translate-y-4" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-orange-100 text-sm">Aloha,</span>
            {isPro && (
              <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                <Crown size={9} /> Pro Member
              </span>
            )}
          </div>
          <h1 className="text-white text-2xl font-black">{user.name} 🤙</h1>
          <p className="text-orange-100/80 text-sm mt-1">
            {isPro ? "You've got full Pro access. Let's get those flights." : "Let's earn some free flights, yeah?"}
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-slate-900 rounded-xl p-3 border border-slate-800 text-center">
          <div className="text-orange-500 font-black text-lg leading-none">
            {formatValue(user.stats.estimatedSavings)}
          </div>
          <div className="text-slate-500 text-[10px] mt-1 leading-tight">Est. Savings</div>
        </div>
        <div className="bg-slate-900 rounded-xl p-3 border border-slate-800 text-center">
          <div className="text-cyan-500 font-black text-lg leading-none">
            {(user.stats.pointsEarned / 1000).toFixed(0)}k
          </div>
          <div className="text-slate-500 text-[10px] mt-1 leading-tight">Points</div>
        </div>
        <div className="bg-slate-900 rounded-xl p-3 border border-slate-800 text-center">
          <div className="text-green-500 font-black text-lg leading-none">
            {user.stats.dealsTracked}
          </div>
          <div className="text-slate-500 text-[10px] mt-1 leading-tight">Deals Saved</div>
        </div>
      </div>

      {/* ScottieWall */}
      <ScottieWall />

      {/* Scottie Live */}
      <ScottieLive isPro={isPro} onProGate={onProGate} />

      {/* Latest Deals Preview */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-bold text-base">Latest Deals</h2>
          <button
            onClick={() => onNavigate('deals')}
            className="flex items-center gap-1 text-cyan-500 text-sm"
          >
            See all <ChevronRight size={14} />
          </button>
        </div>
        <div className="space-y-2.5">
          {previewDeals.map((deal) => (
            <DealCardMini
              key={deal.id}
              deal={deal}
              saved={savedDeals.includes(deal.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      </div>

      {/* Your Next Card teaser */}
      <div className="bg-gradient-to-br from-cyan-900/30 to-slate-900 rounded-2xl p-4 border border-cyan-700/30">
        <div className="flex items-center gap-2 mb-3">
          <Star size={14} className="text-cyan-400 fill-cyan-400" />
          <span className="text-cyan-400 font-semibold text-sm">Your Next Card</span>
        </div>

        <h3 className="text-white font-bold text-base mb-1">{recommendedCard.name}</h3>
        <p className="text-slate-400 text-xs mb-3 leading-relaxed">{recommendedCard.welcomeBonus}</p>

        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="bg-slate-800/60 rounded-xl p-2.5 text-center">
            <div className="text-green-400 font-bold text-sm">${recommendedCard.bonusValue.toLocaleString()}</div>
            <div className="text-slate-500 text-[10px] mt-0.5">Bonus Value</div>
          </div>
          <div className="bg-slate-800/60 rounded-xl p-2.5 text-center">
            <div className="text-white font-bold text-sm">${recommendedCard.annualFee}/yr</div>
            <div className="text-slate-500 text-[10px] mt-0.5">Annual Fee</div>
          </div>
          <div className="bg-slate-800/60 rounded-xl p-2.5 text-center">
            <div className="flex justify-center mb-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={9} className={i < recommendedCard.rating ? 'text-orange-400 fill-orange-400' : 'text-slate-700'} />
              ))}
            </div>
            <div className="text-slate-500 text-[10px]">Rating</div>
          </div>
        </div>

        <button
          onClick={() => onNavigate('cards')}
          className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded-xl text-sm transition-colors"
        >
          See Full Recommendation →
        </button>
      </div>

    </div>
  )
}
