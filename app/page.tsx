import { HeroSlider } from "@/components/hero-slider"
import { SeamlessProductList } from "@/components/seamless-product-list"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header transparent />
      <main id="main" className="flex-1">
        <HeroSlider />
        <SeamlessProductList />
      </main>
      <Footer />
    </div>
  )
}
