import { useState } from 'react'
import { CreditCard, Star, Plus, X, Check, Crown, ChevronDown, ChevronUp } from 'lucide-react'
import { recommendedCards, cardsList } from '../../data/sampleData'

// --- Helpers ---

function monthsAgo(approvalDate) {
  if (!approvalDate) return null
  const [y, m] = approvalDate.split('-').map(Number)
  const then = new Date(y, m - 1, 1)
  const now = new Date()
  return Math.floor((now - then) / (1000 * 60 * 60 * 24 * 30.4))
}

function formatApprovalDate(val) {
  if (!val) return ''
  const [y, m] = val.split('-')
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return `${months[parseInt(m) - 1]} ${y}`
}

// --- Sub-components ---

function CardBadge({ text, color = 'cyan' }) {
  const colors = {
    cyan:   'bg-cyan-500/15 text-cyan-400 border-cyan-500/25',
    orange: 'bg-orange-500/15 text-orange-400 border-orange-500/25',
    green:  'bg-green-500/15 text-green-400 border-green-500/25',
  }
  return (
    <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${colors[color]}`}>
      {text}
    </span>
  )
}

function RecommendedCardFull({ card, isTop }) {
  const [expanded, setExpanded] = useState(isTop)

  return (
    <div className={`rounded-2xl border overflow-hidden ${
      isTop
        ? 'bg-gradient-to-br from-orange-900/25 to-slate-900 border-orange-700/30'
        : 'bg-slate-900 border-slate-800'
    }`}>
      <div className="p-4">
        {/* Card header */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1 mr-3">
            {isTop && (
              <div className="flex items-center gap-1.5 mb-1.5">
                <Crown size={12} className="text-orange-400" />
                <span className="text-orange-400 text-xs font-semibold">Top Pick for You</span>
              </div>
            )}
            <h3 className="text-white font-bold text-base leading-tight">{card.name}</h3>
            <div className="mt-1.5">
              <CardBadge text={card.bestFor} />
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={11} className={i < card.rating ? 'text-orange-400 fill-orange-400' : 'text-slate-700'} />
              ))}
            </div>
            <span className="text-slate-500 text-[10px]">{card.category}</span>
          </div>
        </div>

        {/* Bonus */}
        <p className="text-slate-300 text-xs leading-relaxed mb-3">{card.welcomeBonus}</p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="bg-slate-800/70 rounded-xl p-3 text-center">
            <div className="text-green-400 font-black text-lg leading-none">${card.bonusValue.toLocaleString()}</div>
            <div className="text-slate-500 text-[10px] mt-0.5">Bonus Value</div>
          </div>
          <div className="bg-slate-800/70 rounded-xl p-3 text-center">
            <div className="text-white font-black text-lg leading-none">
              {card.annualFee === 0 ? 'Free' : `$${card.annualFee}`}
            </div>
            <div className="text-slate-500 text-[10px] mt-0.5">Annual Fee</div>
          </div>
        </div>

        {/* Expand/collapse highlights */}
        {card.highlights && (
          <>
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1.5 text-cyan-400 text-xs font-medium mb-2"
            >
              {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              {expanded ? 'Hide details' : 'See why this card'}
            </button>

            {expanded && (
              <div className="space-y-2 mb-3">
                {card.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={9} className="text-green-400" />
                    </div>
                    <span className="text-slate-300 text-xs leading-relaxed">{h}</span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* CTA */}
        <button className={`w-full font-bold py-3 rounded-xl text-sm transition-colors ${
          isTop
            ? 'bg-orange-600 hover:bg-orange-500 text-white'
            : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
        }`}>
          {isTop ? 'Get Full Recommendation →' : 'Learn More →'}
        </button>
      </div>
    </div>
  )
}

function MyCardRow({ card, onRemove, idx }) {
  const ago = monthsAgo(card.approvalDate)

  return (
    <div className="bg-slate-900 rounded-xl p-3.5 border border-slate-800 flex items-center gap-3">
      <div className="w-9 h-9 bg-slate-800 rounded-xl flex items-center justify-center flex-shrink-0">
        <CreditCard size={16} className="text-cyan-500" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-slate-100 text-sm font-semibold truncate">{card.name}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-slate-500 text-xs">
            {formatApprovalDate(card.approvalDate)}
          </span>
          {ago !== null && ago < 3 && (
            <CardBadge text="Recent" color="orange" />
          )}
          {card.bonusEarned && (
            <CardBadge text="Bonus Earned" color="green" />
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        {card.bonusEarned && <Check size={13} className="text-green-500" />}
        <button
          onClick={() => onRemove(idx)}
          className="text-slate-600 hover:text-red-400 transition-colors p-1"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  )
}

function AddCardForm({ onAdd, onCancel }) {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [bonusEarned, setBonusEarned] = useState(false)

  const submit = () => {
    if (!name || !date) return
    onAdd({ name, approvalDate: date, bonusEarned })
    setName(''); setDate(''); setBonusEarned(false)
  }

  return (
    <div className="bg-slate-900 rounded-2xl p-4 border border-slate-700 space-y-3">
      <p className="text-slate-200 text-sm font-semibold">Add a card you already have</p>

      <div>
        <label className="text-slate-400 text-xs mb-1 block">Card name</label>
        <select
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-slate-800 text-white text-sm rounded-xl px-3 py-3 border border-slate-700 focus:outline-none focus:border-cyan-500 transition-colors"
        >
          <option value="">Select a card...</option>
          {cardsList.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-slate-400 text-xs mb-1 block">Approval date (month/year)</label>
        <input
          type="month"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full bg-slate-800 text-white text-sm rounded-xl px-3 py-3 border border-slate-700 focus:outline-none focus:border-cyan-500 transition-colors"
        />
      </div>

      <label className="flex items-center gap-3 cursor-pointer">
        <div
          onClick={() => setBonusEarned(!bonusEarned)}
          className={`w-10 h-6 rounded-full transition-colors flex items-center ${
            bonusEarned ? 'bg-green-500 justify-end' : 'bg-slate-700 justify-start'
          } px-0.5`}
        >
          <div className="w-5 h-5 bg-white rounded-full shadow" />
        </div>
        <span className="text-slate-300 text-sm">I've already earned the welcome bonus</span>
      </label>

      <div className="flex gap-2 pt-1">
        <button
          onClick={onCancel}
          className="flex-1 bg-slate-800 text-slate-300 text-sm font-semibold py-3 rounded-xl hover:bg-slate-700 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={submit}
          disabled={!name || !date}
          className="flex-1 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:text-slate-500 text-white text-sm font-bold py-3 rounded-xl transition-colors"
        >
          Add Card
        </button>
      </div>
    </div>
  )
}

// --- Main CardsView ---

export default function CardsView({ user, isPro, onProGate }) {
  const [showAddForm, setShowAddForm] = useState(false)
  const [userCards, setUserCards] = useState(() => {
    try {
      const saved = localStorage.getItem('hrt_userCards')
      return saved ? JSON.parse(saved) : user.cards
    } catch (_) {
      return user.cards
    }
  })

  const addCard = (card) => {
    const next = [...userCards, card]
    setUserCards(next)
    try { localStorage.setItem('hrt_userCards', JSON.stringify(next)) } catch (_) {}
    setShowAddForm(false)
  }

  const removeCard = (idx) => {
    const next = userCards.filter((_, i) => i !== idx)
    setUserCards(next)
    try { localStorage.setItem('hrt_userCards', JSON.stringify(next)) } catch (_) {}
  }

  // Simple 5/24 estimate (backend-only in production, shown here for demo transparency)
  const recentCards = userCards.filter((c) => {
    const ago = monthsAgo(c.approvalDate)
    return ago !== null && ago <= 24
  })
  const nextSlot = 5 - recentCards.length

  return (
    <div className="px-4 pt-4 pb-6 space-y-5">

      {/* Page header */}
      <div>
        <h1 className="text-white text-2xl font-black">Card Picker</h1>
        <p className="text-slate-400 text-sm mt-0.5">Smart recommendations based on your situation</p>
      </div>

      {/* Status bar */}
      <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800">
        <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-3">Your Application Status</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="text-center">
            <div className="text-2xl font-black text-white">{userCards.length}</div>
            <div className="text-slate-500 text-xs mt-0.5">Cards on file</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-black ${nextSlot > 2 ? 'text-green-400' : nextSlot > 0 ? 'text-yellow-400' : 'text-red-400'}`}>
              {nextSlot > 0 ? nextSlot : 0}
            </div>
            <div className="text-slate-500 text-xs mt-0.5">Chase slots avail.</div>
          </div>
        </div>
        {nextSlot <= 1 && nextSlot >= 0 && (
          <p className="text-yellow-400/80 text-xs mt-3 pt-3 border-t border-slate-800">
            ⚠️ You're close to Chase's 5/24 limit. Let's be strategic about your next card.
          </p>
        )}
      </div>

      {/* Top recommendation */}
      <div>
        <RecommendedCardFull card={recommendedCards[0]} isTop={true} />
      </div>

      {/* My Cards section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-bold text-base">My Cards</h2>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className={`flex items-center gap-1.5 text-sm font-semibold transition-colors ${
              showAddForm ? 'text-slate-400' : 'text-cyan-400'
            }`}
          >
            <Plus size={15} />
            Add Card
          </button>
        </div>

        {showAddForm && (
          <div className="mb-3">
            <AddCardForm onAdd={addCard} onCancel={() => setShowAddForm(false)} />
          </div>
        )}

        {userCards.length === 0 ? (
          <div className="bg-slate-900 border border-dashed border-slate-700 rounded-2xl p-8 text-center">
            <CreditCard size={36} className="text-slate-700 mx-auto mb-3" />
            <p className="text-slate-400 font-medium text-sm">No cards added yet</p>
            <p className="text-slate-600 text-xs mt-1">
              Add your cards to get a personalized recommendation
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {userCards.map((card, idx) => (
              <MyCardRow key={idx} card={card} idx={idx} onRemove={removeCard} />
            ))}
          </div>
        )}
      </div>

      {/* More picks */}
      <div>
        <h2 className="text-white font-bold text-base mb-3">More Top Picks</h2>
        <div className="space-y-3">
          {recommendedCards.slice(1).map((card) => (
            <RecommendedCardFull key={card.id} card={card} isTop={false} />
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <p className="text-slate-600 text-xs text-center pt-2">
        Scottie earns a commission on some card approvals. Recommendations are always based on what's best for you.
      </p>
    </div>
  )
}
