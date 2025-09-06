"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Mock data - in real app, this would come from props or API
const salesData = [
  { name: "Mon", sales: 12000 },
  { name: "Tue", sales: 19000 },
  { name: "Wed", sales: 15000 },
  { name: "Thu", sales: 22000 },
  { name: "Fri", sales: 28000 },
  { name: "Sat", sales: 35000 },
  { name: "Sun", sales: 31000 },
]

export function SalesChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Sales</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value) => [`₹${Number(value).toLocaleString()}`, "Sales"]} />
            <Bar dataKey="sales" fill="#16a34a" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
