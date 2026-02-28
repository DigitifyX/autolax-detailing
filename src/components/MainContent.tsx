import type { ReactNode } from 'react'

export default function MainContent({ children }: { children: ReactNode }) {
  return <main className="flex-1 w-full max-w-[1400px] mx-auto py-6 md:py-10">{children}</main>
}
