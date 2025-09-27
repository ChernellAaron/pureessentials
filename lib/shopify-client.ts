export async function getProducts(limit = 20) {
  try {
    const response = await fetch(`/api/shopify/products?limit=${limit}`)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const data = await response.json()
    return data.products
  } catch (error) {
    console.error("Error fetching products:", error)
    // Return empty array on error - API route handles fallback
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
