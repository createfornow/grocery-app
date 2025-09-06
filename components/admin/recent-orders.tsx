import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Order {
  id: string
  total: number
  status: string
  createdAt: string
  user?: { name: string | null; email: string | null }
  items: { name: string }[]
}

interface RecentOrdersProps {
  orders: Order[]
}

function formatPrice(priceInPaise: number) {
  return `₹${(priceInPaise / 100).toFixed(0)}`
}

function getStatusColor(status: string) {
  switch (status) {
    case "PLACED":
      return "bg-yellow-100 text-yellow-800"
    case "PAID":
      return "bg-blue-100 text-blue-800"
    case "PACKED":
      return "bg-purple-100 text-purple-800"
    case "SHIPPED":
      return "bg-orange-100 text-orange-800"
    case "DELIVERED":
      return "bg-green-100 text-green-800"
    case "CANCELLED":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function RecentOrders({ orders }: RecentOrdersProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Orders</CardTitle>
        <Button variant="outline" size="sm" asChild>
          <Link href="/admin/orders">View All</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium">#{order.id.slice(-8).toUpperCase()}</p>
                  <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {order.user?.name || "Guest"} • {order.items[0]?.name}
                  {order.items.length > 1 && ` +${order.items.length - 1} more`}
                </p>
                <p className="text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">{formatPrice(order.total)}</p>
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/admin/orders/${order.id}`}>View</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
