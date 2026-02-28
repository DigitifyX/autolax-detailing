import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Input from '@/components/ui/input'
import Label from '@/components/ui/label'
import Button from '@/components/ui/button'
import StepForm from '@/components/form/StepForm'
import SelectableCard from '@/components/SelectableCard'
import type { VehicleData } from '@/stores/formStore'
import type { VehicleType } from '@/types'
import { vehicleLabels } from '@/lib/costing'

const vehicleOptions: { type: VehicleType; icon: string }[] = [
  { type: 'hatchback', icon: '🚗' },
  { type: 'sedan', icon: '🚙' },
  { type: 'suv', icon: '🏎️' },
  { type: 'van', icon: '🚐' },
  { type: 'truck', icon: '🛻' },
  { type: 'motorcycle', icon: '🏍️' },
]

export default function VehicleStep({ onSubmit, initialValues }: { onSubmit: (v: VehicleData) => void; initialValues?: VehicleData | null }) {
  const [vehicleType, setVehicleType] = useState<VehicleType | null>(initialValues?.type ?? null)
  const { register, handleSubmit, formState: { errors } } = useForm<Omit<VehicleData, 'type'>>({
    defaultValues: { make: initialValues?.make || '', model: initialValues?.model || '', year: initialValues?.year || '', colour: initialValues?.colour || '', registration: initialValues?.registration || '' },
    mode: 'onTouched',
  })

  const handleFormSubmit = (values: Omit<VehicleData, 'type'>) => {
    if (!vehicleType) return
    onSubmit({ ...values, type: vehicleType })
  }

  return (
    <StepForm className="mx-auto w-full max-w-3xl space-y-8 px-6" onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="text-center mb-2">
        <h2 className="text-2xl font-semibold text-[#1E293B]">Your Vehicle</h2>
        <p className="text-sm text-[#1E293B]/50 mt-1">Select your vehicle type and provide some details</p>
      </div>

      <div>
        <h3 className="text-lg font-medium text-[#1E293B] mb-4">Vehicle Type*</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
          {vehicleOptions.map(({ type, icon }) => (
            <SelectableCard
              key={type}
              label={vehicleLabels[type]}
              icon={<span className="text-3xl">{icon}</span>}
              selected={vehicleType === type}
              onClick={() => setVehicleType(type)}
            />
          ))}
        </div>
      </div>

      {vehicleType && (
        <div className="space-y-4 kq-step-in">
          <h3 className="text-lg font-medium text-[#1E293B]">Vehicle Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="make">Make*</Label>
              <Input id="make" placeholder="e.g. BMW, Ford, Tesla" {...register('make', { required: 'Make is required' })} />
              {errors.make && <p className="text-xs text-red-500">{errors.make.message}</p>}
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="model">Model*</Label>
              <Input id="model" placeholder="e.g. 3 Series, Focus, Model 3" {...register('model', { required: 'Model is required' })} />
              {errors.model && <p className="text-xs text-red-500">{errors.model.message}</p>}
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="year">Year*</Label>
              <Input id="year" placeholder="e.g. 2022" {...register('year', { required: 'Year is required' })} />
              {errors.year && <p className="text-xs text-red-500">{errors.year.message}</p>}
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="colour">Colour*</Label>
              <Input id="colour" placeholder="e.g. Midnight Blue" {...register('colour', { required: 'Colour is required' })} />
              {errors.colour && <p className="text-xs text-red-500">{errors.colour.message}</p>}
            </div>
          </div>
          <div className="grid gap-1.5 max-w-xs">
            <Label htmlFor="registration">Registration (optional)</Label>
            <Input id="registration" placeholder="AB12 CDE" style={{ textTransform: 'uppercase' }} {...register('registration')} />
          </div>
        </div>
      )}

      <Button type="submit" disabled={!vehicleType} className="w-full" variant="brand" size="lg">Continue →</Button>
    </StepForm>
  )
}
