import { memo } from 'react'
import type { ReactNode } from 'react'

const InfoNote = memo(function InfoNote({ children, variant = 'info' }: { children: ReactNode; variant?: 'info' | 'warning' | 'success' }) {
  const styles = {
    info: 'bg-[#1E293B]/6 border-[#1E293B] text-[#1E293B]',
    warning: 'bg-[#F59E0B]/10 border-[#F59E0B] text-[#1E293B]',
    success: 'bg-green-50 border-green-400 text-green-800',
  }
  return <div className={`rounded-lg border-l-4 p-4 text-sm ${styles[variant]}`} style={{ fontFamily: "'Poppins', sans-serif" }}>{children}</div>
})
export default InfoNote
