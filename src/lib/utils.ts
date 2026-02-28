import { type ClassValue, clsx } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

export function sanitizePostcode(postcode: string): string {
  return postcode.replace(/\s+/g, '').toUpperCase()
}

export function formatPrice(price: number): string {
  return `£${price.toFixed(0)}`
}

export function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  if (digits.length === 11 && digits.startsWith('0')) {
    return `${digits.slice(0, 5)} ${digits.slice(5)}`
  }
  return phone
}
