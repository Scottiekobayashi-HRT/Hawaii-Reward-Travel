import { useState } from 'react'
import { Plus, Edit3, TrendingUp } from 'lucide-react'
import { loyaltyPrograms } from '../../data/sampleData'

function formatValue(val) {
  if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`
  if (val >= 1000) return `${(val / 1000).toFixed(0)}k`
  return val.toLocaleString()
}

export default function TrackerView({ user }) {
  const [programs, setPrograms] = useState(
    loyaltyPrograms.map((p, i) => ({
      ...p,
      points: i === 0 ? 75000 : i === 1 ? 45000 : i === 3 ? 32000 : 0,
    }))
  )
  const [editing, setEditing] = useState(null)
  const [editVal, setEditVal] = useState('')

  const totalValue = programs.reduce((sum, p) => sum + p.points * p.valuePerPoint, 0)
  const totalPoints = programs.reduce((sum, p) => sum + p.points, 0)

  const startEdit = (idx) => {
    setEditing(idx)
    setEditVal(String(programs[idx].points))
  }

  const saveEdit = (idx) => {
    const val = parseInt(editVal) || 0
    setPrograms((prev) => prev.map((p, i) => (i === idx ? { ...p, points: val } : p)))
    setEditing(null)
  }

  return (
    <div className="px-4 pt-4 pb-6">

      {/* Header */}
      <div className="mb-5">
        <h1 className="text-white text-2xl font-black">Points Tracker</h1>
        <p className="text-slate-400 text-sm mt-0.5">Your full loyalty portfolio</p>
      </div>

      {/* Portfolio summary */}
      <div className="bg-gradient-to-br from-cyan-900/30 to-slate-900 rounded-2xl p-5 border border-cyan-700/25 mb-5">
        <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-3">Portfolio Total</p>
        <div className="flex items-end gap-3 mb-1">
          <div className="text-4xl font-black text-white">${Math.round(totalValue).toLocaleString()}</div>
          <div className="text-slate-400 text-sm pb-1">in travel value</div>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <TrendingUp size={13} className="text-green-400" />
          <span className="text-slate-300 text-sm">{formatValue(totalPoints)} total points</span>
        </div>
      </div>

      {/* Program list */}
      <h2 className="text-white font-bold text-base mb-3">Your Programs</h2>
      <div className="space-y-2 mb-6">
        {programs.map((program, idx) => {
          const dollarValue = Math.round(program.points * program.valuePerPoint)
          const isEditing = editing === idx

          return (
            <div
              key={program.name}
              className={`bg-slate-900 rounded-xl border transition-colors ${
                isEditing ? 'border-cyan-600' : 'border-slate-800'
              }`}
            >
              <div className="p-3.5 flex items-center gap-3">
                <div className="text-2xl flex-shrink-0">{program.icon}</div>

                <div className="flex-1 min-w-0">
                  <p className="text-slate-200 text-sm font-semibold truncate">{program.name}</p>
                  <p className="text-slate-500 text-xs">
                    {(program.valuePerPoint * 100).toFixed(1)}¢ per point
                  </p>
                </div>

                <div className="text-right flex-shrink-0">
                  {isEditing ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={editVal}
                        onChange={(e) => setEditVal(e.target.value)}
                        className="w-24 bg-slate-800 text-white text-sm rounded-lg px-2 py-1 border border-cyan-600 focus:outline-none text-right"
                        autoFocus
                        onBlur={() => saveEdit(idx)}
                        onKeyDown={(e) => e.key === 'Enter' && saveEdit(idx)}
                      />
                    </div>
                  ) : (
                    <div>
                      <div className="text-white font-bold text-sm">
                        {formatValue(program.points)} pts
                      </div>
                      {dollarValue > 0 && (
                        <div className="text-green-400 text-xs">${dollarValue.toLocaleString()}</div>
                      )}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => (isEditing ? saveEdit(idx) : startEdit(idx))}
                  className="text-slate-600 hover:text-cyan-400 transition-colors p-1 flex-shrink-0"
                >
                  <Edit3 size={14} />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Info note */}
      <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800">
        <p className="text-slate-400 text-xs font-semibold mb-1">About point valuations</p>
        <p className="text-slate-500 text-xs leading-relaxed">
          Values are based on TPG (The Points Guy) monthly valuations and represent typical
          redemption value, not cash value. Tap the ✏️ icon to update your point balances manually.
          Auto-sync coming in Phase 2.
        </p>
      </div>
    </div>
  )
}
