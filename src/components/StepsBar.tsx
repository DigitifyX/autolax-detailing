import Button from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

type StepKey = 'contact' | 'vehicle' | 'condition' | 'package' | 'extras' | 'schedule' | 'review'

const steps: { key: StepKey; label: string; shortLabel: string }[] = [
  { key: 'contact', label: 'Your Details', shortLabel: 'Details' },
  { key: 'vehicle', label: 'Vehicle', shortLabel: 'Vehicle' },
  { key: 'condition', label: 'Condition', shortLabel: 'Condition' },
  { key: 'package', label: 'Package', shortLabel: 'Package' },
  { key: 'extras', label: 'Extras', shortLabel: 'Extras' },
  { key: 'schedule', label: 'Schedule', shortLabel: 'Schedule' },
  { key: 'review', label: 'Review', shortLabel: 'Review' },
]

export default function StepsBar({ current, onBack }: { current: StepKey; onBack?: () => void }) {
  const currentIndex = steps.findIndex((s) => s.key === current)

  return (
    <div className="w-full py-3 mb-6 border-b border-[#1E293B]/10 overflow-x-hidden bg-gradient-to-r from-[#F8FAFC] to-[#F1F5F9]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 flex items-center">
        <ol className="flex items-center justify-center flex-1 min-w-0">
          {steps.map((step, idx) => {
            const isDone = idx < currentIndex
            const isCurrent = idx === currentIndex
            const isLast = idx === steps.length - 1
            return (
              <li key={step.key} className="flex items-center min-w-0">
                <div className="flex items-center gap-1 md:gap-1.5 min-w-0">
                  <div className={'flex aspect-square h-5 w-5 md:h-6 md:w-6 items-center justify-center rounded-full border-2 text-[10px] md:text-xs font-bold leading-none transition-colors flex-shrink-0 ' +
                    (isDone ? 'border-[#F59E0B] bg-[#F59E0B] text-[#1E293B]' : isCurrent ? 'border-[#1E293B] text-[#1E293B] bg-white' : 'border-[#1E293B]/20 text-[#1E293B]/30 bg-transparent')}
                    style={{ width: '22px', height: '22px' }}
                  >
                    {isDone ? '✓' : idx + 1}
                  </div>
                  <span className={'hidden lg:inline text-[11px] font-medium transition-colors whitespace-nowrap ' + (isDone || isCurrent ? 'text-[#1E293B]' : 'text-[#1E293B]/30')}>
                    {step.label}
                  </span>
                </div>
                {!isLast && <div className={`mx-1 md:mx-2 h-px w-4 md:w-8 lg:w-12 flex-shrink-0 ${isDone ? 'bg-[#F59E0B]' : 'bg-[#1E293B]/12'}`} />}
              </li>
            )
          })}
        </ol>
      </div>
      <div className="flex items-center justify-center mt-3 mb-1">
        {onBack && (
          <Button variant="ghost" size="sm" onClick={onBack} aria-label="Previous step" className="flex items-center gap-1 text-[#1E293B]/60 hover:text-[#1E293B]" disabled={currentIndex === 0}>
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="text-xs">Back</span>
          </Button>
        )}
      </div>
    </div>
  )
}
