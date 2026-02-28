import { create } from 'zustand'
import type { VehicleType, ConditionLevel, PackageTier, Frequency } from '@/types'
import type { AddonKey } from '@/lib/costing'

export type Step =
  | 'contact'
  | 'vehicle'
  | 'condition'
  | 'package'
  | 'extras'
  | 'schedule'
  | 'review'
  | 'thankYou'
  | 'noCoverage'

export interface ContactData {
  fullName: string
  phone: string
  email: string
  hearAboutUs?: string
  referralName?: string
}

export interface VehicleData {
  type: VehicleType
  make: string
  model: string
  year: string
  colour: string
  registration?: string
}

export interface ConditionData {
  exterior: ConditionLevel
  interior: ConditionLevel
}

export interface PackageData {
  tier: PackageTier
  frequency: Frequency
}

export interface ScheduleData {
  preferredDate: string
  timeSlot: string
  address1: string
  city: string
  postcode: string
  parkingNotes?: string
}

interface FormState {
  step: Step
  contactData: ContactData | null
  vehicleData: VehicleData | null
  conditionData: ConditionData | null
  packageData: PackageData | null
  selectedAddons: AddonKey[]
  scheduleData: ScheduleData | null

  setStep: (step: Step) => void
  setContactData: (data: ContactData) => void
  setVehicleData: (data: VehicleData) => void
  setConditionData: (data: ConditionData) => void
  setPackageData: (data: PackageData) => void
  setSelectedAddons: (addons: AddonKey[]) => void
  setScheduleData: (data: ScheduleData) => void
  goBack: () => void
  reset: () => void
}

export const useFormStore = create<FormState>((set, get) => ({
  step: 'contact',
  contactData: null,
  vehicleData: null,
  conditionData: null,
  packageData: null,
  selectedAddons: [],
  scheduleData: null,

  setStep: (step) => set({ step }),
  setContactData: (data) => set({ contactData: data }),
  setVehicleData: (data) => set({ vehicleData: data }),
  setConditionData: (data) => set({ conditionData: data }),
  setPackageData: (data) => set({ packageData: data }),
  setSelectedAddons: (addons) => set({ selectedAddons: addons }),
  setScheduleData: (data) => set({ scheduleData: data }),

  goBack: () => {
    const { step } = get()
    const map: Partial<Record<Step, Step>> = {
      vehicle: 'contact',
      condition: 'vehicle',
      package: 'condition',
      extras: 'package',
      schedule: 'extras',
      review: 'schedule',
      noCoverage: 'schedule',
    }
    const prev = map[step]
    if (prev) set({ step: prev })
  },

  reset: () => set({
    step: 'contact',
    contactData: null,
    vehicleData: null,
    conditionData: null,
    packageData: null,
    selectedAddons: [],
    scheduleData: null,
  }),
}))
