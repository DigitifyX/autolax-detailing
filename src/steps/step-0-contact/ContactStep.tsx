import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Input from '@/components/ui/input'
import Label from '@/components/ui/label'
import Select from '@/components/ui/select'
import Button from '@/components/ui/button'
import StepForm from '@/components/form/StepForm'
import type { ContactData } from '@/stores/formStore'
import { sendStepData } from '@/lib/api'

export default function ContactStep({ onSubmit, initialValues }: { onSubmit: (v: ContactData) => void; initialValues?: ContactData | null }) {
  const { register, handleSubmit, formState: { errors, isSubmitting }, watch } = useForm<ContactData & { consent: boolean }>({
    defaultValues: { fullName: initialValues?.fullName || '', phone: initialValues?.phone || '', email: initialValues?.email || '', hearAboutUs: initialValues?.hearAboutUs || '', referralName: initialValues?.referralName || '', consent: false },
    mode: 'onTouched',
  })
  const [isApiLoading, setIsApiLoading] = useState(false)

  const handleFormSubmit = async (values: ContactData & { consent: boolean }) => {
    setIsApiLoading(true)
    try { await sendStepData('contact', values) } catch {} finally { setIsApiLoading(false) }
    const { consent: _, ...contactData } = values
    onSubmit(contactData)
  }

  return (
    <StepForm className="mx-auto w-full max-w-2xl space-y-6 px-6" onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="text-center mb-2">
        <h2 className="text-2xl font-semibold text-[#1E293B]">Let's Get Started</h2>
        <p className="text-sm text-[#1E293B]/50 mt-1">Tell us about yourself so we can prepare your personalised quote</p>
      </div>

      <div className="space-y-4">
        <div className="grid gap-1.5">
          <Label htmlFor="fullName">Full Name*</Label>
          <Input id="fullName" autoComplete="name" placeholder="John Smith" {...register('fullName', { required: 'Full name is required' })} />
          {errors.fullName && <p className="text-xs text-red-500">{errors.fullName.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="phone">Phone*</Label>
            <Input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="07700 900000" {...register('phone', { required: 'Phone is required', minLength: { value: 7, message: 'Phone looks too short' } })} />
            {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="email">Email*</Label>
            <Input id="email" type="email" autoComplete="email" placeholder="john@example.com" {...register('email', { required: 'Email is required', pattern: { value: /[^\s@]+@[^\s@]+\.[^\s@]+/, message: 'Invalid email' } })} />
            {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
          </div>
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="hearAboutUs">How did you hear about us?</Label>
          <Select id="hearAboutUs" {...register('hearAboutUs')}>
            <option value="">Please select</option>
            <option value="Google">Google</option>
            <option value="Instagram">Instagram</option>
            <option value="Facebook">Facebook</option>
            <option value="TikTok">TikTok</option>
            <option value="Word of mouth">Word of mouth</option>
            <option value="Saw our van">Saw our van</option>
            <option value="Referral">Referral</option>
            <option value="Returning customer">Returning customer</option>
          </Select>
        </div>

        {watch('hearAboutUs') === 'Referral' && (
          <div className="grid gap-1.5">
            <Label htmlFor="referralName">Who referred you?</Label>
            <Input id="referralName" placeholder="Referrer's name" {...register('referralName')} />
          </div>
        )}

        <div className="flex items-start gap-3 pt-2">
          <input id="consent" type="checkbox" className="mt-1 h-4 w-4 rounded border-[#1E293B]/15 bg-white text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E293B]" {...register('consent', { required: true })} />
          <label htmlFor="consent" className="text-sm text-[#1E293B]/70">I consent to receiving my quote and service updates from AutoLux Detailing via phone, WhatsApp, SMS or email.</label>
        </div>
        {errors.consent && <p className="text-xs text-red-500">Consent is required to proceed</p>}
      </div>

      <Button type="submit" disabled={isSubmitting || isApiLoading} className="w-full" variant="brand" size="lg">
        {isApiLoading ? 'Sending...' : 'Continue →'}
      </Button>
    </StepForm>
  )
}
