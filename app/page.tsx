import { Hero } from '@/components/home/hero'
import { WhyChooseUs } from '@/components/home/why-choose-us'
import { ServicesPreview } from '@/components/home/services-preview'
import { HowItWorks } from '@/components/home/how-it-works'
import { PricingSection } from '@/components/home/pricing-section'
import { AudienceSection } from '@/components/home/audience-section'
import { Testimonials } from '@/components/home/testimonials'
import { FAQSection } from '@/components/home/faq-section'
import { CTASection } from '@/components/cta-section'

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <ServicesPreview />
      <HowItWorks />
      <PricingSection />
      <AudienceSection />
      <Testimonials />
      <FAQSection />
      <CTASection />
    </>
  )
}
