"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Gift, Star, Crown, Sparkles } from "lucide-react"

const loyaltyTiers = [
  {
    name: "Pure Starter",
    icon: Sparkles,
    minSpend: 0,
    benefits: ["5% off first order", "Birthday surprise", "Early access to sales"],
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    name: "Pure Member",
    icon: Star,
    minSpend: 100,
    benefits: ["10% off all orders", "Free shipping", "Exclusive products", "Beauty consultations"],
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    name: "Pure VIP",
    icon: Crown,
    minSpend: 300,
    benefits: ["15% off all orders", "Priority support", "VIP events", "Custom beauty box"],
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
]

export function LoyaltyProgram() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Gift className="h-12 w-12 text-primary mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-foreground mb-4">Pure Rewards Program</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join our loyalty program and earn exclusive benefits with every purchase. The more you shop, the more you
            save!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {loyaltyTiers.map((tier, index) => {
            const IconComponent = tier.icon
            return (
              <Card key={tier.name} className={`relative overflow-hidden ${tier.bgColor} border-2`}>
                <CardHeader className="text-center pb-4">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-white mb-4 mx-auto`}
                  >
                    <IconComponent className={`h-8 w-8 ${tier.color}`} />
                  </div>
                  <CardTitle className={`text-xl ${tier.color}`}>{tier.name}</CardTitle>
                  <Badge variant="secondary" className="mx-auto">
                    ${tier.minSpend}+ spent
                  </Badge>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {tier.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-center text-sm">
                        <div className={`w-2 h-2 rounded-full ${tier.color.replace("text-", "bg-")} mr-3`} />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Join Pure Rewards Today
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            It's free to join and you'll start earning rewards immediately!
          </p>
        </div>
      </div>
    </section>
  )
}
