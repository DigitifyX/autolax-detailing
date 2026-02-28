import type { VehicleType, PackageTier, ConditionLevel, Frequency } from '@/types'

// Base prices: PackageTier × VehicleType
const basePrices: Record<PackageTier, Record<VehicleType, number>> = {
  essential: { hatchback: 35, sedan: 40, suv: 50, van: 55, truck: 60, motorcycle: 20 },
  enhanced:  { hatchback: 65, sedan: 75, suv: 90, van: 100, truck: 110, motorcycle: 40 },
  premium:   { hatchback: 120, sedan: 140, suv: 170, van: 190, truck: 210, motorcycle: 75 },
  ultimate:  { hatchback: 220, sedan: 260, suv: 310, van: 350, truck: 380, motorcycle: 140 },
}

// Condition multipliers
const conditionMultipliers: Record<ConditionLevel, number> = {
  light: 1.0,
  moderate: 1.15,
  heavy: 1.3,
}

// Frequency discounts
const frequencyDiscounts: Record<Frequency, number> = {
  'one-off': 0,
  'monthly': 0.10,
  'fortnightly': 0.15,
}

// Add-on prices by vehicle type
export type AddonKey =
  | 'headlightRestoration'
  | 'alloyWheelRefurb'
  | 'odorRemoval'
  | 'petHairRemoval'
  | 'leatherConditioning'
  | 'fabricProtection'
  | 'ceramicBoost'
  | 'engineBayDetail'
  | 'tarIronRemoval'
  | 'windscreenRepellent'

export interface AddonInfo {
  key: AddonKey
  label: string
  description: string
  prices: Record<VehicleType, number>
  /** Minimum package tier required (inclusive) */
  minPackage?: PackageTier
  /** Excluded from these packages (already included) */
  includedIn?: PackageTier[]
}

export const addons: AddonInfo[] = [
  { key: 'headlightRestoration', label: 'Headlight Restoration', description: 'UV-damaged lens polishing & sealant', prices: { hatchback: 30, sedan: 30, suv: 35, van: 35, truck: 40, motorcycle: 20 } },
  { key: 'alloyWheelRefurb', label: 'Alloy Wheel Deep Clean', description: 'Acid-free wheel decontamination per set', prices: { hatchback: 25, sedan: 25, suv: 30, van: 30, truck: 35, motorcycle: 15 } },
  { key: 'odorRemoval', label: 'Ozone Odor Treatment', description: 'Professional ozone generator treatment', prices: { hatchback: 40, sedan: 40, suv: 45, van: 50, truck: 50, motorcycle: 0 } },
  { key: 'petHairRemoval', label: 'Pet Hair Removal', description: 'Specialist extraction & lint treatment', prices: { hatchback: 30, sedan: 35, suv: 40, van: 45, truck: 45, motorcycle: 0 } },
  { key: 'leatherConditioning', label: 'Leather Conditioning', description: 'Deep clean, condition & UV protect', prices: { hatchback: 35, sedan: 40, suv: 45, van: 50, truck: 50, motorcycle: 25 }, includedIn: ['ultimate'] },
  { key: 'fabricProtection', label: 'Fabric Scotchguard', description: 'Stain-resistant fabric coating', prices: { hatchback: 40, sedan: 45, suv: 50, van: 55, truck: 55, motorcycle: 0 } },
  { key: 'ceramicBoost', label: 'Ceramic Boost Spray', description: 'SiO2 hydrophobic layer (3-month protection)', prices: { hatchback: 45, sedan: 50, suv: 55, van: 60, truck: 60, motorcycle: 30 }, includedIn: ['ultimate'] },
  { key: 'engineBayDetail', label: 'Engine Bay Detail', description: 'Degrease, dress & protect', prices: { hatchback: 35, sedan: 40, suv: 45, van: 50, truck: 50, motorcycle: 25 }, includedIn: ['premium', 'ultimate'] },
  { key: 'tarIronRemoval', label: 'Tar & Iron Decontamination', description: 'Chemical decontamination of paintwork', prices: { hatchback: 25, sedan: 30, suv: 30, van: 35, truck: 35, motorcycle: 15 }, includedIn: ['premium', 'ultimate'] },
  { key: 'windscreenRepellent', label: 'Rain Repellent Coating', description: 'Hydrophobic windscreen treatment', prices: { hatchback: 15, sedan: 15, suv: 18, van: 18, truck: 20, motorcycle: 10 } },
]

// Package feature matrix
export interface PackageFeature {
  label: string
  essential: boolean | string
  enhanced: boolean | string
  premium: boolean | string
  ultimate: boolean | string
}

export const packageFeatures: PackageFeature[] = [
  { label: 'Hand Wash & Dry', essential: true, enhanced: true, premium: true, ultimate: true },
  { label: 'Wheel & Tyre Clean', essential: true, enhanced: true, premium: true, ultimate: true },
  { label: 'Interior Vacuum', essential: 'Basic', enhanced: true, premium: true, ultimate: true },
  { label: 'Dashboard & Console Wipe', essential: false, enhanced: true, premium: true, ultimate: true },
  { label: 'Door Shuts & Sills', essential: false, enhanced: true, premium: true, ultimate: true },
  { label: 'Glass Polish (In & Out)', essential: false, enhanced: true, premium: true, ultimate: true },
  { label: 'Clay Bar Treatment', essential: false, enhanced: false, premium: true, ultimate: true },
  { label: 'Machine Polish', essential: false, enhanced: false, premium: '1-Stage', ultimate: '2-Stage' },
  { label: 'Engine Bay Detail', essential: false, enhanced: false, premium: true, ultimate: true },
  { label: 'Leather/Fabric Treatment', essential: false, enhanced: false, premium: false, ultimate: true },
  { label: 'Ceramic Coating', essential: false, enhanced: false, premium: false, ultimate: true },
  { label: 'Paint Protection Film Edges', essential: false, enhanced: false, premium: false, ultimate: true },
]

export const packageLabels: Record<PackageTier, { name: string; tagline: string }> = {
  essential: { name: 'Essential', tagline: 'Fresh & Clean' },
  enhanced: { name: 'Enhanced', tagline: 'Inside & Out' },
  premium: { name: 'Premium', tagline: 'Show-Ready' },
  ultimate: { name: 'Ultimate', tagline: 'Concours Detail' },
}

export const vehicleLabels: Record<VehicleType, string> = {
  hatchback: 'Hatchback',
  sedan: 'Sedan / Saloon',
  suv: 'SUV / Crossover',
  van: 'Van / MPV',
  truck: 'Pickup / Truck',
  motorcycle: 'Motorcycle',
}

export const conditionLabels: Record<ConditionLevel, { name: string; description: string }> = {
  light: { name: 'Light', description: 'Regular maintenance wash, minor dust & dirt' },
  moderate: { name: 'Moderate', description: 'Visible grime, mud splash, light stains' },
  heavy: { name: 'Heavy', description: 'Heavy soiling, tree sap, neglected for months' },
}

// Calculate price
export function calculateBasePrice(vehicle: VehicleType, pkg: PackageTier, condition: ConditionLevel): number {
  const base = basePrices[pkg][vehicle]
  const multiplier = conditionMultipliers[condition]
  return Math.round(base * multiplier)
}

export function calculateFrequencyPrice(basePrice: number, frequency: Frequency): number {
  const discount = frequencyDiscounts[frequency]
  return Math.round(basePrice * (1 - discount))
}

export function getAddonPrice(addonKey: AddonKey, vehicle: VehicleType): number {
  const addon = addons.find(a => a.key === addonKey)
  return addon ? addon.prices[vehicle] : 0
}

export function isAddonAvailable(addonKey: AddonKey, pkg: PackageTier, vehicle: VehicleType): boolean {
  const addon = addons.find(a => a.key === addonKey)
  if (!addon) return false
  // Hide if price is 0 for this vehicle (e.g., motorcycle can't have pet hair removal)
  if (addon.prices[vehicle] === 0) return false
  // Hide if already included in the selected package
  if (addon.includedIn?.includes(pkg)) return false
  return true
}

export function calculateTotal(
  vehicle: VehicleType,
  pkg: PackageTier,
  condition: ConditionLevel,
  frequency: Frequency,
  selectedAddons: AddonKey[]
): { basePrice: number; frequencyPrice: number; addonsTotal: number; firstCleanTotal: number; recurringTotal: number } {
  const basePrice = calculateBasePrice(vehicle, pkg, condition)
  const frequencyPrice = calculateFrequencyPrice(basePrice, frequency)
  const addonsTotal = selectedAddons.reduce((sum, key) => sum + getAddonPrice(key, vehicle), 0)

  return {
    basePrice,
    frequencyPrice,
    addonsTotal,
    firstCleanTotal: basePrice + addonsTotal,
    recurringTotal: frequency === 'one-off' ? 0 : frequencyPrice,
  }
}

export default {
  basePrices,
  conditionMultipliers,
  frequencyDiscounts,
  addons,
  packageFeatures,
  packageLabels,
  vehicleLabels,
  conditionLabels,
}
