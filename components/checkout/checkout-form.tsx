"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { MapPin, CreditCard, Truck } from "lucide-react"
import { useCartStore } from "@/store/cart"
import { processPayment } from "@/lib/payment"

const addressSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  line1: z.string().min(5, "Address line 1 is required"),
  line2: z.string().optional(),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  zip: z.string().min(5, "ZIP code is required"),
  country: z.string().default("India"),
})

const checkoutSchema = z.object({
  address: addressSchema,
  paymentMethod: z.enum(["razorpay", "cod"]),
  saveAddress: z.boolean().default(false),
  deliveryInstructions: z.string().optional(),
})

type CheckoutFormData = z.infer<typeof checkoutSchema>

export function CheckoutForm() {
  const [isProcessing, setIsProcessing] = useState(false)
  const { items, getSubtotal, clearCart } = useCartStore()
  const [isLoggedIn] = useState(false) // This will be connected to auth later

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: "razorpay",
      saveAddress: false,
      address: {
        country: "India",
      },
    },
  })

  const paymentMethod = watch("paymentMethod")

  const onSubmit = async (data: CheckoutFormData) => {
    setIsProcessing(true)

    try {
      const orderData = {
        items,
        address: data.address,
        paymentMethod: data.paymentMethod,
        deliveryInstructions: data.deliveryInstructions,
        subtotal: getSubtotal(),
      }

      if (data.paymentMethod === "razorpay") {
        await processPayment(orderData)
      } else {
        // Handle COD
        console.log("Processing COD order:", orderData)
        // Redirect to success page
        clearCart()
        window.location.href = "/checkout/success"
      }
    } catch (error) {
      console.error("Checkout error:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Login Prompt for Guests */}
      {!isLoggedIn && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Have an account?</p>
                <p className="text-sm text-muted-foreground">Login to use saved addresses and faster checkout</p>
              </div>
              <Button variant="outline" size="sm">
                Login
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Delivery Address */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Delivery Address
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fullName">Full Name *</Label>
              <Input id="fullName" {...register("address.fullName")} />
              {errors.address?.fullName && (
                <p className="text-sm text-red-500 mt-1">{errors.address.fullName.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input id="phone" type="tel" {...register("address.phone")} />
              {errors.address?.phone && <p className="text-sm text-red-500 mt-1">{errors.address.phone.message}</p>}
            </div>
          </div>

          <div>
            <Label htmlFor="email">Email Address *</Label>
            <Input id="email" type="email" {...register("address.email")} />
            {errors.address?.email && <p className="text-sm text-red-500 mt-1">{errors.address.email.message}</p>}
          </div>

          <div>
            <Label htmlFor="line1">Address Line 1 *</Label>
            <Input id="line1" {...register("address.line1")} placeholder="House/Flat number, Building name" />
            {errors.address?.line1 && <p className="text-sm text-red-500 mt-1">{errors.address.line1.message}</p>}
          </div>

          <div>
            <Label htmlFor="line2">Address Line 2</Label>
            <Input id="line2" {...register("address.line2")} placeholder="Area, Street, Sector, Village" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="city">City *</Label>
              <Input id="city" {...register("address.city")} />
              {errors.address?.city && <p className="text-sm text-red-500 mt-1">{errors.address.city.message}</p>}
            </div>
            <div>
              <Label htmlFor="state">State *</Label>
              <Input id="state" {...register("address.state")} />
              {errors.address?.state && <p className="text-sm text-red-500 mt-1">{errors.address.state.message}</p>}
            </div>
            <div>
              <Label htmlFor="zip">ZIP Code *</Label>
              <Input id="zip" {...register("address.zip")} />
              {errors.address?.zip && <p className="text-sm text-red-500 mt-1">{errors.address.zip.message}</p>}
            </div>
          </div>

          {isLoggedIn && (
            <div className="flex items-center space-x-2">
              <Checkbox
                id="saveAddress"
                checked={watch("saveAddress")}
                onCheckedChange={(checked) => setValue("saveAddress", checked as boolean)}
              />
              <Label htmlFor="saveAddress" className="text-sm">
                Save this address for future orders
              </Label>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delivery Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5" />
            Delivery Instructions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            {...register("deliveryInstructions")}
            placeholder="Any specific delivery instructions (optional)"
            rows={3}
          />
        </CardContent>
      </Card>

      {/* Payment Method */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment Method
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={paymentMethod}
            onValueChange={(value) => setValue("paymentMethod", value as "razorpay" | "cod")}
          >
            <div className="flex items-center space-x-2 p-3 border rounded-lg">
              <RadioGroupItem value="razorpay" id="razorpay" />
              <Label htmlFor="razorpay" className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Pay Online</p>
                    <p className="text-sm text-muted-foreground">Credit/Debit Card, UPI, Net Banking</p>
                  </div>
                  <div className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Recommended</div>
                </div>
              </Label>
            </div>

            <div className="flex items-center space-x-2 p-3 border rounded-lg">
              <RadioGroupItem value="cod" id="cod" />
              <Label htmlFor="cod" className="flex-1">
                <div>
                  <p className="font-medium">Cash on Delivery</p>
                  <p className="text-sm text-muted-foreground">Pay when your order is delivered</p>
                </div>
              </Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Submit Button */}
      <Button type="submit" size="lg" className="w-full bg-green-600 hover:bg-green-700" disabled={isProcessing}>
        {isProcessing ? "Processing..." : paymentMethod === "razorpay" ? "Proceed to Payment" : "Place Order (COD)"}
      </Button>
    </form>
  )
}
