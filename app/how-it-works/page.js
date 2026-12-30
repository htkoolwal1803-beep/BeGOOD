import { pageMetadata } from '@/lib/seo'
export const metadata = pageMetadata("How A-Bar Works: L-Theanine & Magnesium | BeGood", "What L-Theanine, magnesium glycinate and chicory root are, why they are in A-Bar, and what the research does not show.", "/how-it-works")
import HowItWorksSection from '@/components/HowItWorksSection'



export default function HowItWorksPage() {
  return (
    <div className="min-h-screen">
      <HowItWorksSection />
    </div>
  )
}

