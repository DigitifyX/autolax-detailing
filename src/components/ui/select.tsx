import { forwardRef } from 'react'
import type { SelectHTMLAttributes } from 'react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> { error?: boolean }

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className = '', error, children, ...props }, ref) => (
    <select
      ref={ref}
      className={`w-full rounded-lg border bg-[#1E293B]/3 px-4 py-3 text-[#1E293B] text-base transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#1E293B] focus:border-transparent focus:bg-[#1E293B]/5 disabled:opacity-50 disabled:cursor-not-allowed appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%231E293B' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")] bg-[length:1.5em_1.5em] bg-[right_0.5rem_center] bg-no-repeat pr-10 ${error ? 'border-red-500 focus:ring-red-500' : 'border-[#1E293B]/15 hover:border-[#1E293B]/50'} ${className}`}
      style={{ fontFamily: "'Poppins', sans-serif" }}
      {...props}
    >{children}</select>
  )
)
Select.displayName = 'Select'
export default Select
