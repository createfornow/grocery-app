interface OrderData {
  items: any[]
  address: any
  paymentMethod: string
  deliveryInstructions?: string
  subtotal: number
}

declare global {
  interface Window {
    Razorpay: any
  }
}

export async function processPayment(orderData: OrderData) {
  try {
    // Create order on backend
    const response = await fetch("/api/orders/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderData),
    })

    const order = await response.json()

    if (!response.ok) {
      throw new Error(order.error || "Failed to create order")
    }

    // Initialize Razorpay
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: "INR",
      name: "FreshFoods",
      description: "Grocery Order Payment",
      order_id: order.razorpayOrderId,
      handler: async (response: any) => {
        // Verify payment on backend
        const verifyResponse = await fetch("/api/payments/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            orderId: order.id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpayOrderId: response.razorpay_order_id,
            razorpaySignature: response.razorpay_signature,
          }),
        })

        const verifyResult = await verifyResponse.json()

        if (verifyResult.success) {
          // Clear cart and redirect to success page
          window.location.href = `/checkout/success?orderId=${order.id}`
        } else {
          alert("Payment verification failed. Please contact support.")
        }
      },
      prefill: {
        name: orderData.address.fullName,
        email: orderData.address.email,
        contact: orderData.address.phone,
      },
      theme: {
        color: "#16a34a", // Green color
      },
    }

    const razorpay = new window.Razorpay(options)
    razorpay.open()
  } catch (error) {
    console.error("Payment processing error:", error)
    alert("Payment processing failed. Please try again.")
  }
}

// Load Razorpay script
export function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true)
      return
    }

    const script = document.createElement("script")
    script.src = "https://checkout.razorpay.com/v1/checkout.js"
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}
