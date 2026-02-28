import { forwardRef } from 'react'
import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> { error?: boolean }

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', error, style, ...props }, ref) => (
    <input
      ref={ref}
      className={`w-full rounded-lg border bg-[#1E293B]/3 px-4 py-3 text-[#1E293B] text-base placeholder:text-[#1E293B]/40 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#1E293B] focus:border-transparent focus:bg-[#1E293B]/5 disabled:opacity-50 disabled:cursor-not-allowed ${error ? 'border-red-500 focus:ring-red-500' : 'border-[#1E293B]/15 hover:border-[#1E293B]/50'} ${className}`}
      style={{ colorScheme: 'light', fontFamily: "'Poppins', sans-serif", color: '#1E293B', WebkitTextFillColor: '#1E293B', caretColor: '#1E293B', ...style }}
      {...props}
    />
  )
)
Input.displayName = 'Input'
export default Input
