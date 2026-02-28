import { forwardRef } from 'react'
import type { LabelHTMLAttributes } from 'react'

const Label = forwardRef<HTMLLabelElement, LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className = '', children, ...props }, ref) => (
    <label ref={ref} className={`text-sm font-medium text-[#1E293B]/80 ${className}`} style={{ fontFamily: "'Poppins', sans-serif" }} {...props}>{children}</label>
  )
)
Label.displayName = 'Label'
export default Label
