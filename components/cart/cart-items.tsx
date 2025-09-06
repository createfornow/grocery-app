"use client"

import { useCartStore } from "@/store/cart"
import { CartItemCard } from "./cart-item-card"

export function CartItems() {
  const { items } = useCartStore()

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Items in your cart</h2>
      <div className="space-y-3">
        {items.map((item) => (
          <CartItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}
