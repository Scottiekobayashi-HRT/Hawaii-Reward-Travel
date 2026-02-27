import { useState } from 'react'
import { Clock, Lock, ChevronRight, BookOpen } from 'lucide-react'
import { learnContent } from '../../data/sampleData'

const FILTERS = ['All', 'Beginner', 'Advanced', 'Card Guides', 'Strategy']

const CATEGORY_STYLES = {
  'Beginner':    'text-green-400 border-green-500/30 bg-green-500/10',
  'Advanced':    'text-red-400 border-red-500/30 bg-red-500/10',
  'Card Guides': 'text-blue-400 border-blue-500/30 bg-blue-500/10',
  'Strategy':    'text-purple-400 border-purple-500/30 bg-purple-500/10',
}

const FAQ_LINKS = [
  { label: 'Business Cards FAQ', desc: 'Do biz cards count toward 5/24?' },
  { label: 'Application Help',   desc: 'Reconsideration lines & more' },
  { label: 'Card Strategy Guide', desc: 'The full roadmap explained' },
  { label: 'Redeeming Points',   desc: 'How to actually use your points' },
  { label: 'Managing Your Cards', desc: 'Cancellations, downgrades, fees' },
]

function LearnCard({ item, isPro, onProGate }) {
  const locked = item.isPro && !isPro
  const catStyle = CATEGORY_STYLES[item.category] || 'text-slate-400 border-slate-600 bg-slate-700/20'

  return (
    <div className={`bg-slate-900 rounded-2xl p-4 border transition-all ${
      locked ? 'border-slate-800' : 'border-slate-800 hover:border-slate-700'
    }`}>
      {/* Top row: category + lock badge + read time */}
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-2">
          <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold ${catStyle}`}>
            {item.category}
          </span>
          {locked && (
            <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border bg-orange-500/10 text-orange-400 border-orange-500/25 font-semibold">
              <Lock size={8} /> Pro
            </span>
          )}
        </div>
        <span className="flex items-center gap-1 text-slate-500 text-xs">
          <Clock size={10} />
          {item.readTime}
        </span>
      </div>

      {/* Title */}
      <h3 className={`font-bold text-sm leading-snug mb-2 ${locked ? 'text-slate-400' : 'text-white'}`}>
        {item.title}
      </h3>

      {/* Description */}
      <p className="text-slate-500 text-xs leading-relaxed mb-3">
        {item.description}
      </p>

      {/* CTA */}
      {locked ? (
        <button
          onClick={onProGate}
          className="flex items-center gap-1.5 text-orange-400 text-xs font-semibold"
        >
          <Lock size={11} /> Unlock with Pro
        </button>
      ) : (
        <button className="flex items-center gap-1 text-cyan-400 text-xs font-semibold">
          Read article <ChevronRight size={12} />
        </button>
      )}
    </div>
  )
}

export default function LearnView({ isPro, onProGate }) {
  const [activeFilter, setActiveFilter] = useState('All')

  const visible = learnContent.filter(
    (c) => activeFilter === 'All' || c.category === activeFilter
  )

  const proCount = visible.filter((c) => c.isPro).length

  return (
    <div className="px-4 pt-4 pb-6">

      {/* Header */}
      <div className="mb-4">
        <h1 className="text-white text-2xl font-black">Learn</h1>
        <p className="text-slate-400 text-sm mt-0.5">Level up your rewards game</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              activeFilter === f
                ? 'bg-orange-600 text-white'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Pro content notice */}
      {!isPro && proCount > 0 && (
        <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl px-4 py-3 mb-4 flex items-center justify-between">
          <div>
            <p className="text-orange-300 text-sm font-semibold">
              {proCount} Pro article{proCount !== 1 ? 's' : ''} in this view
            </p>
            <p className="text-slate-500 text-xs mt-0.5">Upgrade to unlock all content</p>
          </div>
          <Lock size={18} className="text-orange-400" />
        </div>
      )}

      {/* Articles */}
      {visible.length === 0 ? (
        <div className="text-center py-16 text-slate-500">
          <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
          <p className="font-medium">No articles here yet</p>
        </div>
      ) : (
        <div className="space-y-3 mb-6">
          {visible.map((item) => (
            <LearnCard key={item.id} item={item} isPro={isPro} onProGate={onProGate} />
          ))}
        </div>
      )}

      {/* FAQ section */}
      <div className="bg-gradient-to-br from-cyan-900/25 to-slate-900 rounded-2xl p-4 border border-cyan-700/25">
        <h3 className="text-white font-bold text-base mb-1">Got Questions?</h3>
        <p className="text-slate-400 text-xs mb-4 leading-relaxed">
          Scottie has answered hundreds of common questions. Browse the FAQ library or text him directly.
        </p>

        <div className="space-y-2">
          {FAQ_LINKS.map(({ label, desc }) => (
            <button
              key={label}
              className="w-full flex items-center justify-between bg-slate-800/60 hover:bg-slate-800 rounded-xl px-3.5 py-3 transition-colors"
            >
              <div className="text-left">
                <p className="text-slate-100 text-sm font-medium">{label}</p>
                <p className="text-slate-500 text-xs mt-0.5">{desc}</p>
              </div>
              <ChevronRight size={15} className="text-slate-500 flex-shrink-0" />
            </button>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-slate-800/60 text-center">
          <p className="text-slate-400 text-sm">Still have questions?</p>
          <button className="mt-2 text-cyan-400 font-bold text-sm">Text Scottie Directly →</button>
        </div>
      </div>
    </div>
  )
}
