import { memo } from 'react'
import QuoteHeader from '@/components/QuoteHeader'
import MainContent from '@/components/MainContent'
import StepNavigation from '@/components/steps/StepNavigation'
import StepRenderer from '@/components/steps/StepRenderer'
import Footer from '@/components/Footer'

const App = memo(function App() {
  return (
    <div className="min-h-screen pb-6 w-full bg-white text-[#1E293B] flex flex-col overflow-x-hidden" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <QuoteHeader />
      <StepNavigation />
      <MainContent>
        <StepRenderer />
        <Footer />
      </MainContent>
    </div>
  )
})

export default App
