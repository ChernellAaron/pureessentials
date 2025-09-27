"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, Quote } from "lucide-react"

interface Review {
  id: string
  name: string
  avatar?: string
  rating: number
  comment: string
  product: string
  date: string
  verified: boolean
}

const mockReviews: Review[] = [
  {
    id: "1",
    name: "Sarah M.",
    rating: 5,
    comment:
      "Absolutely love the Vitamin C serum! My skin has never looked better. The natural ingredients make such a difference.",
    product: "Vitamin C Brightening Serum",
    date: "2 weeks ago",
    verified: true,
  },
  {
    id: "2",
    name: "Emma L.",
    rating: 5,
    comment:
      "The hot wax kit is professional quality. Easy to use at home and gives salon-like results. Highly recommend!",
    product: "Professional Wax Kit",
    date: "1 month ago",
    verified: true,
  },
  {
    id: "3",
    name: "Jessica R.",
    rating: 4,
    comment: "Great skincare bundle! Love that everything is vegan and cruelty-free. My skin feels so much softer.",
    product: "Complete Skincare Bundle",
    date: "3 weeks ago",
    verified: true,
  },
]

export function ReviewsSection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">What Our Customers Say</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real reviews from real customers who love our vegan and cruelty-free beauty products.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockReviews.map((review) => (
            <Card key={review.id} className="bg-background border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Avatar className="h-12 w-12 mr-4">
                    <AvatarImage src={review.avatar || "/placeholder.svg"} alt={review.name} />
                    <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-foreground">{review.name}</h4>
                      {review.verified && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">Verified</span>
                      )}
                    </div>
                    <div className="flex items-center mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                        />
                      ))}
                      <span className="text-sm text-muted-foreground ml-2">{review.date}</span>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <Quote className="h-6 w-6 text-primary/20 absolute -top-2 -left-1" />
                  <p className="text-muted-foreground mb-3 pl-4">{review.comment}</p>
                </div>

                <div className="text-sm text-primary font-medium">Product: {review.product}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
