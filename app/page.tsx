import HeroSection from '@/components/hero-section'
import AboutPack from '@/components/about-pack'
import BenefitsSection from '@/components/benefits-section'
import TargetAudience from '@/components/target-audience'
import ContentDetails from '@/components/content-details'
import Testimonials from '@/components/testimonials'
import AuthorBio from '@/components/author-bio'
import PricingSection from '@/components/pricing-section'
import FinalCTA from '@/components/final-cta'

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AboutPack />
      <BenefitsSection />
      <TargetAudience />
      <ContentDetails />
      <Testimonials />
      <AuthorBio />
      <PricingSection />
      <FinalCTA />
    </main>
  )
}
