"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useCartStore } from "@/store/cart"

interface Product {
  id: string
  name: string
  slug: string
  images: string
  packSize: string | null
  mrp: number
  price: number
  category: {
    name: string
  }
}

interface AddToCartButtonProps {
  product: Product
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const [isAdding, setIsAdding] = useState(false)
  const { addItem } = useCartStore()

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault() // Prevent navigation if button is inside a link
    setIsAdding(true)
    addItem(product)
    setTimeout(() => {
      setIsAdding(false)
    }, 500)
  }

  return (
    <Button
      size="sm"
      className="h-8 w-8 p-0 bg-green-600 hover:bg-green-700"
      onClick={handleAddToCart}
      disabled={isAdding}
    >
      <Plus className="h-4 w-4" />
    </Button>
  )
}
