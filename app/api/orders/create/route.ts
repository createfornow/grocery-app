import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import Razorpay from "razorpay"

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { items, address, paymentMethod, deliveryInstructions, subtotal } = body

    // Calculate totals
    const shipping = subtotal > 50000 ? 0 : 5000
    const tax = Math.round(subtotal * 0.05)
    const total = subtotal + shipping + tax

    // Create order in database
    const order = await prisma.order.create({
      data: {
        address: JSON.stringify(address),
        subtotal,
        shipping,
        tax,
        total,
        items: {
          create: items.map((item: any) => ({
            productId: item.id,
            name: item.name,
            qty: item.quantity,
            price: item.price,
            mrp: item.mrp,
            total: item.price * item.quantity,
          })),
        },
      },
    })

    if (paymentMethod === "razorpay") {
      // Create Razorpay order
      const razorpayOrder = await razorpay.orders.create({
        amount: total, // Amount in paise
        currency: "INR",
        receipt: order.id,
      })

      // Update order with Razorpay order ID
      await prisma.order.update({
        where: { id: order.id },
        data: {
          payments: {
            create: {
              providerOrderId: razorpayOrder.id,
              amount: total,
              status: "PENDING",
              raw: JSON.stringify(razorpayOrder),
            },
          },
        },
      })

      return NextResponse.json({
        id: order.id,
        amount: total,
        razorpayOrderId: razorpayOrder.id,
      })
    } else {
      // COD order
      await prisma.order.update({
        where: { id: order.id },
        data: { status: "PLACED" },
      })

      return NextResponse.json({
        id: order.id,
        amount: total,
      })
    }
  } catch (error) {
    console.error("Order creation error:", error)
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}
