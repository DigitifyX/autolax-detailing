import { useState } from 'react'
import Button from '@/components/ui/button'
import type { PackageData } from '@/stores/formStore'
import type { PackageTier, Frequency, VehicleType, ConditionLevel } from '@/types'
import { packageLabels, packageFeatures, calculateBasePrice, calculateFrequencyPrice } from '@/lib/costing'
import { Check, X, Sparkles } from 'lucide-react'

const tiers: PackageTier[] = ['essential', 'enhanced', 'premium', 'ultimate']
const frequencies: { value: Frequency; label: string; badge?: string }[] = [
  { value: 'one-off', label: 'One-off' },
  { value: 'monthly', label: 'Monthly', badge: '10% off' },
  { value: 'fortnightly', label: 'Fortnightly', badge: '15% off' },
]

export default function PackageStep({
  onSubmit, initialValues, vehicleType, condition
}: {
  onSubmit: (v: PackageData) => void
  initialValues?: PackageData | null
  vehicleType: VehicleType
  condition: ConditionLevel
}) {
  const [tier, setTier] = useState<PackageTier | null>(initialValues?.tier ?? null)
  const [frequency, setFrequency] = useState<Frequency>(initialValues?.frequency ?? 'one-off')
  const [showMatrix, setShowMatrix] = useState(false)

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-6 kq-step-in">
      <div className="text-center mb-2">
        <h2 className="text-2xl font-semibold text-[#1E293B]">Choose Your Package</h2>
        <p className="text-sm text-[#1E293B]/50 mt-1">Select the level of detail that's right for your vehicle</p>
      </div>

      {/* Frequency selector */}
      <div className="flex justify-center gap-2 md:gap-3">
        {frequencies.map(f => (
          <button key={f.value} onClick={() => setFrequency(f.value)}
            className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all ${frequency === f.value ? 'bg-[#1E293B] text-white shadow-md' : 'bg-white text-[#1E293B]/60 border border-[#1E293B]/15 hover:border-[#1E293B]/40'}`}
          >
            {f.label}
            {f.badge && <span className="ml-1.5 text-[10px] font-bold text-[#F59E0B]">{f.badge}</span>}
          </button>
        ))}
      </div>

      {/* Package cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {tiers.map(t => {
          const info = packageLabels[t]
          const basePrice = calculateBasePrice(vehicleType, t, condition)
          const freqPrice = calculateFrequencyPrice(basePrice, frequency)
          const isSelected = tier === t
          const isPopular = t === 'premium'

          return (
            <button key={t} onClick={() => setTier(t)}
              className={`relative flex flex-col rounded-2xl border-2 p-5 text-left transition-all duration-200 ${isSelected ? 'border-[#F59E0B] bg-[#F59E0B]/6 shadow-xl ring-2 ring-[#F59E0B]' : isPopular ? 'border-[#1E293B]/25 bg-white shadow-md hover:border-[#F59E0B]/60 hover:shadow-lg' : 'border-[#1E293B]/12 bg-white hover:border-[#F59E0B]/40 hover:shadow-md'}`}
            >
              {isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#F59E0B] text-[#1E293B] text-[10px] font-bold px-3 py-0.5 rounded-full flex items-center gap-1">
                  <Sparkles className="h-3 w-3" /> POPULAR
                </div>
              )}
              <div className="mb-3">
                <h4 className="text-lg font-bold text-[#1E293B]">{info.name}</h4>
                <p className="text-xs text-[#1E293B]/40">{info.tagline}</p>
              </div>
              <div className="mb-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-[#1E293B]">£{freqPrice}</span>
                  {frequency !== 'one-off' && basePrice !== freqPrice && (
                    <span className="text-sm line-through text-[#1E293B]/30">£{basePrice}</span>
                  )}
                </div>
                <p className="text-xs text-[#1E293B]/40 mt-0.5">{frequency === 'one-off' ? 'one-off price' : `per ${frequency} visit`}</p>
              </div>
              {/* Quick feature highlights */}
              <div className="space-y-1.5 mt-auto">
                {packageFeatures.slice(0, 6).map(f => {
                  const val = f[t]
                  return (
                    <div key={f.label} className="flex items-center gap-2 text-xs">
                      {val ? <Check className="h-3.5 w-3.5 text-green-500 flex-shrink-0" /> : <X className="h-3.5 w-3.5 text-[#1E293B]/15 flex-shrink-0" />}
                      <span className={val ? 'text-[#1E293B]/70' : 'text-[#1E293B]/25'}>{f.label}</span>
                    </div>
                  )
                })}
              </div>
              {isSelected && (
                <div className="absolute top-3 right-3 h-6 w-6 rounded-full bg-[#F59E0B] flex items-center justify-center">
                  <Check className="h-4 w-4 text-[#1E293B]" />
                </div>
              )}
            </button>
          )
        })}
      </div>

      {/* Compare all features toggle */}
      <div className="text-center">
        <button onClick={() => setShowMatrix(!showMatrix)} className="text-sm text-[#1E293B]/50 hover:text-[#1E293B] underline underline-offset-2 transition-colors">
          {showMatrix ? 'Hide' : 'Compare'} all features
        </button>
      </div>

      {showMatrix && (
        <div className="overflow-x-auto kq-step-in">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1E293B]/10">
                <th className="text-left py-2 pr-4 font-medium text-[#1E293B]/60">Feature</th>
                {tiers.map(t => <th key={t} className="text-center py-2 px-2 font-semibold text-[#1E293B]">{packageLabels[t].name}</th>)}
              </tr>
            </thead>
            <tbody>
              {packageFeatures.map(f => (
                <tr key={f.label} className="border-b border-[#1E293B]/5">
                  <td className="py-2 pr-4 text-[#1E293B]/70">{f.label}</td>
                  {tiers.map(t => {
                    const val = f[t]
                    return (
                      <td key={t} className="text-center py-2 px-2">
                        {val === true ? <Check className="h-4 w-4 text-green-500 mx-auto" /> : val === false ? <X className="h-4 w-4 text-[#1E293B]/15 mx-auto" /> : <span className="text-xs font-medium text-[#F59E0B]">{val}</span>}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Button type="button" disabled={!tier} className="w-full" variant="brand" size="lg"
        onClick={() => { if (tier) onSubmit({ tier, frequency }) }}
      >Continue →</Button>
    </div>
  )
}
