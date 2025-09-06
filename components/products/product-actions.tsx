"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Minus, Plus, ShoppingCart, Heart } from "lucide-react"
import { useCartStore } from "@/store/cart"

interface Product {
  id: string
  name: string
  price: number
  stockQty: number
}

interface ProductActionsProps {
  product: Product
}

export function ProductActions({ product }: ProductActionsProps) {
  const [quantity, setQuantity] = useState(1)
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const { addItem } = useCartStore()

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= product.stockQty) {
      setQuantity(newQuantity)
    }
  }

  const handleAddToCart = async () => {
    setIsAddingToCart(true)
    for (let i = 0; i < quantity; i++) {
      addItem(product)
    }
    setTimeout(() => {
      setIsAddingToCart(false)
    }, 1000)
  }

  const isOutOfStock = product.stockQty === 0

  return (
    <div className="space-y-4">
      {/* Quantity Selector */}
      <div className="space-y-2">
        <Label htmlFor="quantity">Quantity</Label>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => handleQuantityChange(quantity - 1)}
            disabled={quantity <= 1}
          >
            <Minus className="h-4 w-4" />
          </Button>
          <Input
            id="quantity"
            type="number"
            min="1"
            max={product.stockQty}
            value={quantity}
            onChange={(e) => handleQuantityChange(Number.parseInt(e.target.value) || 1)}
            className="w-20 text-center"
          />
          <Button
            variant="outline"
            size="icon"
            onClick={() => handleQuantityChange(quantity + 1)}
            disabled={quantity >= product.stockQty}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button
          onClick={handleAddToCart}
          disabled={isOutOfStock || isAddingToCart}
          className="flex-1 bg-green-600 hover:bg-green-700"
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          {isAddingToCart ? "Adding..." : "Add to Cart"}
        </Button>
        <Button variant="outline" size="icon" disabled={isOutOfStock}>
          <Heart className="h-4 w-4" />
        </Button>
      </div>

      {isOutOfStock && <p className="text-sm text-red-600 font-medium">This item is currently out of stock.</p>}
    </div>
  )
}
