import { Hero } from "@/components/hero"
import { WorkSection } from "@/components/work-section"
import { ServicesSection } from "@/components/services-section"
import { AboutSection } from "@/components/about-section"
import { FaqSection } from "@/components/faq-section"
import { ContactSection } from "@/components/contact-section"

export default function Home() {
  return (
    <main className="flex flex-col min-w-full overflow-x-hidden">
      <Hero />
      <WorkSection />
      <ServicesSection />
      <AboutSection />
      <FaqSection />
      <ContactSection />
    </main>
  )
}
