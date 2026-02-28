import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-[#1E293B] text-white hover:bg-[#0F172A] hover:shadow-lg hover:shadow-[#1E293B]/20 focus-visible:ring-[#1E293B]",
        destructive: "bg-red-500 text-white hover:bg-red-600 focus-visible:ring-red-500",
        outline: "border-2 border-[#1E293B] bg-transparent text-[#1E293B] hover:bg-[#1E293B] hover:text-white focus-visible:ring-[#1E293B]",
        secondary: "bg-[#F59E0B] text-[#1E293B] font-bold hover:bg-[#D97706] focus-visible:ring-[#F59E0B]",
        ghost: "text-[#1E293B] hover:bg-[#1E293B]/8",
        link: "text-[#1E293B] underline-offset-4 hover:underline",
        brand: "bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-[#1E293B] font-bold hover:shadow-lg hover:shadow-[#F59E0B]/30 focus-visible:ring-[#F59E0B]",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 rounded-md px-4 text-xs",
        lg: "h-12 rounded-lg px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button className={cn(buttonVariants({ variant, size, className }))} ref={ref} style={{ fontFamily: "'Poppins', sans-serif" }} {...props} />
  )
)
Button.displayName = "Button"
export default Button
export { buttonVariants }
