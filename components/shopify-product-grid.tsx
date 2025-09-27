"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Heart } from "lucide-react"
import { getProducts, getStockStatus } from "@/lib/shopify-client"

interface Product {
  id: string
  title: string
  handle: string
  description: string
  price: number
  currency: string
  image: string
  imageAlt: string
  availableForSale: boolean
  variantId: string
  quantityAvailable?: number
}

interface ShopifyProductGridProps {
  limit?: number
  className?: string
}

export function ShopifyProductGrid({ limit = 12, className = "" }: ShopifyProductGridProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set())
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    async function fetchProducts() {
      try {
        console.log("[v0] ShopifyProductGrid: Fetching products...")
        const fetchedProducts = await getProducts(limit)
        console.log("[v0] ShopifyProductGrid: Received products:", fetchedProducts.length)
        setProducts(fetchedProducts)
      } catch (err) {
        console.error("[v0] ShopifyProductGrid: Error fetching products:", err)
        setError("Failed to load products")
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [limit])

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const productId = entry.target.getAttribute("data-product-id")
            if (productId) {
              setVisibleItems((prev) => new Set([...prev, productId]))
            }
          }
        })
      },
      { threshold: 0.1, rootMargin: "50px" },
    )

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [])

  const setProductRef = (element: HTMLDivElement | null, productId: string) => {
    if (element && observerRef.current) {
      element.setAttribute("data-product-id", productId)
      observerRef.current.observe(element)
    }
  }

  const handleAddToCart = (product: Product) => {
    console.log("[v0] Adding to cart:", product.title)
    // TODO: Implement cart functionality
    alert(`Added ${product.title} to cart!`)
  }

  const handleToggleFavorite = (product: Product) => {
    console.log("[v0] Toggling favorite:", product.title)
    // TODO: Implement favorites functionality
  }

  if (loading) {
    return (
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ${className}`}>
        {Array.from({ length: limit }).map((_, i) => (
          <Card key={i} className="animate-pulse" style={{ animationDelay: `${i * 100}ms` }}>
            <CardHeader>
              <div className="aspect-square bg-muted rounded-lg animate-pulse" />
            </CardHeader>
            <CardContent>
              <div className="h-4 bg-muted rounded mb-2 animate-pulse" />
              <div className="h-3 bg-muted rounded w-2/3 animate-pulse" />
            </CardContent>
            <CardFooter>
              <div className="h-10 bg-muted rounded w-full animate-pulse" />
            </CardFooter>
          </Card>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">{error}</p>
        <Button onClick={() => window.location.reload()} variant="outline" className="mt-4">
          Try Again
        </Button>
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No products found</p>
      </div>
    )
  }

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ${className}`}>
      {products.map((product, index) => {
        const stockStatus = getStockStatus(product.quantityAvailable || 0, product.availableForSale)
        const isVisible = visibleItems.has(product.id)

        return (
          <div
            key={product.id}
            ref={(el) => setProductRef(el, product.id)}
            className={`transform transition-all duration-700 ease-out ${
              isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
            }`}
            style={{
              transitionDelay: `${index * 100}ms`,
              willChange: "transform, opacity",
            }}
          >
            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 transform-gpu">
              <CardHeader className="p-0">
                <div className="relative aspect-square overflow-hidden rounded-t-lg">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.imageAlt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-2 right-2 bg-white/80 hover:bg-white transform hover:scale-110 transition-all duration-300 opacity-0 group-hover:opacity-100"
                    onClick={() => handleToggleFavorite(product)}
                  >
                    <Heart className="h-4 w-4 transition-colors duration-300 hover:text-red-500" />
                  </Button>

                  {stockStatus.status === "low-stock" && (
                    <Badge className="absolute top-2 left-2 bg-orange-500 text-white animate-pulse">Low Stock</Badge>
                  )}
                  {stockStatus.status === "out-of-stock" && (
                    <Badge className="absolute top-2 left-2 bg-red-500 text-white">Sold Out</Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent className="p-4">
                <CardTitle className="text-lg font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300">
                  {product.title}
                </CardTitle>
                <p className="text-muted-foreground text-sm mb-3 line-clamp-2 transition-colors duration-300">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-2xl font-bold text-primary group-hover:scale-105 transition-transform duration-300 origin-left">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-xs text-muted-foreground">{product.currency}</span>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs font-medium ${stockStatus.color} transition-colors duration-300`}>
                      {stockStatus.message}
                    </p>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-4 pt-0">
                <Button
                  className="w-full transform hover:scale-105 active:scale-95 transition-all duration-300 hover:shadow-lg"
                  onClick={() => handleAddToCart(product)}
                  disabled={!product.availableForSale}
                  variant={product.availableForSale ? "default" : "secondary"}
                >
                  <ShoppingCart className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                  {product.availableForSale ? "Add to Cart" : "Out of Stock"}
                </Button>
              </CardFooter>
            </Card>
          </div>
        )
      })}
    </div>
  )
}
