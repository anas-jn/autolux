import { LuxuryHeader } from "@/components/luxury-header"
import { LuxuryHero } from "@/components/luxury-hero"
import { CarListing } from "@/components/car-listing"
import { CollectionShowcase } from "@/components/collection-showcase"
import { OffersSection } from "@/components/offers-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <LuxuryHeader />
      <section id="accueil">
        <LuxuryHero />
      </section>
      <section id="collections">
        <CollectionShowcase />
      </section>
      <section id="nos-voitures">
        <CarListing />
      </section>
      <section id="offres">
        <OffersSection />
      </section>
      <section id="testimonials">
        <TestimonialsSection />
      </section>
      <section id="contact">
        <ContactSection />
      </section>
      <Footer />
    </div>
  )
}
