import { Header } from "@/components/header"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { ProductGrid } from "@/components/product-grid"

export default function BundlesPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Beauty Bundles</h1>
          <p className="text-lg text-muted-foreground max-w-2xl text-balance">
            Complete beauty routines at special bundle prices. Save more while getting everything you need.
          </p>
        </div>
        <ProductGrid category="bundles" />
      </div>
      <WhatsAppFloat />
    </main>
  )
}
