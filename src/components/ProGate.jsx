import { Lock, Crown } from 'lucide-react'

export default function ProGate({ feature, onUpgrade }) {
  return (
    <div className="px-6 flex items-center justify-center" style={{ minHeight: 'calc(100vh - 7rem)' }}>
      <div className="text-center max-w-[280px]">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-500/15 border border-orange-500/20 rounded-3xl mb-5">
          <Lock size={34} className="text-orange-400" />
        </div>
        <h2 className="text-white text-xl font-bold mb-2">{feature} is Pro Only</h2>
        <p className="text-slate-400 text-sm leading-relaxed mb-7">
          Upgrade to Pro to unlock {feature.toLowerCase()} and everything else included in the membership.
        </p>
        <button
          onClick={onUpgrade}
          className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-colors"
        >
          <Crown size={18} />
          Upgrade to Pro
        </button>
        <p className="text-slate-500 text-xs mt-3">7-day free trial · $19.99/month · Cancel anytime</p>
      </div>
    </div>
  )
}
