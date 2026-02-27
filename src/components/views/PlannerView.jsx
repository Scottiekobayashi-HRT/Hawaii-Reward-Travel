import { useState } from 'react'
import { Check, ChevronRight } from 'lucide-react'
import { plannerSteps } from '../../data/sampleData'

export default function PlannerView() {
  const [activeStep, setActiveStep] = useState(1)
  const [completedSteps, setCompletedSteps] = useState(new Set())

  const completeStep = (stepNum) => {
    setCompletedSteps((prev) => new Set([...prev, stepNum]))
    if (stepNum < plannerSteps.length) setActiveStep(stepNum + 1)
  }

  return (
    <div className="px-4 pt-4 pb-6">

      {/* Header */}
      <div className="mb-5">
        <h1 className="text-white text-2xl font-black">Vacation Planner</h1>
        <p className="text-slate-400 text-sm mt-0.5">9 steps from idea to boarding pass</p>
      </div>

      {/* Progress bar */}
      <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-slate-300 text-sm font-semibold">Your Progress</span>
          <span className="text-cyan-400 text-sm font-bold">{completedSteps.size}/{plannerSteps.length}</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-orange-600 to-cyan-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${(completedSteps.size / plannerSteps.length) * 100}%` }}
          />
        </div>
        {completedSteps.size === plannerSteps.length && (
          <p className="text-green-400 text-sm font-semibold mt-2 text-center">
            🎉 You're ready to go! Bon voyage!
          </p>
        )}
      </div>

      {/* Step list */}
      <div className="space-y-3">
        {plannerSteps.map(({ step, title, icon, desc }) => {
          const isComplete = completedSteps.has(step)
          const isActive = activeStep === step && !isComplete

          return (
            <div
              key={step}
              className={`rounded-2xl border transition-all ${
                isActive
                  ? 'bg-gradient-to-br from-orange-900/25 to-slate-900 border-orange-700/40'
                  : isComplete
                  ? 'bg-slate-900/50 border-slate-800/50'
                  : 'bg-slate-900 border-slate-800'
              }`}
            >
              <div className="p-4">
                <div className="flex items-center gap-3">
                  {/* Step icon / check */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-lg ${
                    isComplete
                      ? 'bg-green-500/20 border border-green-500/30'
                      : isActive
                      ? 'bg-orange-500/20 border border-orange-500/30'
                      : 'bg-slate-800 border border-slate-700'
                  }`}>
                    {isComplete ? <Check size={16} className="text-green-400" /> : icon}
                  </div>

                  {/* Step info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500 text-xs font-medium">Step {step}</span>
                      {isActive && (
                        <span className="text-xs bg-orange-500/20 text-orange-400 border border-orange-500/30 px-1.5 py-0.5 rounded-full font-medium">
                          Current
                        </span>
                      )}
                    </div>
                    <p className={`font-bold text-sm ${isComplete ? 'text-slate-500 line-through' : isActive ? 'text-white' : 'text-slate-300'}`}>
                      {title}
                    </p>
                    {(isActive || !isComplete) && (
                      <p className="text-slate-500 text-xs mt-0.5">{desc}</p>
                    )}
                  </div>

                  {/* Action */}
                  {isActive && (
                    <button
                      onClick={() => completeStep(step)}
                      className="bg-orange-600 text-white text-xs font-bold px-3 py-2 rounded-xl flex-shrink-0 flex items-center gap-1"
                    >
                      Done <ChevronRight size={12} />
                    </button>
                  )}
                  {!isActive && !isComplete && step > activeStep && (
                    <div className="w-6 h-6 rounded-full border border-slate-700 flex items-center justify-center flex-shrink-0">
                      <span className="text-slate-600 text-xs font-bold">{step}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <p className="text-slate-600 text-xs text-center mt-6">
        Save & resume your planner anytime · Sync across devices coming soon
      </p>
    </div>
  )
}
