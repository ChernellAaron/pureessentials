// Mock data fallback for when Shopify isn't configured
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
  {
    id: "mock-3",
    title: "Vegan Moisturizer",
    handle: "vegan-moisturizer",
    description: "Deeply hydrating vegan moisturizer suitable for all skin types, cruelty-free formula.",
    price: 28.0,
    currency: "USD",
    image: "/vegan-moisturizer-cream-jar-with-natural-packaging.jpg",
    imageAlt: "Vegan Moisturizer",
    availableForSale: true,
    variantId: "mock-variant-3",
    quantityAvailable: 15,
  },
  {
    id: "mock-4",
    title: "Skincare Bundle",
    handle: "skincare-bundle",
    description: "Complete skincare routine with our bestselling vegan and organic products.",
    price: 89.0,
    currency: "USD",
    image: "/skincare-bundle-set-with-multiple-vegan-products.jpg",
    imageAlt: "Skincare Bundle",
    availableForSale: true,
    variantId: "mock-variant-4",
    quantityAvailable: 12,
  },
  {
    id: "mock-5",
    title: "Vitamin C Brightening Serum",
    handle: "vitamin-c-serum",
    description: "Brightening serum with natural vitamin C and hyaluronic acid for glowing skin.",
    price: 42.0,
    currency: "USD",
    image: "/vitamin-c-serum-bottle-organic-skincare-product.jpg",
    imageAlt: "Vitamin C Brightening Serum",
    availableForSale: true,
    variantId: "mock-variant-5",
    quantityAvailable: 6,
  },
  {
    id: "mock-6",
    title: "Professional Wax Warmer",
    handle: "wax-warmer",
    description: "Professional-grade wax warmer for salon-quality hair removal results at home.",
    price: 89.0,
    currency: "USD",
    image: "/professional-wax-warmer-beauty-equipment.jpg",
    imageAlt: "Professional Wax Warmer",
    availableForSale: false,
    variantId: "mock-variant-6",
    quantityAvailable: 0,
  },
]

export async function getProducts(first = 20) {
  try {
    const response = await fetch("/api/shopify/products")
    if (!response.ok) {
      throw new Error("Failed to fetch products")
    }
    const products = await response.json()
    return products.slice(0, first)
  } catch (error) {
    console.error("Error fetching products:", error)
    console.log("[v0] Falling back to mock products")
    return mockProducts.slice(0, first)
  }
}

export async function getCollections(first = 10) {
  try {
    const response = await fetch("/api/shopify/collections")
    if (!response.ok) {
      throw new Error("Failed to fetch collections")
    }
    const collections = await response.json()
    return collections.slice(0, first)
  } catch (error) {
    console.error("Error fetching collections:", error)
    console.log("[v0] Falling back to mock collections")
    return [
      {
        id: "mock-collection-1",
        title: "All Products",
        handle: "all",
        description: "Our complete collection of vegan beauty products",
        image: "/placeholder.svg?height=400&width=400",
        imageAlt: "All Products Collection",
        products: mockProducts,
      },
    ]
  }
}

export async function getProductsByCollection(handle: string, first = 20) {
  try {
    const response = await fetch(`/api/shopify/collections/${handle}?first=${first}`)
    if (!response.ok) {
      throw new Error("Failed to fetch products by collection")
    }
    return await response.json()
  } catch (error) {
    console.error("Error fetching products by collection:", error)
    console.log("[v0] Falling back to mock products by collection")
    return {
      collection: {
        id: "mock-collection-1",
        title: "All Products",
        description: "Our complete collection of vegan beauty products",
      },
      products: mockProducts.map((product) => ({
        ...product,
        images: [{ url: product.image, altText: product.imageAlt, width: 300, height: 300 }],
        variants: [
          {
            id: product.variantId,
            title: "Default",
            availableForSale: product.availableForSale,
            quantityAvailable: product.quantityAvailable || 0,
            price: product.price,
            compareAtPrice: null,
          },
        ],
        tags: [],
        productType: "Beauty",
      })),
    }
  }
}

export async function getProductInventory(productId: string) {
  try {
    const response = await fetch(`/api/shopify/inventory/${productId}`)
    if (!response.ok) {
      throw new Error("Failed to fetch product inventory")
    }
    return await response.json()
  } catch (error) {
    console.error("Error fetching product inventory:", error)
    return []
  }
}

// Utility function to format stock status messages
export function getStockStatus(quantityAvailable: number, availableForSale: boolean) {
  if (!availableForSale) {
    return { status: "out-of-stock", message: "Out of stock", color: "text-red-600" }
  }

  if (quantityAvailable <= 0) {
    return { status: "out-of-stock", message: "Out of stock", color: "text-red-600" }
  }

  if (quantityAvailable <= 5) {
    return {
      status: "low-stock",
      message: `Only ${quantityAvailable} left in stock`,
      color: "text-orange-600",
    }
  }

  if (quantityAvailable <= 10) {
    return {
      status: "limited-stock",
      message: `${quantityAvailable} in stock`,
      color: "text-yellow-600",
    }
  }

  return { status: "in-stock", message: "In stock", color: "text-green-600" }
}
