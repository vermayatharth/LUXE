"use client"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Cotton T-Shirt",
    price: "$29.99",
    category: "T-Shirts",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Denim Jeans",
    price: "$89.99",
    category: "Jeans",
    image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Summer Dress",
    price: "$59.99",
    category: "Dresses",
    image: "https://images.unsplash.com/photo-1595777712802-dfd4eda6d2a8?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Casual Shirt",
    price: "$45.99",
    category: "Jackets",
    image: "https://images.unsplash.com/photo-1559328007-f57e1b1657d6?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Leather Jacket",
    price: "$199.99",
    category: "Jackets",
    image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400&h=400&fit=crop",
  },
  {
    id: 6,
    name: "Sneakers",
    price: "$79.99",
    category: "Sneakers",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
  },
  {
    id: 7,
    name: "Canvas Shoes",
    price: "$34.99",
    category: "Sneakers",
    image: "https://images.unsplash.com/photo-1579038773867-044da48bc510?w=400&h=400&fit=crop",
  },
  {
    id: 8,
    name: "Leather Boots",
    price: "$149.99",
    category: "Boots",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop",
  },
  {
    id: 9,
    name: "Crossbody Bag",
    price: "$89.99",
    category: "Bags",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop",
  },
]

interface ProductGridProps {
  onAddToCart: (product: { id: number; name: string; price: string }) => void
  searchQuery?: string
  selectedCategories?: string[]
  selectedPrices?: string[]
}

export default function ProductGrid({ 
  onAddToCart, 
  searchQuery = "",
  selectedCategories = [],
  selectedPrices = []
}: ProductGridProps) {
  const getPriceRange = (price: string): string => {
    const numPrice = parseFloat(price.replace("$", ""))
    if (numPrice < 50) return "under-50"
    if (numPrice < 100) return "50-100"
    if (numPrice < 200) return "100-200"
    return "over-200"
  }

  const filteredProducts = products.filter((product) => {
    // Filter by search query
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    
    // Filter by selected categories
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category)
    
    // Filter by selected prices
    const matchesPrice = selectedPrices.length === 0 || selectedPrices.includes(getPriceRange(product.price))
    
    return matchesSearch && matchesCategory && matchesPrice
  })

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Products</h2>
        <p className="text-sm text-muted-foreground">Showing {filteredProducts.length} items</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.length === 0 ? (
          <p className="col-span-full text-center text-muted-foreground py-12">
            {searchQuery || selectedCategories.length > 0 || selectedPrices.length > 0
              ? "No products found matching your filters"
              : "No products available"}
          </p>
        ) : (
          filteredProducts.map((product) => (
            <Card key={product.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="aspect-square relative bg-muted overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="object-cover w-full h-full transition-transform group-hover:scale-105"
                  />
                  <Button
                    onClick={() => onAddToCart({ id: product.id, name: product.name, price: product.price })}
                    className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 gap-2"
                    size="sm"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
              <CardFooter className="p-4 flex flex-col items-start gap-3">
                <div className="w-full">
                  <h3 className="font-medium text-sm">{product.name}</h3>
                  <p className="text-xs text-muted-foreground">{product.category}</p>
                </div>
                <p className="text-lg font-semibold">{product.price}</p>
              </CardFooter>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}

