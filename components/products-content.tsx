"use client"

import Link from "next/link"
import Image from "next/image"

const products = [
  {
    id: 1,
    name: "Artemis99",
    slug: "artemis99",
    category: "BÀN DI CHUỘT ESPORTS",
    price: 259.000,
    originalPrice: null,
    image: "/artemis-1.jpg",
    colors: 4,
    sale: false,
    saveAmount: null,
  },
  {
    id: 2,
    name: "Apollo",
    slug: "apollo",
    category: "BÀN DI CHUỘT ESPORTS",
    price: 259.000,
    originalPrice: null,
    image: "/apollo-1.jpg",
    colors: 4,
    sale: false,
    saveAmount: null,
  },
  {
    id: 3,
    name: "Chaos",
    slug: "chaos",
    category: "BÀN DI CHUỘT ESPORTS",
    price: 259.000,
    originalPrice: null,
    image: "/chaos-1.jpg",
    colors: 4,
    sale: false,
    saveAmount: null,
  },
  {
    id: 4,
    name: "Ares",
    slug: "ares",
    category: "BÀN DI CHUỘT ESPORTS",
    price: 259.000,
    originalPrice: null,
    image: "/ares-1.jpg",
    colors: 4,
    sale: false,
    saveAmount: null,
  },
  {
    id: 5,
    name: "Sweatbag",
    slug: "sweatbag",
    category: "SWEATBAG",
    price: 49.000,
    originalPrice: null,
    image: "/sweatbag-1.jpg",
    colors: 1,
    sale: false,
    saveAmount: null,
  },
]

interface ProductsContentProps {
  category?: string
}

export function ProductsContent({ category }: ProductsContentProps) {
  const getBreadcrumbText = () => {
    if (category === 'mouse-pad') {
      return 'Bàn di chuột'
    }
    if (category === 'sweatbag') {
      return 'Sweatbag'
    }
    return 'Tất cả sản phẩm'
  }

  const filteredProducts = category 
    ? products.filter(product => {
        if (category === 'mouse-pad') {
          return product.category === 'BÀN DI CHUỘT ESPORTS'
        }
        if (category === 'sweatbag') {
          return product.category === 'SWEATBAG'
        }
        return true
      })
    : products

  return (
    <div className="bg-neutral-50">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4">
        <div className="text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Trang chủ
          </Link>
          <span className="mx-2">/</span>
          <span>{getBreadcrumbText()}</span>
        </div>
      </div>

      {/* Page Title */}
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl md:text-5xl font-bold text-center">{getBreadcrumbText()}</h1>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 pb-16">
        <div className="max-w-7xl mx-auto">

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative aspect-square overflow-hidden bg-neutral-100">
                  {product.sale && product.saveAmount && (
                    <div className="absolute top-3 left-3 z-10 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                      SAVE ${(product.saveAmount as number).toFixed(2)}
                    </div>
                  )}
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold text-muted-foreground mb-2">{product.category}</p>
                  <h3 className="font-semibold text-sm mb-2 line-clamp-2 group-hover:text-red-600 transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-bold text-red-600">Chỉ từ {(product.price * 1000).toLocaleString('vi-VN')} VNĐ</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        {((product.originalPrice as number) * 1000).toLocaleString('vi-VN')} VNĐ
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{product.colors} phiên bản</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
