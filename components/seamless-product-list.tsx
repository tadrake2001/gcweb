import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

type Product = {
  id: number
  name: string
  subtitle: string
  link: string
  image?: string
  imageMobile?: string
}

const products: Product[] = []

export function SeamlessProductList() {
  // Return null if no products to display
  if (products.length === 0) {
    return null
  }

  return (
    <section className="bg-background">
      {/* Seamless product list - no gaps between items */}
      <div className="flex flex-col">
        {products.map((product) => (
          <Link key={product.id} href={product.link} className="group relative block w-full overflow-hidden">
            <div className="relative w-full aspect-[16/9] md:aspect-[21/9] lg:aspect-[24/9] overflow-hidden bg-black">
              {/* Desktop Image */}
              <div className="hidden md:block">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority={product.id === 1}
                />
              </div>
              {/* Mobile Image */}
              <div className="block md:hidden">
                <Image
                  src={product.imageMobile || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority={product.id === 1}
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6 md:p-8 lg:p-12">
                <h3 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-3 md:mb-4 tracking-tight">
                  {product.name}
                </h3>
                <p className="text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 text-white/90 max-w-2xl">
                  {product.subtitle}
                </p>
                <Button
                  size="lg"
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 md:px-10 lg:px-12 py-4 md:py-5 lg:py-6 text-base md:text-lg transform group-hover:scale-105 transition-transform"
                >
                  Shop Now
                </Button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
