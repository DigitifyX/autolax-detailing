import { useState } from 'react'
import Button from '@/components/ui/button'
import type { AddonKey } from '@/lib/costing'
import { addons, isAddonAvailable, getAddonPrice } from '@/lib/costing'
import type { VehicleType, PackageTier } from '@/types'
import { Check } from 'lucide-react'

export default function ExtrasStep({
  onSubmit, initialAddons, vehicleType, packageTier
}: {
  onSubmit: (addons: AddonKey[]) => void
  initialAddons: AddonKey[]
  vehicleType: VehicleType
  packageTier: PackageTier
}) {
  const [selected, setSelected] = useState<Set<AddonKey>>(new Set(initialAddons))

  const toggle = (key: AddonKey) => {
    const next = new Set(selected)
    if (next.has(key)) next.delete(key); else next.add(key)
    setSelected(next)
  }

  const availableAddons = addons.filter(a => isAddonAvailable(a.key, packageTier, vehicleType))
  const totalExtras = Array.from(selected).reduce((sum, key) => sum + getAddonPrice(key, vehicleType), 0)

  return (
    <div className="mx-auto w-full max-w-3xl space-y-8 px-6 kq-step-in">
      <div className="text-center mb-2">
        <h2 className="text-2xl font-semibold text-[#1E293B]">Add-On Services</h2>
        <p className="text-sm text-[#1E293B]/50 mt-1">Enhance your detail with specialist treatments</p>
      </div>

      {availableAddons.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-[#1E293B]/50">Your selected package already includes all available add-ons! 🎉</p>
        </div>
      ) : (
        <div className="space-y-3">
          {availableAddons.map(addon => {
            const isSelected = selected.has(addon.key)
            const price = getAddonPrice(addon.key, vehicleType)
            return (
              <button key={addon.key} onClick={() => toggle(addon.key)}
                className={`group w-full flex items-center justify-between rounded-xl border-2 px-5 py-4 text-left transition-all duration-200 cursor-pointer ${isSelected ? 'border-[#F59E0B] bg-[#1E293B] shadow-lg' : 'border-[#1E293B]/10 bg-white hover:border-[#F59E0B]/50 hover:shadow-md'}`}
              >
                <div className="flex-1 min-w-0">
                  <div className={`font-medium ${isSelected ? 'text-white' : 'text-[#1E293B]'}`}>{addon.label}</div>
                  <div className={`text-xs mt-0.5 ${isSelected ? 'text-white/60' : 'text-[#1E293B]/40'}`}>{addon.description}</div>
                </div>
                <div className="flex items-center gap-3 ml-4 flex-shrink-0">
                  <span className={`text-sm font-bold ${isSelected ? 'text-[#F59E0B]' : 'text-[#1E293B]/60'}`}>£{price}</span>
                  {isSelected && (
                    <div className="h-5 w-5 rounded-full bg-[#F59E0B] flex items-center justify-center">
                      <Check className="h-3 w-3 text-[#1E293B]" />
                    </div>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      )}

      {selected.size > 0 && (
        <div className="bg-[#F59E0B]/8 rounded-lg border border-[#F59E0B]/30 p-4 flex justify-between items-center">
          <span className="text-sm font-medium text-[#1E293B]">{selected.size} add-on{selected.size > 1 ? 's' : ''} selected</span>
          <span className="text-lg font-bold text-[#1E293B]">+£{totalExtras}</span>
        </div>
      )}

      <Button type="button" className="w-full" variant="brand" size="lg"
        onClick={() => onSubmit(Array.from(selected))}
      >{selected.size > 0 ? 'Continue →' : 'Skip Add-Ons →'}</Button>
    </div>
  )
}
