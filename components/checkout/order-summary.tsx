"use client"

import { useCartStore } from "@/store/cart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

function formatPrice(priceInPaise: number) {
  return `₹${(priceInPaise / 100).toFixed(0)}`
}

export function OrderSummary() {
  const { items, getSubtotal, getTotalSavings, getItemCount } = useCartStore()

  const subtotal = getSubtotal()
  const savings = getTotalSavings()
  const itemCount = getItemCount()
  const shipping = subtotal > 50000 ? 0 : 5000 // Free shipping above ₹500
  const tax = Math.round(subtotal * 0.05) // 5% tax
  const total = subtotal + shipping + tax

  return (
    <div className="space-y-4">
      {/* Order Items */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Order Summary ({itemCount} items)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex gap-3">
              <div className="relative w-12 h-12 rounded bg-muted overflow-hidden flex-shrink-0">
                <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm line-clamp-1">{item.name}</h4>
                <p className="text-xs text-muted-foreground">{item.packSize}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-muted-foreground">Qty: {item.quantity}</span>
                  <span className="font-medium text-sm">{formatPrice(item.price * item.quantity)}</span>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Price Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Price Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between text-sm">
            <span>Subtotal ({itemCount} items)</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          {savings > 0 && (
            <div className="flex justify-between text-sm text-green-600">
              <span>Total Savings</span>
              <span>-{formatPrice(savings)}</span>
            </div>
          )}

          <div className="flex justify-between text-sm">
            <span>Delivery Charges</span>
            <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span>Taxes & Fees</span>
            <span>{formatPrice(tax)}</span>
          </div>

          <Separator />

          <div className="flex justify-between font-semibold">
            <span>Total Amount</span>
            <span>{formatPrice(total)}</span>
          </div>

          {shipping > 0 && (
            <div className="text-xs text-muted-foreground p-2 bg-muted rounded">
              Add {formatPrice(50000 - subtotal)} more for free delivery
            </div>
          )}

          {savings > 0 && (
            <div className="text-xs text-green-600 p-2 bg-green-50 dark:bg-green-900/20 rounded">
              You will save {formatPrice(savings)} on this order
            </div>
          )}
        </CardContent>
      </Card>

      {/* Security Badge */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Badge variant="outline" className="text-xs">
              🔒 Secure
            </Badge>
            <span>Your payment information is protected</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
