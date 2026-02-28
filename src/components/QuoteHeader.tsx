import { memo } from 'react'

const QuoteHeader = memo(function QuoteHeader() {
  return (
    <header className="w-full bg-[#1E293B] py-5 md:py-6 shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 md:px-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-[#F59E0B] flex items-center justify-center">
            <span className="text-xl md:text-2xl">✨</span>
          </div>
          <div>
            <h1 className="!text-white !text-xl md:!text-2xl font-bold tracking-tight !m-0 !leading-tight" style={{ fontFamily: "'Poppins', sans-serif", fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)' }}>
              Auto<span className="text-[#F59E0B]">Lux</span> Detailing
            </h1>
            <p className="text-white/50 text-xs md:text-sm font-light tracking-widest uppercase">Premium Car Care</p>
          </div>
        </div>
      </div>
    </header>
  )
})
export default QuoteHeader
