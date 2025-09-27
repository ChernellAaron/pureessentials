import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Suspense } from "react"
import { CartProvider } from "@/contexts/cart-context"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Pure Essentials - Vegan & Cruelty-Free Beauty Products",
  description:
    "Discover pure, vegan, and cruelty-free beauty products. From organic skincare to professional hot wax kits, we offer natural beauty solutions that care for you and the planet. Shop sustainable beauty today.",
  generator: "Pure Essentials",
  keywords: [
    "vegan beauty",
    "cruelty-free cosmetics",
    "natural skincare",
    "organic beauty products",
    "hot wax kits",
    "sustainable beauty",
    "ethical cosmetics",
    "plant-based skincare",
    "eco-friendly beauty",
  ],
  authors: [{ name: "Pure Essentials" }],
  creator: "Pure Essentials",
  publisher: "Pure Essentials",
  metadataBase: new URL("https://pureessentials.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Pure Essentials - Vegan & Cruelty-Free Beauty Products",
    description: "Pure, vegan, and cruelty-free beauty products that care for you and the planet",
    type: "website",
    locale: "en_US",
    siteName: "Pure Essentials",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pure Essentials - Vegan & Cruelty-Free Beauty",
    description: "Pure, vegan, and cruelty-free beauty products",
    creator: "@pureessentials",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  themeColor: "#8ABF94",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${inter.variable} antialiased`}>
        <CartProvider>
          <Suspense fallback={null}>{children}</Suspense>
        </CartProvider>
      </body>
    </html>
  )
}
