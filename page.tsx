import { Search, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import ProductGrid from "./components/product-grid"
import { CategoryFilter } from "./components/category-filter"

export default function ClothingStore() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="text-xl font-bold">LUXE</h1>
            <nav className="hidden md:flex gap-6">
              <a href="#" className="text-sm font-medium hover:text-primary">
                Women
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary">
                Men
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary">
                New
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary">
                Sale
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search products..." className="pl-8 w-[300px]" />
            </div>
            <Button variant="outline" size="icon">
              <ShoppingBag className="h-4 w-4" />
              <span className="sr-only">Shopping cart</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/placeholder.svg?height=500&width=1920')",
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative text-center text-white space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold">Summer Collection</h2>
          <p className="text-lg md:text-xl">Discover the latest trends in fashion</p>
          <Button size="lg" className="bg-white text-black hover:bg-white/90">
            Shop Now
          </Button>
        </div>
      </section>

      {/* Main Content */}
      <main className="container py-8">
        <div className="flex flex-col md:flex-row gap-8">
          <aside className="w-full md:w-64">
            <CategoryFilter />
          </aside>
          <div className="flex-1">
            <ProductGrid />
          </div>
        </div>
      </main>
    </div>
  )
}

