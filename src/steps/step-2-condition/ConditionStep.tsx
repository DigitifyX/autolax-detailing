import { useState } from 'react'
import Button from '@/components/ui/button'
import type { ConditionData } from '@/stores/formStore'
import type { ConditionLevel } from '@/types'
import { conditionLabels } from '@/lib/costing'

const levels: { level: ConditionLevel; icon: string; color: string }[] = [
  { level: 'light', icon: '🌟', color: 'border-green-400 bg-green-50' },
  { level: 'moderate', icon: '💧', color: 'border-yellow-400 bg-yellow-50' },
  { level: 'heavy', icon: '🔧', color: 'border-red-400 bg-red-50' },
]

function ConditionSelector({ label, value, onChange }: { label: string; value: ConditionLevel | null; onChange: (v: ConditionLevel) => void }) {
  return (
    <div>
      <h3 className="text-lg font-medium text-[#1E293B] mb-3">{label}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {levels.map(({ level, icon, color }) => {
          const info = conditionLabels[level]
          const selected = value === level
          return (
            <button key={level} type="button" onClick={() => onChange(level)}
              className={`relative flex flex-col items-center rounded-xl border-2 p-4 md:p-5 transition-all duration-200 text-center ${selected ? `${color} ring-2 ring-[#F59E0B] border-[#F59E0B] shadow-lg` : 'border-[#1E293B]/12 bg-white hover:border-[#F59E0B]/50 hover:shadow-md'}`}
            >
              <span className="text-3xl mb-2">{icon}</span>
              <span className={`font-semibold text-sm ${selected ? 'text-[#1E293B]' : 'text-[#1E293B]/70'}`}>{info.name}</span>
              <span className={`text-xs mt-1 ${selected ? 'text-[#1E293B]/70' : 'text-[#1E293B]/40'}`}>{info.description}</span>
              {selected && (
                <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-[#F59E0B] flex items-center justify-center">
                  <svg className="h-3 w-3 text-[#1E293B]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function ConditionStep({ onSubmit, initialValues }: { onSubmit: (v: ConditionData) => void; initialValues?: ConditionData | null }) {
  const [exterior, setExterior] = useState<ConditionLevel | null>(initialValues?.exterior ?? null)
  const [interior, setInterior] = useState<ConditionLevel | null>(initialValues?.interior ?? null)

  return (
    <div className="mx-auto w-full max-w-3xl space-y-8 px-6 kq-step-in">
      <div className="text-center mb-2">
        <h2 className="text-2xl font-semibold text-[#1E293B]">Vehicle Condition</h2>
        <p className="text-sm text-[#1E293B]/50 mt-1">This helps us estimate the work required and give you an accurate price</p>
      </div>

      <ConditionSelector label="Exterior Condition*" value={exterior} onChange={setExterior} />
      <ConditionSelector label="Interior Condition*" value={interior} onChange={setInterior} />

      <div className="bg-[#F59E0B]/8 rounded-lg border border-[#F59E0B]/30 p-4">
        <p className="text-sm text-[#1E293B]/70">💡 <strong>Tip:</strong> If your vehicle hasn't been professionally cleaned in over 6 months, we recommend selecting "Heavy" for the most accurate quote. We'll assess on arrival and adjust if needed.</p>
      </div>

      <Button type="button" disabled={!exterior || !interior} className="w-full" variant="brand" size="lg"
        onClick={() => { if (exterior && interior) onSubmit({ exterior, interior }) }}
      >Continue →</Button>
    </div>
  )
}
