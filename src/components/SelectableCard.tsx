import { memo } from 'react'
import type { ReactNode } from 'react'

interface SelectableCardProps {
  label: string
  icon?: ReactNode
  imageSrc?: string
  selected: boolean
  onClick: () => void
  disabled?: boolean
  subtitle?: string
}

const SelectableCard = memo(function SelectableCard({ label, icon, imageSrc, selected, onClick, disabled = false, subtitle }: SelectableCardProps) {
  return (
    <button type="button" onClick={onClick} disabled={disabled}
      className={`kq-selectable group relative flex flex-col items-center justify-center rounded-xl border-2 p-4 md:p-6 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E293B] focus-visible:ring-offset-white disabled:opacity-50 disabled:cursor-not-allowed ${selected ? 'border-[#F59E0B] bg-[#F59E0B]/8 shadow-lg shadow-[#F59E0B]/15 ring-2 ring-[#F59E0B]' : 'border-[#1E293B]/12 bg-white hover:border-[#F59E0B]/50 hover:bg-[#F59E0B]/4 hover:shadow-md'}`}
    >
      {icon && <div className="mb-2 text-3xl md:text-4xl">{icon}</div>}
      {imageSrc && <div className="mb-3 h-16 w-16 md:h-20 md:w-20 flex items-center justify-center"><img src={imageSrc} alt={label} className="h-full w-full object-contain" /></div>}
      <span className={`text-sm md:text-base font-medium text-center ${selected ? 'text-[#1E293B] font-semibold' : 'text-[#1E293B]/70 group-hover:text-[#1E293B]'}`} style={{ fontFamily: "'Poppins', sans-serif" }}>{label}</span>
      {subtitle && <span className={`text-xs mt-0.5 ${selected ? 'text-[#1E293B]/60' : 'text-[#1E293B]/40'}`}>{subtitle}</span>}
      {selected && (
        <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-[#F59E0B] flex items-center justify-center">
          <svg className="h-3 w-3 text-[#1E293B]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
        </div>
      )}
    </button>
  )
})
export default SelectableCard
