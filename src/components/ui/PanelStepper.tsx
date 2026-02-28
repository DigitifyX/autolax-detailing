export default function PanelStepper({ value, onChange, min = 0, max = 30, label }: { value: number; onChange: (v: number) => void; min?: number; max?: number; label?: string }) {
  return (
    <div className="flex items-center gap-3">
      {label && <span className="text-sm font-medium mr-1 text-[#1E293B]/70" style={{ fontFamily: "'Poppins', sans-serif" }}>{label}</span>}
      <div className="inline-flex items-center rounded-lg overflow-hidden border-2 border-[#1E293B]/25 bg-[#1E293B]/5">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} className="w-10 h-10 flex items-center justify-center text-xl font-bold text-[#1E293B] hover:bg-[#1E293B]/10 disabled:text-[#1E293B]/20 disabled:cursor-not-allowed">−</button>
        <div className="w-12 h-10 flex items-center justify-center text-base font-bold text-[#1E293B] border-x border-[#1E293B]/25 bg-white">{value}</div>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} className="w-10 h-10 flex items-center justify-center text-xl font-bold text-[#1E293B] hover:bg-[#1E293B]/10 disabled:text-[#1E293B]/20 disabled:cursor-not-allowed">+</button>
      </div>
    </div>
  )
}
