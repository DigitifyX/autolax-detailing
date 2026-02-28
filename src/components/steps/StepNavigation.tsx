import { useFormStore } from '@/stores/formStore'
import StepsBar from '@/components/StepsBar'

const stepToBar: Record<string, string> = {
  contact: 'contact',
  vehicle: 'vehicle',
  condition: 'condition',
  package: 'package',
  extras: 'extras',
  schedule: 'schedule',
  review: 'review',
  noCoverage: 'schedule',
}

export default function StepNavigation() {
  const { step, goBack } = useFormStore()

  if (step === 'thankYou') return null

  const barStep = (stepToBar[step] || 'contact') as any

  return <StepsBar current={barStep} onBack={step !== 'contact' ? goBack : undefined} />
}
