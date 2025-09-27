"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingBag, Heart } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { getProductsByCollection, getStockStatus } from "@/lib/shopify"

interface Product {
  id: string
  title: string
  handle: string
  description: string
  price: number
  compareAtPrice?: number | null
  currency: string
  images: Array<{
    url: string
    altText: string
    width: number
    height: number
  }>
  variants: Array<{
    id: string
    title: string
    availableForSale: boolean
    quantityAvailable: number
    price: number
    compareAtPrice?: number | null
  }>
  tags: string[]
  productType: string
}

interface ProductGridProps {
  category?: string
}

export function ProductGrid({ category }: ProductGridProps) {
  const [favorites, setFavorites] = useState<string[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [collectionTitle, setCollectionTitle] = useState<string>("")
  const { dispatch } = useCart()

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true)
      try {
        if (category) {
          const { collection, products: collectionProducts } = await getProductsByCollection(category, 20)
          setProducts(collectionProducts)
          setCollectionTitle(collection?.title || "")
        } else {
          // If no category, we could fetch all products or featured products
          const { products: allProducts } = await getProductsByCollection("all", 20)
          setProducts(allProducts)
        }
      } catch (error) {
        console.error("Error fetching products:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [category])

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  const addToCart = (product: Product) => {
    const availableVariant = product.variants.find((v) => v.availableForSale)
    if (!availableVariant) return

    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: availableVariant.id,
        title: product.title,
        price: `${product.currency === "USD" ? "$" : ""}${availableVariant.price.toFixed(2)}`,
        image: product.images[0]?.url || "/placeholder.svg?height=300&width=300",
      },
    })
    dispatch({ type: "OPEN_CART" })
  }

  if (loading) {
    return (
      <div className="space-y-6">
        {collectionTitle && (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground">{collectionTitle}</h2>
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, index) => (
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
    )
  }

  return (
    <div className="space-y-6">
      {collectionTitle && (
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground">{collectionTitle}</h2>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => {
          const mainVariant = product.variants[0]
          const availableVariant = product.variants.find((v) => v.availableForSale) || mainVariant
          const isOnSale = availableVariant?.compareAtPrice && availableVariant.compareAtPrice > availableVariant.price
          const isNew = product.tags.includes("new") || product.tags.includes("New")

          const stockStatus = getStockStatus(
            availableVariant?.quantityAvailable || 0,
            availableVariant?.availableForSale || false,
          )

          return (
            <Card
              key={product.id}
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-card border-border"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={product.images[0]?.url || "/placeholder.svg?height=300&width=300"}
                    alt={product.images[0]?.altText || product.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {isNew && (
                      <span className="bg-primary text-primary-foreground text-xs font-semibold px-2 py-1 rounded-full">
                        New
                      </span>
                    )}
                    {isOnSale && (
                      <span className="bg-destructive text-destructive-foreground text-xs font-semibold px-2 py-1 rounded-full">
                        Sale
                      </span>
                    )}
                    {stockStatus.status === "low-stock" && (
                      <span className="bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                        Low Stock
                      </span>
                    )}
                    {!availableVariant?.availableForSale && (
                      <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                        Out of Stock
                      </span>
                    )}
                  </div>

                  {/* Favorite button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-3 right-3 bg-white/80 hover:bg-white"
                    onClick={() => toggleFavorite(product.id)}
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        favorites.includes(product.id) ? "text-red-500 fill-current" : "text-gray-600"
                      }`}
                    />
                  </Button>

                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-primary">
                        {product.currency === "USD" ? "$" : ""}
                        {availableVariant?.price.toFixed(2)}
                      </span>
                      {isOnSale && availableVariant?.compareAtPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {product.currency === "USD" ? "$" : ""}
                          {availableVariant.compareAtPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <Button
                      size="sm"
                      className="bg-primary hover:bg-primary/90 text-primary-foreground"
                      onClick={() => addToCart(product)}
                      disabled={!availableVariant?.availableForSale}
                    >
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      {availableVariant?.availableForSale ? "Add to Cart" : "Out of Stock"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {products.length === 0 && !loading && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No products available in this category.</p>
        </div>
      )}
    </div>
  )
}
