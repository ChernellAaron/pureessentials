"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Users, Heart, Leaf, Award } from "lucide-react"

const stats = [
  {
    icon: Users,
    value: "50K+",
    label: "Happy Customers",
    description: "Trusted by beauty enthusiasts worldwide",
  },
  {
    icon: Heart,
    value: "98%",
    label: "Customer Satisfaction",
    description: "Based on verified reviews",
  },
  {
    icon: Leaf,
    value: "100%",
    label: "Vegan & Cruelty-Free",
    description: "Certified ethical beauty products",
  },
  {
    icon: Award,
    value: "25+",
    label: "Beauty Awards",
    description: "Recognized by industry experts",
  },
]

export function SocialProof() {
  return (
    <section className="py-16 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Trusted by Beauty Lovers</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of customers who have made the switch to clean, ethical beauty.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <Card key={index} className="text-center bg-background border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <IconComponent className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                  <div className="text-lg font-semibold text-foreground mb-2">{stat.label}</div>
                  <p className="text-sm text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
