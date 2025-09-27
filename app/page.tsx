import { HeroSection } from "@/components/hero-section"
import { FeaturedProducts } from "@/components/featured-products"
import { CategoriesSection } from "@/components/categories-section"
import { ReviewsSection } from "@/components/reviews-section"
import { SocialProof } from "@/components/social-proof"
import { LoyaltyProgram } from "@/components/loyalty-program"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturedProducts />
      <CategoriesSection />
      <SocialProof />
      <ReviewsSection />
      <LoyaltyProgram />
      <div className="container mx-auto px-4 py-16">
        <NewsletterSignup />
      </div>
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
