"use client"

import Image from "next/image"
import Link from "next/link"
import { useCartStore, type CartItem } from "@/store/cart"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Minus, Plus, Trash2 } from "lucide-react"
import { useState } from "react"

interface CartItemCardProps {
  item: CartItem
}

function formatPrice(priceInPaise: number) {
  return `₹${(priceInPaise / 100).toFixed(0)}`
}

export function CartItemCard({ item }: CartItemCardProps) {
  const { updateQuantity, removeItem } = useCartStore()
  const [quantity, setQuantity] = useState(item.quantity)

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= item.stockQty) {
      setQuantity(newQuantity)
      updateQuantity(item.id, newQuantity)
    }
  }

  const handleInputChange = (value: string) => {
    const newQuantity = Number.parseInt(value) || 1
    handleQuantityChange(newQuantity)
  }

  const totalPrice = item.price * item.quantity
  const totalMrp = item.mrp * item.quantity
  const savings = totalMrp - totalPrice

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Product Image */}
          <Link href={`/product/${item.slug}`} className="flex-shrink-0">
            <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted">
              <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
            </div>
          </Link>

          {/* Product Details */}
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground mb-1">{item.category}</p>
                <Link href={`/product/${item.slug}`}>
                  <h3 className="font-medium text-sm line-clamp-2 hover:text-green-600 transition-colors">
                    {item.name}
                  </h3>
                </Link>
                {item.packSize && <p className="text-xs text-muted-foreground mt-1">{item.packSize}</p>}
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeItem(item.id)}
                className="text-red-500 hover:text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            {/* Price and Quantity */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm">{formatPrice(totalPrice)}</span>
                  {savings > 0 && (
                    <span className="text-xs text-muted-foreground line-through">{formatPrice(totalMrp)}</span>
                  )}
                </div>
                {savings > 0 && <p className="text-xs text-green-600">You save {formatPrice(savings)}</p>}
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 bg-transparent"
                  onClick={() => handleQuantityChange(quantity - 1)}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-3 w-3" />
                </Button>
                <Input
                  type="number"
                  min="1"
                  max={item.stockQty}
                  value={quantity}
                  onChange={(e) => handleInputChange(e.target.value)}
                  className="w-16 h-8 text-center text-sm"
                />
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 bg-transparent"
                  onClick={() => handleQuantityChange(quantity + 1)}
                  disabled={quantity >= item.stockQty}
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
