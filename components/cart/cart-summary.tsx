"use client"

import { useState } from "react"
import { useCartStore } from "@/store/cart"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Tag } from "lucide-react"
import Link from "next/link"

function formatPrice(priceInPaise: number) {
  return `₹${(priceInPaise / 100).toFixed(0)}`
}

export function CartSummary() {
  const { getSubtotal, getTotalSavings, getItemCount } = useCartStore()
  const [couponCode, setCouponCode] = useState("")
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null)
  const [couponError, setCouponError] = useState("")

  const subtotal = getSubtotal()
  const savings = getTotalSavings()
  const itemCount = getItemCount()
  const shipping = subtotal > 50000 ? 0 : 5000 // Free shipping above ₹500
  const couponDiscount = appliedCoupon?.discount || 0
  const total = subtotal + shipping - couponDiscount

  const handleApplyCoupon = () => {
    setCouponError("")

    // Mock coupon validation
    const validCoupons = {
      WELCOME10: { discount: Math.min(subtotal * 0.1, 10000), type: "percentage" }, // 10% up to ₹100
      FLAT50: { discount: 5000, type: "flat" }, // ₹50 flat
    }

    const coupon = validCoupons[couponCode.toUpperCase() as keyof typeof validCoupons]

    if (coupon) {
      setAppliedCoupon({ code: couponCode.toUpperCase(), discount: coupon.discount })
      setCouponCode("")
    } else {
      setCouponError("Invalid coupon code")
    }
  }

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null)
    setCouponError("")
  }

  return (
    <div className="space-y-4">
      {/* Order Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Order Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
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
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
          </div>

          {appliedCoupon && (
            <div className="flex justify-between text-sm text-green-600">
              <span>Coupon ({appliedCoupon.code})</span>
              <span>-{formatPrice(appliedCoupon.discount)}</span>
            </div>
          )}

          <Separator />

          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>

          {shipping > 0 && (
            <p className="text-xs text-muted-foreground">Add {formatPrice(50000 - subtotal)} more for free shipping</p>
          )}
        </CardContent>
      </Card>

      {/* Coupon Code */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Tag className="h-4 w-4" />
            Apply Coupon
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {appliedCoupon ? (
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="flex items-center gap-2">
                <Badge
                  variant="secondary"
                  className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                >
                  {appliedCoupon.code}
                </Badge>
                <span className="text-sm text-green-600">Applied successfully!</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRemoveCoupon}
                className="text-red-500 hover:text-red-600"
              >
                Remove
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex gap-2">
                <Input
                  placeholder="Enter coupon code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1"
                />
                <Button
                  onClick={handleApplyCoupon}
                  disabled={!couponCode.trim()}
                  className="bg-green-600 hover:bg-green-700"
                >
                  Apply
                </Button>
              </div>
              {couponError && <p className="text-xs text-red-500">{couponError}</p>}
            </div>
          )}

          <div className="text-xs text-muted-foreground space-y-1">
            <p>Available coupons:</p>
            <p>• WELCOME10 - 10% off (up to ₹100)</p>
            <p>• FLAT50 - ₹50 off</p>
          </div>
        </CardContent>
      </Card>

      {/* Checkout Button */}
      <Button asChild size="lg" className="w-full bg-green-600 hover:bg-green-700">
        <Link href="/checkout">Proceed to Payment</Link>
      </Button>

      <p className="text-xs text-center text-muted-foreground">By proceeding, you agree to our Terms & Conditions</p>
    </div>
  )
}
