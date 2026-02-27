import { useState } from 'react'
import { Plane, Star, Lock } from 'lucide-react'
import { sampleDeals } from '../../data/sampleData'

const CATEGORIES = ['All Deals', 'Asia', 'Mainland', 'Premium Cabin']

const ASIA_DESTS  = new Set(['NRT', 'HND', 'KIX', 'ICN', 'GMP', 'SYD', 'MEL', 'SIN', 'HKG', 'PEK'])
const MAIN_DESTS  = new Set(['LAX', 'SFO', 'SEA', 'ORD', 'JFK', 'EWR', 'LAS', 'PHX', 'DEN', 'ATL', 'DFW'])

function filterDeals(deals, category) {
  if (category === 'All Deals')     return deals
  if (category === 'Asia')          return deals.filter((d) => ASIA_DESTS.has(d.destination))
  if (category === 'Mainland')      return deals.filter((d) => MAIN_DESTS.has(d.destination))
  if (category === 'Premium Cabin') return deals.filter((d) => d.class === 'First' || d.class === 'Business')
  return deals
}

function formatValue(val) {
  if (val >= 1000) return `$${(val / 1000).toFixed(0)}k`
  return `$${val}`
}

function centsPerPoint(pts, cashVal) {
  return ((cashVal / pts) * 100).toFixed(1)
}

const ALERT_STYLES = {
  'Hot Deal': { badge: 'text-red-400 border-red-500/30 bg-red-500/10', icon: '🔥' },
  'New Deal': { badge: 'text-green-400 border-green-500/30 bg-green-500/10', icon: '✨' },
  'Premium':  { badge: 'text-purple-400 border-purple-500/30 bg-purple-500/10', icon: '💎' },
}

const CLASS_COLORS = {
  'First':    'text-purple-400',
  'Business': 'text-cyan-400',
  'Economy':  'text-green-400',
}

const AVAIL_COLORS = {
  'Very Limited': 'text-red-400',
  'Limited':      'text-yellow-400',
  'Good':         'text-green-400',
}

function DealCard({ deal, isPro, saved, onToggleSave, onProGate }) {
  const locked = deal.isPro && !isPro
  const alert = ALERT_STYLES[deal.alert] || ALERT_STYLES['New Deal']

  return (
    <div className={`bg-slate-900 rounded-2xl border overflow-hidden ${locked ? 'border-slate-800' : 'border-slate-800'}`}>
      <div className="p-4">
        {/* Header row */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0 mr-3">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-white font-black text-lg">{deal.route}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${alert.badge}`}>
                {alert.icon} {deal.alert}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-300">{deal.airline}</span>
              <span className="text-slate-700">·</span>
              <span className={`font-semibold ${CLASS_COLORS[deal.class]}`}>{deal.class}</span>
            </div>
          </div>
          <button
            onClick={() => !locked && onToggleSave(deal.id)}
            className={`flex-shrink-0 mt-0.5 transition-colors ${
              locked ? 'text-slate-700 cursor-default' : saved ? 'text-orange-500' : 'text-slate-600 hover:text-slate-400'
            }`}
          >
            <Star size={20} className={saved && !locked ? 'fill-orange-500' : ''} />
          </button>
        </div>

        {/* Locked state */}
        {locked ? (
          <div className="bg-slate-800/50 border border-dashed border-slate-700 rounded-xl p-5 text-center">
            <Lock size={22} className="text-slate-500 mx-auto mb-2" />
            <p className="text-slate-300 text-sm font-semibold mb-0.5">Pro Deal</p>
            <p className="text-slate-500 text-xs mb-3">Upgrade to unlock premium deals</p>
            <button
              onClick={onProGate}
              className="bg-orange-600 hover:bg-orange-500 text-white text-sm font-bold px-5 py-2 rounded-xl transition-colors"
            >
              Unlock with Pro
            </button>
          </div>
        ) : (
          <>
            {/* Deal stats */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="bg-slate-800 rounded-xl p-3 text-center">
                <div className="text-orange-400 font-black text-base leading-none">
                  {deal.points.toLocaleString()}
                </div>
                <div className="text-slate-500 text-[10px] mt-1 leading-tight">Points</div>
              </div>
              <div className="bg-slate-800 rounded-xl p-3 text-center">
                <div className="text-green-400 font-black text-base leading-none">
                  {formatValue(deal.cashValue)}
                </div>
                <div className="text-slate-500 text-[10px] mt-1 leading-tight">Cash Value</div>
              </div>
              <div className="bg-slate-800 rounded-xl p-3 text-center">
                <div className={`font-black text-base leading-none ${AVAIL_COLORS[deal.availability] || 'text-slate-300'}`}>
                  {deal.availability === 'Very Limited' ? 'Hot!' : deal.availability}
                </div>
                <div className="text-slate-500 text-[10px] mt-1 leading-tight">Seats</div>
              </div>
            </div>

            {/* Footer row */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <div>
                <span className="text-slate-400 text-xs">{deal.dates}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-600 text-xs">{deal.pointsProgram}</span>
                <span className="text-cyan-500 text-xs font-semibold">
                  {centsPerPoint(deal.points, deal.cashValue)}¢/pt
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default function DealsView({ isPro, onProGate, savedDeals, onToggleSave }) {
  const [activeCategory, setActiveCategory] = useState('All Deals')
  const visible = filterDeals(sampleDeals, activeCategory)

  const freeCount = visible.filter((d) => !d.isPro).length
  const proCount  = visible.filter((d) => d.isPro).length

  return (
    <div className="px-4 pt-4 pb-6">

      {/* Page header */}
      <div className="mb-4">
        <h1 className="text-white text-2xl font-black">Flight Deals</h1>
        <p className="text-slate-400 text-sm mt-0.5">Hand-picked by Scottie for Hawaii flyers</p>
      </div>

      {/* Category filters */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              activeCategory === cat
                ? 'bg-orange-600 text-white'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Deal count summary */}
      {!isPro && proCount > 0 && (
        <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl px-4 py-3 mb-4 flex items-center justify-between">
          <div>
            <p className="text-orange-300 text-sm font-semibold">
              {proCount} Pro deal{proCount !== 1 ? 's' : ''} locked
            </p>
            <p className="text-slate-500 text-xs mt-0.5">Upgrade to unlock all deals</p>
          </div>
          <Lock size={18} className="text-orange-400" />
        </div>
      )}

      {/* Deal cards */}
      {visible.length === 0 ? (
        <div className="text-center py-16 text-slate-500">
          <Plane size={40} className="mx-auto mb-3 opacity-30" />
          <p className="font-medium">No deals in this category yet</p>
          <p className="text-sm mt-1">Check back soon – Scottie's always looking</p>
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((deal) => (
            <DealCard
              key={deal.id}
              deal={deal}
              isPro={isPro}
              saved={savedDeals.includes(deal.id)}
              onToggleSave={onToggleSave}
              onProGate={onProGate}
            />
          ))}
        </div>
      )}

      {/* Bottom note */}
      <p className="text-slate-600 text-xs text-center mt-6">
        Deals are manually added by Scottie · Updated regularly
      </p>
    </div>
  )
}
