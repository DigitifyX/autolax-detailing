import { MapPin } from 'lucide-react'
import Button from '@/components/ui/button'

export default function NoCoverageStep({ postcode, onBack }: { postcode: string; onBack: () => void }) {
  return (
    <div className="mx-auto w-full max-w-2xl px-6 text-center kq-step-in">
      <div className="flex justify-center mb-6">
        <div className="rounded-full bg-[#F59E0B]/20 p-4">
          <MapPin className="h-16 w-16 text-[#1E293B]" />
        </div>
      </div>
      <h2 className="text-2xl font-semibold text-[#1E293B] mb-4">We Don't Cover Your Area Yet</h2>
      <p className="text-lg text-[#1E293B]/60 mb-6">Unfortunately, we don't currently service the <strong>{postcode.toUpperCase()}</strong> area.</p>
      <div className="bg-[#F59E0B]/10 rounded-lg border border-[#F59E0B]/30 p-6 mb-6">
        <h3 className="text-lg font-semibold text-[#1E293B] mb-2">We're Expanding!</h3>
        <p className="text-[#1E293B]/50 text-sm">We're constantly growing our coverage. Register your interest and we'll notify you when we launch in your area.</p>
      </div>
      <Button onClick={onBack} variant="outline" className="w-full">Go Back & Try Another Postcode</Button>
    </div>
  )
}
