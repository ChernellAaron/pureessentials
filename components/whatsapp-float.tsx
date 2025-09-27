"use client"

import { useState } from "react"
import { MessageCircle, X, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

export function WhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState("")
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "27815577914"

  const quickMessages = [
    "Hi! I'd like to know more about your vegan skincare products.",
    "Can you help me choose the right hot wax kit?",
    "I'm interested in your skincare bundles. What do you recommend?",
    "Do you offer international shipping?",
  ]

  const handleSendMessage = (customMessage?: string) => {
    const messageToSend = customMessage || message || "Hi! I'm interested in your vegan beauty products."
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageToSend)}`
    window.open(url, "_blank")
    setIsOpen(false)
    setMessage("")
  }

  return (
    <>
      {/* WhatsApp Chat Widget */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 z-50 w-80 shadow-2xl border-primary/20">
          <CardHeader className="bg-green-500 text-white rounded-t-lg">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Chat with us
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-white hover:bg-white/20"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            <div className="text-sm text-muted-foreground">
              Hi there! 👋 How can we help you with our vegan beauty products?
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium">Quick messages:</div>
              {quickMessages.map((quickMsg, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="w-full text-left justify-start h-auto p-2 text-xs bg-transparent"
                  onClick={() => handleSendMessage(quickMsg)}
                >
                  {quickMsg}
                </Button>
              ))}
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium">Or write your own message:</div>
              <Textarea
                placeholder="Type your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-[80px] resize-none"
              />
              <Button onClick={() => handleSendMessage()} className="w-full bg-green-500 hover:bg-green-600">
                <Send className="h-4 w-4 mr-2" />
                Send Message
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* WhatsApp Float Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 rounded-full w-14 h-14 bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
        size="icon"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        <span className="sr-only">Contact us on WhatsApp</span>
      </Button>
    </>
  )
}
