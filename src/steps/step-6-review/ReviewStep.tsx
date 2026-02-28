import { useState } from 'react'
import Button from '@/components/ui/button'
import { useFormStore } from '@/stores/formStore'
import { vehicleLabels, conditionLabels, packageLabels, calculateTotal, getAddonPrice, addons } from '@/lib/costing'
import { sendFinalSubmission } from '@/lib/api'
import { Check, Car, Calendar, MapPin, Package, Sparkles } from 'lucide-react'
import type { AddonKey } from '@/lib/costing'

export default function ReviewStep({ onSubmit }: { onSubmit: () => void }) {
  const { contactData, vehicleData, conditionData, packageData, selectedAddons, scheduleData } = useFormStore()
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!contactData || !vehicleData || !conditionData || !packageData || !scheduleData) return null

  const pricing = calculateTotal(vehicleData.type, packageData.tier, conditionData.exterior, packageData.frequency, selectedAddons)
  const dateFormatted = new Date(scheduleData.preferredDate).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  const handleConfirm = async () => {
    setIsSubmitting(true)
    try {
      await sendFinalSubmission({
        contact: contactData,
        vehicle: vehicleData,
        condition: conditionData,
        package: packageData,
        addons: selectedAddons,
        schedule: scheduleData,
        pricing,
      })
    } catch {}
    setIsSubmitting(false)
    onSubmit()
  }

  const Section = ({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) => (
    <div className="rounded-xl border border-[#1E293B]/10 p-5">
      <div className="flex items-center gap-2 mb-3">
        <div className="text-[#F59E0B]">{icon}</div>
        <h3 className="font-semibold text-[#1E293B]">{title}</h3>
      </div>
      {children}
    </div>
  )

  const Row = ({ label, value }: { label: string; value: string }) => (
    <div className="flex justify-between py-1">
      <span className="text-sm text-[#1E293B]/50">{label}</span>
      <span className="text-sm font-medium text-[#1E293B]">{value}</span>
    </div>
  )

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-6 kq-step-in">
      <div className="text-center mb-2">
        <h2 className="text-2xl font-semibold text-[#1E293B]">Review Your Booking</h2>
        <p className="text-sm text-[#1E293B]/50 mt-1">Please check everything looks right before confirming</p>
      </div>

      <div className="grid gap-4">
        <Section icon={<Check className="h-5 w-5" />} title="Your Details">
          <Row label="Name" value={contactData.fullName} />
          <Row label="Phone" value={contactData.phone} />
          <Row label="Email" value={contactData.email} />
        </Section>

        <Section icon={<Car className="h-5 w-5" />} title="Vehicle">
          <Row label="Type" value={vehicleLabels[vehicleData.type]} />
          <Row label="Vehicle" value={`${vehicleData.make} ${vehicleData.model} (${vehicleData.year})`} />
          <Row label="Colour" value={vehicleData.colour} />
          {vehicleData.registration && <Row label="Registration" value={vehicleData.registration.toUpperCase()} />}
          <Row label="Exterior Condition" value={conditionLabels[conditionData.exterior].name} />
          <Row label="Interior Condition" value={conditionLabels[conditionData.interior].name} />
        </Section>

        <Section icon={<Package className="h-5 w-5" />} title="Package & Extras">
          <Row label="Package" value={packageLabels[packageData.tier].name} />
          <Row label="Frequency" value={packageData.frequency === 'one-off' ? 'One-off' : packageData.frequency === 'monthly' ? 'Monthly (10% off)' : 'Fortnightly (15% off)'} />
          {selectedAddons.length > 0 && (
            <div className="mt-2 pt-2 border-t border-[#1E293B]/5">
              <p className="text-xs text-[#1E293B]/40 mb-1">Add-ons:</p>
              {selectedAddons.map(key => {
                const addon = addons.find(a => a.key === key)
                return addon ? <Row key={key} label={addon.label} value={`£${getAddonPrice(key, vehicleData.type)}`} /> : null
              })}
            </div>
          )}
        </Section>

        <Section icon={<Calendar className="h-5 w-5" />} title="Schedule">
          <Row label="Date" value={dateFormatted} />
          <Row label="Time" value={scheduleData.timeSlot} />
        </Section>

        <Section icon={<MapPin className="h-5 w-5" />} title="Location">
          <Row label="Address" value={scheduleData.address1} />
          <Row label="City" value={scheduleData.city} />
          <Row label="Postcode" value={scheduleData.postcode.toUpperCase()} />
          {scheduleData.parkingNotes && <Row label="Parking Notes" value={scheduleData.parkingNotes} />}
        </Section>
      </div>

      {/* Price summary */}
      <div className="rounded-2xl bg-[#1E293B] text-white p-6 shadow-xl">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-[#F59E0B]" /> Price Summary
        </h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-white/70">{packageLabels[packageData.tier].name} Detail</span>
            <span className="font-medium">£{pricing.frequencyPrice}</span>
          </div>
          {pricing.addonsTotal > 0 && (
            <div className="flex justify-between">
              <span className="text-white/70">Add-ons ({selectedAddons.length})</span>
              <span className="font-medium">£{pricing.addonsTotal}</span>
            </div>
          )}
          <div className="border-t border-white/20 pt-3 mt-3">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-xs text-white/50 uppercase tracking-wide">First Visit Total</div>
                <div className="text-2xl font-bold text-[#F59E0B]">£{pricing.firstCleanTotal}</div>
              </div>
              {pricing.recurringTotal > 0 && (
                <div className="text-right">
                  <div className="text-xs text-white/50 uppercase tracking-wide">Recurring</div>
                  <div className="text-lg font-bold">£{pricing.recurringTotal}<span className="text-xs font-normal text-white/50">/{packageData.frequency === 'monthly' ? 'mo' : '2wk'}</span></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Button type="button" className="w-full" variant="brand" size="lg" disabled={isSubmitting} onClick={handleConfirm}>
        {isSubmitting ? 'Confirming...' : '✨ Confirm Booking'}
      </Button>
      <p className="text-xs text-center text-[#1E293B]/30">You won't be charged now. Payment is collected on the day of service.</p>
    </div>
  )
}
