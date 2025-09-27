"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingBag } from "lucide-react"
import { getProducts, getStockStatus } from "@/lib/shopify-client"
import { useCart } from "@/contexts/cart-context"

interface Product {
  id: string
  title: string
  price: number
  currency: string
  image: string
  imageAlt: string
  description: string
  availableForSale: boolean
  variantId: string
  quantityAvailable?: number
}

export function FeaturedProducts() {
  const [isVisible, setIsVisible] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const { dispatch } = useCart()

  useEffect(() => {
    async function fetchProducts() {
      try {
        console.log("[v0] FeaturedProducts: Starting to fetch products...")
        const shopifyProducts = await getProducts(4) // Get 4 featured products
        console.log("[v0] FeaturedProducts: Received products:", shopifyProducts.length)
        console.log("[v0] FeaturedProducts: First product:", shopifyProducts[0])
        setProducts(shopifyProducts)
      } catch (error) {
        console.error("[v0] FeaturedProducts: Error fetching featured products:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("featured-products")
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  const addToCart = (product: Product) => {
    try {
      if (!product.availableForSale) return

      console.log("[v0] Adding product to cart:", product.title)

      dispatch({
        type: "ADD_ITEM",
        payload: {
          id: product.variantId,
          title: product.title,
          price: `${product.price.toFixed(2)}`,
          image: product.image,
        },
      })
      dispatch({ type: "OPEN_CART" })

      console.log("[v0] Product added to cart successfully")
    } catch (error) {
      console.error("[v0] Error adding product to cart:", error)
    }
  }

  if (loading) {
    return (
      <section id="featured-products" className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Featured Products</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Loading our most loved vegan and cruelty-free beauty essentials...
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="animate-pulse">
                <Card className="bg-card border-border">
                  <CardContent className="p-0">
                    <div className="bg-gray-300 h-64 rounded-t-lg"></div>
                    <div className="p-6">
                      <div className="h-4 bg-gray-300 rounded mb-2"></div>
                      <div className="h-6 bg-gray-300 rounded mb-2"></div>
                      <div className="h-4 bg-gray-300 rounded mb-4"></div>
                      <div className="flex justify-between items-center">
                        <div className="h-6 bg-gray-300 rounded w-16"></div>
                        <div className="h-8 bg-gray-300 rounded w-24"></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="featured-products" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div
            className={`transition-all duration-800 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Featured Products</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Discover our most loved vegan and cruelty-free beauty essentials
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => {
            let stockStatus
            try {
              stockStatus = getStockStatus(product.quantityAvailable || 0, product.availableForSale)
            } catch (error) {
              console.error("[v0] Error getting stock status:", error)
              stockStatus = { status: "unknown", message: "Stock status unavailable", color: "text-muted-foreground" }
            }

            return (
              <div
                key={product.id}
                className={`transition-all duration-800 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-card border-border">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={product.image || "/placeholder.svg?height=300&width=300"}
                        alt={product.imageAlt}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {stockStatus.status === "low-stock" && (
                        <div className="absolute top-3 left-3">
                          <span className="bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                            Low Stock
                          </span>
                        </div>
                      )}
                      {!product.availableForSale && (
                        <div className="absolute top-3 left-3">
                          <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                            Out of Stock
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-foreground mb-2 text-balance">{product.title}</h3>

                      <p className="text-sm text-muted-foreground mb-4 text-balance line-clamp-2">
                        {product.description || "Premium vegan beauty product"}
                      </p>

                      <div className="mb-3">
                        <span className={`text-sm font-medium ${stockStatus.color}`}>{stockStatus.message}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-primary">
                          {product.currency === "USD" ? "$" : ""}
                          {product.price.toFixed(2)}
                        </span>
                        <Button
                          size="sm"
                          className="bg-primary hover:bg-primary/90 text-primary-foreground"
                          onClick={() => addToCart(product)}
                          disabled={!product.availableForSale}
                        >
                          <ShoppingBag className="h-4 w-4 mr-2" />
                          {product.availableForSale ? "Add to Cart" : "Out of Stock"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>

        {products.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No featured products available at the moment.</p>
          </div>
        )}
      </div>
    </section>
  )
}
