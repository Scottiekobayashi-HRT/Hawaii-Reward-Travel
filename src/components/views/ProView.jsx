import { Crown, Check, Shield, Zap, Map, BarChart2, MessageSquare, Star } from 'lucide-react'

const PRO_FEATURES = [
  {
    icon: Zap,
    title: 'All Premium Flight Deals',
    desc: "Every hot deal Scottie finds – First Class, Business, and hard-to-find redemptions other people miss.",
  },
  {
    icon: Crown,
    title: 'Full Card Recommendations',
    desc: "Detailed personalized justification sent to your email. Your exact situation, your exact next move.",
  },
  {
    icon: BarChart2,
    title: 'Points Tracker',
    desc: "Track 35+ loyalty programs in one place. See your total portfolio value in real dollars.",
  },
  {
    icon: Map,
    title: '9-Step Vacation Planner',
    desc: "From 'I want to go to Japan' to boarding pass in hand. Step-by-step guided planning.",
  },
  {
    icon: MessageSquare,
    title: 'Scottie Live Monthly Q&A',
    desc: "Ask Scottie anything in a live group session. 1st Monday of every month at 7pm HST.",
  },
  {
    icon: Shield,
    title: 'Priority Support',
    desc: "Text Scottie directly and get a real answer. No chatbot, no wait.",
  },
]

export default function ProView({ isPro, onUpgrade, onNavigate }) {
  if (isPro) {
    return (
      <div className="px-4 pt-4 pb-6">
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-orange-500/20 rounded-3xl mb-5">
            <Crown size={48} className="text-orange-500" />
          </div>
          <h1 className="text-white text-2xl font-black mb-2">You're a Pro Member</h1>
          <p className="text-slate-400 text-sm leading-relaxed max-w-[260px] mx-auto">
            Mahalo for being part of the ohana. You've got full access to everything. 🤙
          </p>
          <div className="grid grid-cols-2 gap-3 mt-8">
            <button
              onClick={() => onNavigate('planner')}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-left hover:border-slate-700 transition-colors"
            >
              <Map size={20} className="text-cyan-400 mb-2" />
              <p className="text-white text-sm font-bold">Vacation Planner</p>
              <p className="text-slate-500 text-xs mt-0.5">9 steps to paradise</p>
            </button>
            <button
              onClick={() => onNavigate('tracker')}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-left hover:border-slate-700 transition-colors"
            >
              <BarChart2 size={20} className="text-orange-400 mb-2" />
              <p className="text-white text-sm font-bold">Points Tracker</p>
              <p className="text-slate-500 text-xs mt-0.5">35+ programs</p>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 pt-4 pb-6">

      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500/15 border border-orange-500/20 rounded-2xl mb-4">
          <Crown size={30} className="text-orange-500" />
        </div>
        <h1 className="text-white text-2xl font-black mb-1">Go Pro</h1>
        <p className="text-slate-400 text-sm">Get the full Hawaii Reward Travel experience</p>
      </div>

      {/* Pricing card */}
      <div className="bg-gradient-to-br from-orange-900/40 to-slate-900 rounded-2xl p-6 border border-orange-700/30 mb-6 text-center">
        <p className="text-orange-300 text-sm font-semibold mb-2">7-Day Free Trial</p>
        <div className="flex items-baseline justify-center gap-1 mb-1">
          <span className="text-white text-5xl font-black">$19</span>
          <span className="text-orange-300 text-2xl font-bold">.99</span>
          <span className="text-slate-400 text-base">/mo</span>
        </div>
        <p className="text-slate-400 text-xs mb-5">Cancel anytime · No contracts</p>

        <button
          onClick={onUpgrade}
          className="w-full bg-orange-600 hover:bg-orange-500 text-white font-black py-4 rounded-2xl text-base transition-colors shadow-lg shadow-orange-900/50"
        >
          Start Free Trial →
        </button>

        <div className="flex items-center justify-center gap-1.5 mt-3">
          <Shield size={11} className="text-slate-500" />
          <span className="text-slate-500 text-xs">30-day money-back guarantee</span>
        </div>
      </div>

      {/* Feature list */}
      <h2 className="text-white font-bold text-base mb-4">Everything included:</h2>
      <div className="space-y-4 mb-8">
        {PRO_FEATURES.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-start gap-3">
            <div className="w-10 h-10 bg-orange-500/15 border border-orange-500/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
              <Icon size={18} className="text-orange-400" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">{title}</p>
              <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Social proof */}
      <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 mb-5">
        <div className="flex mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={13} className="text-orange-400 fill-orange-400" />
          ))}
        </div>
        <p className="text-slate-300 text-sm leading-relaxed italic">
          "Scottie's recommendations saved our family $14,000 in flights to Japan and back.
          Pro paid for itself about 800 times over."
        </p>
        <p className="text-slate-500 text-xs mt-2">— Keola & Leilani, Honolulu 🌺</p>
      </div>

      <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 mb-6">
        <div className="flex mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={13} className="text-orange-400 fill-orange-400" />
          ))}
        </div>
        <p className="text-slate-300 text-sm leading-relaxed italic">
          "I had no idea what I was doing with credit cards. Scottie made it so simple.
          Got the Venture X, CSP, and Amex Gold in 6 months. Zero denials."
        </p>
        <p className="text-slate-500 text-xs mt-2">— Marcus, Kailua 🤙</p>
      </div>

      {/* Final CTA */}
      <button
        onClick={onUpgrade}
        className="w-full bg-orange-600 hover:bg-orange-500 text-white font-black py-4 rounded-2xl text-base transition-colors"
      >
        Start 7-Day Free Trial →
      </button>
      <p className="text-center text-slate-500 text-xs mt-3">
        No commitment · Cancel before trial ends and pay nothing
      </p>
    </div>
  )
}
