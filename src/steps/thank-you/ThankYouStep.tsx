import { CheckCircle, Calendar, MessageSquare, Star } from 'lucide-react'
import Button from '@/components/ui/button'

export default function ThankYouStep({ onStartNewQuote }: { onStartNewQuote: () => void }) {
  return (
    <div className="mx-auto w-full max-w-2xl px-6 text-center kq-step-in">
      <div className="flex justify-center mb-6">
        <div className="rounded-full bg-[#F59E0B]/20 p-5">
          <CheckCircle className="h-16 w-16 text-[#F59E0B]" />
        </div>
      </div>
      
      <h2 className="text-2xl md:text-3xl font-bold text-[#1E293B] mb-3">Booking Confirmed! 🎉</h2>
      <p className="text-lg text-[#1E293B]/60 mb-8">Thank you for choosing AutoLux Detailing. Your vehicle is in expert hands.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {[
          { icon: <MessageSquare className="h-6 w-6" />, title: 'Confirmation', desc: "You'll receive a confirmation via SMS & email shortly" },
          { icon: <Calendar className="h-6 w-6" />, title: 'Day Before', desc: "We'll send you a reminder the day before your appointment" },
          { icon: <Star className="h-6 w-6" />, title: 'On The Day', desc: 'Our detailer will arrive at your chosen time with all equipment' },
        ].map(item => (
          <div key={item.title} className="rounded-xl bg-[#1E293B]/4 p-4">
            <div className="text-[#F59E0B] flex justify-center mb-2">{item.icon}</div>
            <h4 className="font-semibold text-sm text-[#1E293B] mb-1">{item.title}</h4>
            <p className="text-xs text-[#1E293B]/50">{item.desc}</p>
          </div>
        ))}
      </div>

      <Button onClick={onStartNewQuote} variant="outline" className="w-full md:w-auto">Book Another Vehicle</Button>
    </div>
  )
}
