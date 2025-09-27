import Link from "next/link"
import { Leaf, Mail, Phone, Instagram, Facebook, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold text-foreground">Pure Essentials</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Discover pure, vegan, and cruelty-free beauty products that care for you and the planet.
            </p>
            <div className="flex space-x-3">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:text-pink-600 hover:scale-110 transition-all duration-200"
                asChild
              >
                <Link
                  href="https://www.instagram.com/pureessentialssupplies?igsh=MWo5YzFtc2thd2dpcw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our Instagram page"
                >
                  <Instagram className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:text-blue-600 hover:scale-110 transition-all duration-200"
                asChild
              >
                <Link
                  href="https://www.facebook.com/share/1JCf1b1Zv6/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our Facebook page"
                >
                  <Facebook className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Twitter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/categories/skincare"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Skincare
                </Link>
              </li>
              <li>
                <Link href="/categories/hot-wax" className="text-muted-foreground hover:text-primary transition-colors">
                  Hot Wax
                </Link>
              </li>
              <li>
                <Link href="/categories/bundles" className="text-muted-foreground hover:text-primary transition-colors">
                  Bundles
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Get in Touch</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary" />
                <Link
                  href="mailto:Admin@pure-essentials.co.za"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Admin@pure-essentials.co.za
                </Link>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary" />
                <Link href="tel:+27608587489" className="text-muted-foreground hover:text-primary transition-colors">
                  +27 60 858 7489
                </Link>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <a
                href="mailto:Admin@pure-essentials.co.za"
                className="inline-flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600 text-white rounded-lg px-4 py-2 transition-colors duration-200 text-sm font-medium"
              >
                <Mail className="h-4 w-4" />
                <span>Email Us</span>
              </a>

              <a
                href="tel:+27608587489"
                className="inline-flex items-center justify-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg px-4 py-2 transition-colors duration-200 text-sm font-medium"
              >
                <Phone className="h-4 w-4" />
                <span>Call Us</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">© 2025 Pure Essentials. All rights reserved.</p>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>🌱 100% Vegan</span>
              <span>🐰 Cruelty-Free</span>
              <span>♻️ Sustainable</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
