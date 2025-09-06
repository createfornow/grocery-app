"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Edit, Trash2 } from "lucide-react"

interface Coupon {
  id: string
  code: string
  discountType: string
  discountValue: number
  minOrderValue: number | null
  maxDiscount: number | null
  isActive: boolean
  expiresAt: string | null
}

interface CouponsTableProps {
  coupons: Coupon[]
}

function formatPrice(priceInPaise: number) {
  return `₹${(priceInPaise / 100).toFixed(0)}`
}

export function CouponsTable({ coupons }: CouponsTableProps) {
  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Discount</TableHead>
              <TableHead>Min Order</TableHead>
              <TableHead>Max Discount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Expires</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {coupons.map((coupon) => (
              <TableRow key={coupon.id}>
                <TableCell>
                  <p className="font-mono font-medium">{coupon.code}</p>
                </TableCell>
                <TableCell>
                  <p className="font-medium">
                    {coupon.discountType === "PERCENTAGE"
                      ? `${coupon.discountValue}%`
                      : formatPrice(coupon.discountValue)}
                  </p>
                </TableCell>
                <TableCell>
                  <p className="text-sm">{coupon.minOrderValue ? formatPrice(coupon.minOrderValue) : "No minimum"}</p>
                </TableCell>
                <TableCell>
                  <p className="text-sm">{coupon.maxDiscount ? formatPrice(coupon.maxDiscount) : "No limit"}</p>
                </TableCell>
                <TableCell>
                  <Badge variant={coupon.isActive ? "secondary" : "outline"}>
                    {coupon.isActive ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <p className="text-sm">
                    {coupon.expiresAt ? new Date(coupon.expiresAt).toLocaleDateString() : "No expiry"}
                  </p>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-4 w-4 text-red-500" />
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
