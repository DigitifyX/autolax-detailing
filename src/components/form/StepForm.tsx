import type { FormHTMLAttributes, ReactNode } from 'react'

export default function StepForm({ children, className = '', ...props }: FormHTMLAttributes<HTMLFormElement> & { children: ReactNode }) {
  return <form className={`kq-step-in ${className}`} {...props}>{children}</form>
}
