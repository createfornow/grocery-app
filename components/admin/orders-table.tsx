"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Eye, Edit } from "lucide-react"

interface Order {
  id: string
  total: number
  status: string
  createdAt: string
  user?: { name: string | null; email: string | null }
  items: { name: string }[]
  _count: { items: number }
}

interface OrdersTableProps {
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

export function OrdersTable({ orders }: OrdersTableProps) {
  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>
                  <p className="font-medium">#{order.id.slice(-8).toUpperCase()}</p>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{order.user?.name || "Guest"}</p>
                    <p className="text-sm text-muted-foreground">{order.user?.email}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{order._count.items} items</p>
                    <p className="text-sm text-muted-foreground">{order.items[0]?.name}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <p className="font-medium">{formatPrice(order.total)}</p>
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                </TableCell>
                <TableCell>
                  <p className="text-sm">{new Date(order.createdAt).toLocaleDateString()}</p>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/admin/orders/${order.id}`}>
                        <Eye className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/admin/orders/${order.id}/edit`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
