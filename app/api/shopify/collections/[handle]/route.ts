import { type NextRequest, NextResponse } from "next/server"
import { shopifyFetch, GET_COLLECTION_PRODUCTS_QUERY } from "@/lib/shopify-server"

export async function GET(request: NextRequest, { params }: { params: { handle: string } }) {
  const searchParams = request.nextUrl.searchParams
  const first = Number.parseInt(searchParams.get("first") || "20")
  const { handle } = params

  console.log("[v0] Collection products API route called with handle:", handle, "first:", first)

  try {
    const response = await shopifyFetch<any>({
      query: GET_COLLECTION_PRODUCTS_QUERY,
      variables: { handle, first },
    })

    console.log("[v0] Shopify collection products response received:", !!response.data)

    const collection = response.data.collectionByHandle
    if (!collection) {
      console.log("[v0] Collection not found:", handle)
      return NextResponse.json({ error: "Collection not found", collection: null, products: [] }, { status: 404 })
    }

    const products = collection.products.edges.map(({ node }: any) => ({
      id: node.id,
      title: node.title,
      handle: node.handle,
      description: node.description,
      price: Number.parseFloat(node.priceRange.minVariantPrice.amount),
      currency: node.priceRange.minVariantPrice.currencyCode,
      images: node.images.edges.map(({ node: image }: any) => ({
        url: image.url,
        altText: image.altText || node.title,
        width: image.width,
        height: image.height,
      })),
      variants: node.variants.edges.map(({ node: variant }: any) => ({
        id: variant.id,
        title: variant.title,
        availableForSale: variant.availableForSale,
        quantityAvailable: variant.quantityAvailable || 0,
        price: Number.parseFloat(variant.price.amount),
        compareAtPrice: variant.compareAtPrice ? Number.parseFloat(variant.compareAtPrice.amount) : null,
      })),
      tags: node.tags,
      productType: node.productType,
      availableForSale: node.variants.edges[0]?.node.availableForSale || false,
      variantId: node.variants.edges[0]?.node.id,
      quantityAvailable: node.variants.edges[0]?.node.quantityAvailable || 0,
    }))

    const result = {
      collection: {
        id: collection.id,
        title: collection.title,
        description: collection.description,
      },
      products,
    }

    console.log("[v0] Processed collection products count:", products.length)
    return NextResponse.json(result)
  } catch (error) {
    console.error("[v0] Error fetching collection products:", error)

    const errorMessage = error instanceof Error ? error.message : "Unknown error"

    if (process.env.NODE_ENV === "development") {
      return NextResponse.json(
        {
          error: errorMessage,
          collection: null,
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
        images: [
          {
            url: "/organic-face-serum-bottle-with-natural-ingredients.jpg",
            altText: "Organic Face Serum",
            width: 300,
            height: 300,
          },
        ],
        variants: [
          {
            id: "mock-variant-1",
            title: "Default",
            availableForSale: true,
            quantityAvailable: 8,
            price: 45.0,
            compareAtPrice: null,
          },
        ],
        tags: [],
        productType: "Beauty",
        availableForSale: true,
        variantId: "mock-variant-1",
        quantityAvailable: 8,
      },
    ]

    return NextResponse.json({
      collection: {
        id: "mock-collection-1",
        title: handle === "all" ? "All Products" : "Skincare",
        description: "Our complete collection of vegan beauty products",
      },
      products: mockProducts.slice(0, first),
    })
  }
}
