import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductsContent } from "@/components/products-content"

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ProductsContent category={params.category} />
      </main>
      <Footer />
    </div>
  )
}
