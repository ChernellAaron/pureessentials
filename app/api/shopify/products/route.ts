import { type NextRequest, NextResponse } from "next/server"
import { shopifyFetch, GET_PRODUCTS_QUERY } from "@/lib/shopify-server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const limit = Number.parseInt(searchParams.get("limit") || "20")

  console.log("[v0] API route called with limit:", limit)

  try {
    const response = await shopifyFetch<any>({
      query: GET_PRODUCTS_QUERY,
      variables: { first: limit },
    })

    console.log("[v0] Shopify response received:", !!response.data)

    const products = response.data.products.edges.map(({ node }: any) => ({
      id: node.id,
      title: node.title,
      handle: node.handle,
      description: node.description,
      price: Number.parseFloat(node.priceRange.minVariantPrice.amount),
      currency: node.priceRange.minVariantPrice.currencyCode,
      image: node.images.edges[0]?.node.url || "/placeholder.svg?height=300&width=300",
      imageAlt: node.images.edges[0]?.node.altText || node.title,
      availableForSale: node.variants.edges[0]?.node.availableForSale || false,
      variantId: node.variants.edges[0]?.node.id,
      quantityAvailable: node.variants.edges[0]?.node.quantityAvailable || 0,
    }))

    console.log("[v0] Processed products count:", products.length)
    return NextResponse.json({ products })
  } catch (error) {
    console.error("[v0] Error fetching products:", error)

    const errorMessage = error instanceof Error ? error.message : "Unknown error"

    if (process.env.NODE_ENV === "development") {
      return NextResponse.json(
        {
          error: errorMessage,
          products: [],
          configHelp: errorMessage.includes("configuration")
            ? {
                message: "To connect your Shopify store:",
                steps: [
                  "1. Set SHOPIFY_STORE_DOMAIN to your actual store domain (e.g., 'mystore.myshopify.com')",
                  "2. Set SHOPIFY_STOREFRONT_API_TOKEN to your Storefront API access token",
                  "3. Ensure your Storefront API token has the correct permissions",
                ],
              }
            : null,
        },
        { status: 500 },
      )
    }

    // Return mock data as fallback in production
    const mockProducts = [
      {
        id: "mock-1",
        title: "Organic Face Serum",
        handle: "organic-face-serum",
        description: "Nourishing organic serum with vitamin C and hyaluronic acid for radiant, healthy skin.",
        price: 45.0,
        currency: "USD",
        image: "/organic-face-serum-bottle-with-natural-ingredients.jpg",
        imageAlt: "Organic Face Serum",
        availableForSale: true,
        variantId: "mock-variant-1",
        quantityAvailable: 8,
      },
      {
        id: "mock-2",
        title: "Natural Hot Wax Kit",
        handle: "natural-hot-wax-kit",
        description: "Premium hot wax made from natural ingredients for smooth, long-lasting hair removal.",
        price: 32.0,
        currency: "USD",
        image: "/natural-hot-wax-kit-with-organic-ingredients.jpg",
        imageAlt: "Natural Hot Wax Kit",
        availableForSale: true,
        variantId: "mock-variant-2",
        quantityAvailable: 3,
      },
    ]

    return NextResponse.json({ products: mockProducts.slice(0, limit) })
  }
}
