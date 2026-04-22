"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, ShoppingBag, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import ProductGrid from "@/components/product-grid"
import { CategoryFilter } from "@/components/category-filter"

interface CartItem {
  id: number
  name: string
  price: string
  quantity: number
}

export default function ClothingStore() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [showCart, setShowCart] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedPrices, setSelectedPrices] = useState<string[]>([])

  const handleAddToCart = (product: { id: number; name: string; price: string }) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id)
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prevCart, { ...product, quantity: 1 }]
    })
  }

  const handleRemoveFromCart = (productId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId))
  }

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId)
    } else {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === productId ? { ...item, quantity } : item
        )
      )
    }
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    )
  }

  const handlePriceChange = (price: string) => {
    setSelectedPrices((prev) =>
      prev.includes(price) ? prev.filter((p) => p !== price) : [...prev, price]
    )
  }

  const handleResetFilters = () => {
    setSelectedCategories([])
    setSelectedPrices([])
  }

  const totalPrice = cart.reduce((sum, item) => {
    const price = parseFloat(item.price.replace("$", ""))
    return sum + price * item.quantity
  }, 0)

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-2xl font-bold tracking-tight hover:opacity-80 transition-opacity">
              LUXE
            </Link>
            <nav className="hidden md:flex gap-8">
              <Link href="/women" className="text-sm font-medium hover:text-primary transition-colors">
                Women
              </Link>
              <Link href="/men" className="text-sm font-medium hover:text-primary transition-colors">
                Men
              </Link>
              <Link href="/new" className="text-sm font-medium hover:text-primary transition-colors">
                New
              </Link>
              <Link href="/sale" className="text-sm font-medium hover:text-primary transition-colors">
                Sale
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 text-muted-foreground -translate-y-1/2" />
              <Input
                type="search"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 w-[250px]"
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setShowCart(!showCart)}
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 text-xs font-bold bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed right-0 top-0 h-screen w-96 bg-background border-l z-40 flex flex-col shadow-lg">
          <div className="p-6 border-b flex items-center justify-between">
            <h2 className="text-lg font-semibold">Shopping Cart</h2>
            <Button variant="ghost" size="icon" onClick={() => setShowCart(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex-1 overflow-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">Your cart is empty</p>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center p-3 border rounded">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                      className="h-6 w-6"
                    >
                      −
                    </Button>
                    <span className="w-6 text-center text-sm">{item.quantity}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                      className="h-6 w-6"
                    >
                      +
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveFromCart(item.id)}
                      className="text-destructive"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-6 border-t space-y-4">
              <div className="flex justify-between items-center font-semibold">
                <span>Total:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <Link href="/checkout" onClick={() => setShowCart(false)}>
                <Button className="w-full">Checkout</Button>
              </Link>
              <Button variant="outline" className="w-full" onClick={() => setShowCart(false)}>
                Continue Shopping
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-b from-muted to-background">
        <div className="relative text-center space-y-4 px-4">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight">Summer Collection</h2>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">Discover the latest trends in fashion</p>
          <Button size="lg" className="mt-6">
            Shop Now
          </Button>
        </div>
      </section>

      {/* Main Content */}
      <main className="container py-12">
        <div className="flex flex-col md:flex-row gap-8">
          <aside className="w-full md:w-56">
            <CategoryFilter 
              onCategoryChange={handleCategoryChange}
              onPriceChange={handlePriceChange}
              onReset={handleResetFilters}
              selectedCategories={selectedCategories}
              selectedPrices={selectedPrices}
            />
          </aside>
          <div className="flex-1">
            <ProductGrid 
              onAddToCart={handleAddToCart} 
              searchQuery={searchQuery}
              selectedCategories={selectedCategories}
              selectedPrices={selectedPrices}
            />
          </div>
        </div>
      </main>
    </div>
  )
}
