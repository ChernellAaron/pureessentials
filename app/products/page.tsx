import { ShopifyProductGrid } from "@/components/shopify-product-grid"

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Our Products</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover our complete collection of vegan, organic beauty products. From skincare essentials to professional
          waxing supplies, we have everything you need for your beauty routine.
        </p>
      </div>

      <ShopifyProductGrid limit={24} />
    </div>
  )
}
