import { Header } from "@/components/header"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { ProductGrid } from "@/components/product-grid"

export default function SkincarePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Skincare Collection</h1>
          <p className="text-lg text-muted-foreground max-w-2xl text-balance">
            Discover our complete range of organic, vegan skincare products designed to nourish and protect your skin
            naturally.
          </p>
        </div>
        <ProductGrid category="skincare" />
      </div>
      <WhatsAppFloat />
    </main>
  )
}
