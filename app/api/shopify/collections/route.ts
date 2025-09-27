import { type NextRequest, NextResponse } from "next/server"
import { shopifyFetch, GET_COLLECTIONS_QUERY } from "@/lib/shopify-server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const first = Number.parseInt(searchParams.get("first") || "10")

  console.log("[v0] Collections API route called with first:", first)

  try {
    const response = await shopifyFetch<any>({
      query: GET_COLLECTIONS_QUERY,
      variables: { first },
    })

    console.log("[v0] Shopify collections response received:", !!response.data)

    const collections = response.data.collections.edges.map(({ node }: any) => ({
      id: node.id,
      title: node.title,
      handle: node.handle,
      description: node.description,
      image: node.image?.url || "/placeholder.svg?height=400&width=400",
      imageAlt: node.image?.altText || node.title,
    }))

    console.log("[v0] Processed collections count:", collections.length)
    return NextResponse.json(collections)
  } catch (error) {
    console.error("[v0] Error fetching collections:", error)

    const errorMessage = error instanceof Error ? error.message : "Unknown error"

    if (process.env.NODE_ENV === "development") {
      return NextResponse.json(
        {
          error: errorMessage,
          collections: [],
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
    const mockCollections = [
      {
        id: "mock-collection-1",
        title: "All Products",
        handle: "all",
        description: "Our complete collection of vegan beauty products",
        image: "/placeholder.svg?height=400&width=400",
        imageAlt: "All Products Collection",
      },
      {
        id: "mock-collection-2",
        title: "Skincare",
        handle: "skincare",
        description: "Premium skincare products for all skin types",
        image: "/placeholder.svg?height=400&width=400",
        imageAlt: "Skincare Collection",
      },
    ]

    return NextResponse.json(mockCollections.slice(0, first))
  }
}
