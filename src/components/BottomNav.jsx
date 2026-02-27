import { Home, Tag, CreditCard, BookOpen, Map, BarChart2, Lock } from 'lucide-react'

const navItems = [
  { id: 'home',    label: 'Home',    icon: Home,       pro: false },
  { id: 'deals',   label: 'Deals',   icon: Tag,        pro: false },
  { id: 'cards',   label: 'Cards',   icon: CreditCard, pro: false },
  { id: 'learn',   label: 'Learn',   icon: BookOpen,   pro: false },
  { id: 'planner', label: 'Planner', icon: Map,        pro: true  },
  { id: 'tracker', label: 'Tracker', icon: BarChart2,  pro: true  },
]

export default function BottomNav({ currentView, onNavigate, isPro }) {
  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-slate-950/95 backdrop-blur-md border-t border-slate-800/60 z-40">
      <div className="flex items-center justify-around px-1 py-2">
        {navItems.map(({ id, label, icon: Icon, pro }) => {
          const isActive = currentView === id
          const isLocked = pro && !isPro

          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`flex flex-col items-center py-1.5 px-2 gap-1 min-w-[52px] relative transition-all duration-150 ${
                isActive ? 'text-orange-500' : 'text-slate-500 active:text-slate-300'
              }`}
            >
              {/* Active indicator */}
              {isActive && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-orange-500 rounded-full" />
              )}

              {/* Icon with optional lock badge */}
              <div className="relative">
                <Icon size={21} strokeWidth={isActive ? 2.5 : 2} />
                {isLocked && (
                  <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-cyan-600 rounded-full flex items-center justify-center">
                    <Lock size={7} className="text-white" />
                  </span>
                )}
              </div>

              <span className={`text-[10px] font-medium leading-none ${isActive ? 'text-orange-500' : 'text-slate-500'}`}>
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
