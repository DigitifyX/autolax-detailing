import { useState, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import Input from '@/components/ui/input'
import Label from '@/components/ui/label'
import Button from '@/components/ui/button'
import StepForm from '@/components/form/StepForm'
import type { ScheduleData } from '@/stores/formStore'
import { isPostcodeCovered, getAvailableDates, getTimeSlots } from '@/lib/scheduling'
import { sanitizePostcode } from '@/lib/utils'
import NoCoverageStep from '@/steps/no-coverage/NoCoverageStep'

export default function ScheduleStep({ onSubmit, initialValues }: { onSubmit: (v: ScheduleData) => void; initialValues?: ScheduleData | null }) {
  const [selectedDate, setSelectedDate] = useState<string>(initialValues?.preferredDate ?? '')
  const [selectedSlot, setSelectedSlot] = useState<string>(initialValues?.timeSlot ?? '')
  const [showNoCoverage, setShowNoCoverage] = useState(false)
  const [checkedPostcode, setCheckedPostcode] = useState('')

  const dates = useMemo(() => getAvailableDates(4), [])
  const timeSlots = getTimeSlots()

  const { register, handleSubmit, formState: { errors } } = useForm<Pick<ScheduleData, 'address1' | 'city' | 'postcode' | 'parkingNotes'>>({
    defaultValues: { address1: initialValues?.address1 || '', city: initialValues?.city || '', postcode: initialValues?.postcode || '', parkingNotes: initialValues?.parkingNotes || '' },
    mode: 'onTouched',
  })

  const handleFormSubmit = (values: Pick<ScheduleData, 'address1' | 'city' | 'postcode' | 'parkingNotes'>) => {
    if (!selectedDate || !selectedSlot) return
    const sanitized = sanitizePostcode(values.postcode)
    if (!isPostcodeCovered(sanitized)) {
      setCheckedPostcode(values.postcode)
      setShowNoCoverage(true)
      return
    }
    onSubmit({ ...values, preferredDate: selectedDate, timeSlot: selectedSlot })
  }

  // Group dates by week
  const datesByWeek = useMemo(() => {
    const weeks: Date[][] = []
    let currentWeek: Date[] = []
    dates.forEach((d, i) => {
      currentWeek.push(d)
      if (d.getDay() === 6 || i === dates.length - 1) {
        weeks.push(currentWeek)
        currentWeek = []
      }
    })
    return weeks
  }, [dates])

  const formatDay = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'short' })
  const formatDate = (d: Date) => d.getDate().toString()
  const formatMonth = (d: Date) => d.toLocaleDateString('en-GB', { month: 'short' })
  const dateKey = (d: Date) => d.toISOString().split('T')[0]

  if (showNoCoverage) return <NoCoverageStep postcode={checkedPostcode} onBack={() => setShowNoCoverage(false)} />

  return (
    <StepForm className="mx-auto w-full max-w-3xl space-y-8 px-6" onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="text-center mb-2">
        <h2 className="text-2xl font-semibold text-[#1E293B]">Schedule & Location</h2>
        <p className="text-sm text-[#1E293B]/50 mt-1">Pick a date, time, and tell us where to come</p>
      </div>

      {/* Date picker */}
      <div>
        <h3 className="text-lg font-medium text-[#1E293B] mb-3">Preferred Date*</h3>
        <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
          {datesByWeek.map((week, wi) => (
            <div key={wi} className="flex gap-1.5 md:gap-2">
              {week.map(d => {
                const key = dateKey(d)
                const isSelected = selectedDate === key
                return (
                  <button key={key} type="button" onClick={() => setSelectedDate(key)}
                    className={`flex-1 flex flex-col items-center rounded-lg py-2 px-1 transition-all text-center min-w-[42px] ${isSelected ? 'bg-[#F59E0B] text-[#1E293B] shadow-md font-bold' : 'bg-[#1E293B]/4 text-[#1E293B]/60 hover:bg-[#F59E0B]/20 hover:text-[#1E293B]'}`}
                  >
                    <span className="text-[10px] uppercase">{formatDay(d)}</span>
                    <span className="text-lg font-bold leading-tight">{formatDate(d)}</span>
                    <span className="text-[10px]">{formatMonth(d)}</span>
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Time slot picker */}
      <div>
        <h3 className="text-lg font-medium text-[#1E293B] mb-3">Preferred Time*</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {timeSlots.map(slot => {
            const isSelected = selectedSlot === slot
            return (
              <button key={slot} type="button" onClick={() => setSelectedSlot(slot)}
                className={`rounded-lg py-2.5 px-2 text-xs font-medium transition-all ${isSelected ? 'bg-[#1E293B] text-white shadow-md' : 'bg-[#1E293B]/4 text-[#1E293B]/60 hover:bg-[#1E293B]/10'}`}
              >{slot}</button>
            )
          })}
        </div>
      </div>

      {/* Address */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-[#1E293B]">Service Location*</h3>
        <div className="grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="address1">Address*</Label>
            <Input id="address1" placeholder="123 High Street" {...register('address1', { required: 'Address is required' })} />
            {errors.address1 && <p className="text-xs text-red-500">{errors.address1.message}</p>}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="city">Town/City*</Label>
              <Input id="city" placeholder="London" {...register('city', { required: 'City is required' })} />
              {errors.city && <p className="text-xs text-red-500">{errors.city.message}</p>}
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="postcode">Postcode*</Label>
              <Input id="postcode" placeholder="SW1A 1AA" style={{ textTransform: 'uppercase' }} {...register('postcode', { required: 'Postcode is required' })} />
              {errors.postcode && <p className="text-xs text-red-500">{errors.postcode.message}</p>}
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="parkingNotes">Parking & Access Notes (optional)</Label>
            <Input id="parkingNotes" placeholder="e.g. Driveway, street parking, gated access..." {...register('parkingNotes')} />
          </div>
        </div>
      </div>

      <Button type="submit" disabled={!selectedDate || !selectedSlot} className="w-full" variant="brand" size="lg">Continue to Review →</Button>
    </StepForm>
  )
}
