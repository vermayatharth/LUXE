"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"

const categories = [
  {
    id: "clothing",
    label: "Clothing",
    subCategories: ["T-Shirts", "Dresses", "Jeans", "Jackets"],
  },
  {
    id: "accessories",
    label: "Accessories",
    subCategories: ["Bags", "Jewelry", "Belts", "Hats"],
  },
  {
    id: "shoes",
    label: "Shoes",
    subCategories: ["Sneakers", "Boots", "Sandals", "Heels"],
  },
]

interface CategoryFilterProps {
  onCategoryChange?: (category: string) => void
  onPriceChange?: (price: string) => void
  onReset?: () => void
  selectedCategories?: string[]
  selectedPrices?: string[]
}

export function CategoryFilter({ 
  onCategoryChange,
  onPriceChange,
  onReset,
  selectedCategories = [],
  selectedPrices = []
}: CategoryFilterProps) {
  const priceRanges = [
    { id: "under-50", label: "Under $50" },
    { id: "50-100", label: "$50 - $100" },
    { id: "100-200", label: "$100 - $200" },
    { id: "over-200", label: "Over $200" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Categories</h3>
        {categories.map((category) => (
          <div key={category.id} className="space-y-3 mb-4">
            <h4 className="font-medium text-sm">{category.label}</h4>
            <div className="space-y-2 ml-2">
              {category.subCategories.map((subCategory) => (
                <div key={subCategory} className="flex items-center space-x-2">
                  <Checkbox
                    id={subCategory.toLowerCase()}
                    checked={selectedCategories.includes(subCategory)}
                    onCheckedChange={() => onCategoryChange?.(subCategory)}
                  />
                  <label
                    htmlFor={subCategory.toLowerCase()}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {subCategory}
                  </label>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold mb-4">Price Range</h3>
        <div className="space-y-2">
          {priceRanges.map(({ id, label }) => (
            <div key={id} className="flex items-center space-x-2">
              <Checkbox
                id={id}
                checked={selectedPrices.includes(id)}
                onCheckedChange={() => onPriceChange?.(id)}
              />
              <label
                htmlFor={id}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {label}
              </label>
            </div>
          ))}
        </div>
      </div>

      {(selectedCategories.length > 0 || selectedPrices.length > 0) && (
        <Button variant="outline" size="sm" onClick={onReset} className="w-full">
          Reset Filters
        </Button>
      )}
    </div>
  )
}

