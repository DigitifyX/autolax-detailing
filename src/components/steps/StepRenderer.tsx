import { useFormStore } from '@/stores/formStore'
import ContactStep from '@/steps/step-0-contact/ContactStep'
import VehicleStep from '@/steps/step-1-vehicle/VehicleStep'
import ConditionStep from '@/steps/step-2-condition/ConditionStep'
import PackageStep from '@/steps/step-3-package/PackageStep'
import ExtrasStep from '@/steps/step-4-extras/ExtrasStep'
import ScheduleStep from '@/steps/step-5-schedule/ScheduleStep'
import ReviewStep from '@/steps/step-6-review/ReviewStep'
import ThankYouStep from '@/steps/thank-you/ThankYouStep'

export default function StepRenderer() {
  const store = useFormStore()

  switch (store.step) {
    case 'contact':
      return (
        <ContactStep
          initialValues={store.contactData}
          onSubmit={(data) => { store.setContactData(data); store.setStep('vehicle') }}
        />
      )

    case 'vehicle':
      return (
        <VehicleStep
          initialValues={store.vehicleData}
          onSubmit={(data) => { store.setVehicleData(data); store.setStep('condition') }}
        />
      )

    case 'condition':
      return (
        <ConditionStep
          initialValues={store.conditionData}
          onSubmit={(data) => { store.setConditionData(data); store.setStep('package') }}
        />
      )

    case 'package':
      return (
        <PackageStep
          initialValues={store.packageData}
          vehicleType={store.vehicleData!.type}
          condition={store.conditionData!.exterior}
          onSubmit={(data) => { store.setPackageData(data); store.setStep('extras') }}
        />
      )

    case 'extras':
      return (
        <ExtrasStep
          initialAddons={store.selectedAddons}
          vehicleType={store.vehicleData!.type}
          packageTier={store.packageData!.tier}
          onSubmit={(addons) => { store.setSelectedAddons(addons); store.setStep('schedule') }}
        />
      )

    case 'schedule':
      return (
        <ScheduleStep
          initialValues={store.scheduleData}
          onSubmit={(data) => { store.setScheduleData(data); store.setStep('review') }}
        />
      )

    case 'review':
      return <ReviewStep onSubmit={() => store.setStep('thankYou')} />

    case 'thankYou':
      return <ThankYouStep onStartNewQuote={() => store.reset()} />

    default:
      return null
  }
}
