"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

interface Category {
  id: string
  title: string
  description: string
  image: string
  href: string
  productCount: number
}

const categories: Category[] = [
  {
    id: "skincare",
    title: "Skincare",
    description: "Nourish your skin with our organic, vegan skincare collection",
    image: "/organic-skincare-products-collection-natural-beauty.jpg",
    href: "/categories/skincare",
    productCount: 24,
  },
  {
    id: "hot-wax",
    title: "Hot Wax",
    description: "Premium natural hot wax for smooth, long-lasting results",
    image: "/natural-hot-wax-collection-professional-beauty-tools.jpg",
    href: "/categories/hot-wax",
    productCount: 12,
  },
  {
    id: "bundles",
    title: "Bundles",
    description: "Complete beauty routines at special bundle prices",
    image: "/beauty-bundle-sets-vegan-skincare-collection.jpg",
    href: "/categories/bundles",
    productCount: 8,
  },
]

export function CategoriesSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("categories")
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="categories" className="py-16 sm:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div
            className={`transition-all duration-800 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Shop by Category</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Explore our carefully curated collections of vegan and cruelty-free beauty products
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className={`transition-all duration-800 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <Card className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 bg-card border-border overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <span className="text-sm font-medium">{category.productCount} Products</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-foreground mb-3 text-balance">{category.title}</h3>
                    <p className="text-muted-foreground mb-6 text-balance">{category.description}</p>

                    <Link href={category.href}>
                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                        Explore {category.title}
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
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
