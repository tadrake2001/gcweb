"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"

const navigation = [
  { name: "Tất cả sản phẩm", href: "/products" },
  { name: "Bàn di chuột", href: "/products?category=mouse-pad" },
  { name: "Sweatbag", href: "/sweatbag" },
]

interface HeaderProps {
  transparent?: boolean
}

export function Header({ transparent = false }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(transparent ? false : true)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrollY(currentScrollY)
      
      if (transparent) {
        // Khi scroll xuống 50px thì chuyển sang sticky mode
        setIsScrolled(currentScrollY > 50)
      } else {
        setIsScrolled(true)
      }
    }

    // Check initial scroll position
    handleScroll()

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [transparent])

  // Tính toán các giá trị cho transition mượt mà
  const isAtTop = scrollY <= 50
  const scrollProgress = Math.min(scrollY / 100, 1)
  
  // Tính toán background opacity dựa trên scroll progress
  const backgroundOpacity = transparent 
    ? isAtTop 
      ? 0 
      : Math.min(0.95, 0.1 + (scrollY - 50) / 50 * 0.85)
    : 0.95

  // Tính toán blur intensity
  const blurIntensity = transparent 
    ? isAtTop 
      ? 0 
      : Math.min(20, 5 + (scrollY - 50) / 50 * 15)
    : 12

  // Tính toán shadow opacity
  const shadowOpacity = transparent 
    ? isAtTop 
      ? 0 
      : Math.min(0.15, (scrollY - 50) / 50 * 0.15)
    : 0.1

  const headerClasses = transparent
    ? isScrolled
      ? "border-b border-white/30"
      : "border-transparent"
    : "bg-white/95 backdrop-blur-md border-b border-gray-200/50"
  
  // Tính toán text color dựa trên scroll progress
  const textColor = transparent && !isScrolled 
    ? "text-white drop-shadow-sm" 
    : "text-foreground"
  
  // Tính toán text opacity cho transition mượt mà
  const textOpacity = transparent 
    ? isAtTop 
      ? 1 
      : Math.max(0.7, 1 - (scrollY - 50) / 50 * 0.3)
    : 1

  return (
    <header 
      className={`w-full transition-all duration-700 ease-out ${headerClasses} ${
        transparent && isAtTop 
          ? 'absolute top-0 z-40' 
          : 'sticky top-0 z-50'
      }`}
      style={{
        backgroundColor: transparent && isAtTop
          ? 'transparent'
          : `rgba(255, 255, 255, ${backgroundOpacity})`,
        backdropFilter: transparent && isAtTop 
          ? 'none' 
          : `blur(${blurIntensity}px)`,
        WebkitBackdropFilter: transparent && isAtTop 
          ? 'none' 
          : `blur(${blurIntensity}px)`,
        boxShadow: transparent && isAtTop
          ? 'none'
          : `0 4px 6px -1px rgba(0, 0, 0, ${shadowOpacity}), 0 2px 4px -1px rgba(0, 0, 0, ${shadowOpacity * 0.5})`,
        transition: 'all 0.7s cubic-bezier(0.4, 0, 0.2, 1)'
      }}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <Image
              src="/gc1.png"
              alt="GODCHOSEN Logo"
              width={120}
              height={40}
              className="h-6 w-auto sm:h-8 md:h-10 transition-all duration-300 group-hover:scale-105"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-all duration-500 hover:text-red-600 hover:scale-105 relative group ${textColor}`}
                style={{
                  opacity: textOpacity,
                  transition: 'all 0.7s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Mobile menu button */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="hover:bg-white/10 transition-all duration-500 hover:scale-110"
                  style={{
                    opacity: textOpacity,
                    transition: 'all 0.7s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  <Menu className={`h-5 w-5 transition-transform duration-500 ${textColor}`} />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent 
                side="right" 
                className="w-[300px] sm:w-[400px] p-0 bg-white/95 backdrop-blur-lg border-l border-white/20"
              >
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col h-full">
                  {/* Close Button */}
                  <div className="flex justify-end p-4">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setMobileMenuOpen(false)}
                      className="h-8 w-8 hover:bg-gray-100 transition-all duration-300 hover:scale-110"
                    >
                      <X className="h-5 w-5" />
                      <span className="sr-only">Close menu</span>
                    </Button>
                  </div>
                  
                  {/* Navigation Items */}
                  <nav className="flex-1 px-4">
                    {navigation.map((item, index) => (
                      <div key={item.name}>
                        <Link
                          href={item.href}
                          className="block py-4 text-base font-medium text-foreground transition-all duration-300 hover:text-red-600 hover:translate-x-2 hover:bg-gray-50/50 rounded-lg px-2 -mx-2"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                        {index < navigation.length - 1 && (
                          <div className="border-b border-gray-200/50"></div>
                        )}
                      </div>
                    ))}
                  </nav>
                  
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
