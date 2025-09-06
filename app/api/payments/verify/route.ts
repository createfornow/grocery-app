import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import crypto from "crypto"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { orderId, razorpayPaymentId, razorpayOrderId, razorpaySignature } = body

    // Verify signature
    const sign = razorpayOrderId + "|" + razorpayPaymentId
    const expectedSign = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!).update(sign).digest("hex")

    if (razorpaySignature === expectedSign) {
      // Update payment and order status
      await prisma.payment.updateMany({
        where: { orderId },
        data: {
          providerPaymentId: razorpayPaymentId,
          providerSignature: razorpaySignature,
          status: "SUCCESS",
        },
      })

      await prisma.order.update({
        where: { id: orderId },
        data: { status: "PAID" },
      })

      return NextResponse.json({ success: true })
    } else {
      // Update payment status to failed
      await prisma.payment.updateMany({
        where: { orderId },
        data: { status: "FAILED" },
      })

      return NextResponse.json({ success: false, error: "Invalid signature" }, { status: 400 })
    }
  } catch (error) {
    console.error("Payment verification error:", error)
    return NextResponse.json({ success: false, error: "Verification failed" }, { status: 500 })
  }
}
