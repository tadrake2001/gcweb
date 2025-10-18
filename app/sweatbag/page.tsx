import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductsContent } from "@/components/products-content"

export default function SweatbagPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ProductsContent category="sweatbag" />
      </main>
      <Footer />
    </div>
  )
}
