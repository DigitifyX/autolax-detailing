import { memo } from 'react'

const Chip = memo(function Chip({ label, selected, onClick, disabled = false }: { label: string; selected: boolean; onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled}
      className={`inline-flex items-center justify-center min-w-[60px] px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E293B] focus-visible:ring-offset-white disabled:opacity-50 disabled:cursor-not-allowed ${selected ? 'bg-[#1E293B] text-white shadow-md' : 'bg-white text-[#1E293B] border border-[#1E293B]/15 hover:border-[#1E293B]/50 hover:bg-[#1E293B]/5 hover:shadow-sm'}`}
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >{label}</button>
  )
})
export default Chip
