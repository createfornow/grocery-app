import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SalesChart } from "@/components/admin/sales-chart"
import { prisma } from "@/lib/prisma"

async function getAnalyticsData() {
  const [totalRevenue, totalOrders, avgOrderValue, topCategories, recentSales] = await Promise.all([
    prisma.order.aggregate({
      _sum: { total: true },
      where: { status: { in: ["PAID", "DELIVERED"] } },
    }),
    prisma.order.count(),
    prisma.order.aggregate({
      _avg: { total: true },
      where: { status: { in: ["PAID", "DELIVERED"] } },
    }),
    prisma.orderItem.groupBy({
      by: ["categoryId"],
      _sum: { total: true, qty: true },
      orderBy: { _sum: { total: "desc" } },
      take: 5,
    }),
    prisma.order.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      select: { total: true, createdAt: true },
    }),
  ])

  return {
    totalRevenue: totalRevenue._sum.total || 0,
    totalOrders,
    avgOrderValue: avgOrderValue._avg.total || 0,
    topCategories,
    recentSales,
  }
}

export default async function AnalyticsPage() {
  const data = await getAnalyticsData()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Analytics</h1>
        <p className="text-gray-600 dark:text-gray-400">Detailed insights and reports</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{(data.totalRevenue / 100).toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalOrders.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{(data.avgOrderValue / 100).toFixed(0)}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SalesChart />
        <Card>
          <CardHeader>
            <CardTitle>Recent Sales Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {data.recentSales.map((sale, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span>{new Date(sale.createdAt).toLocaleDateString()}</span>
                  <span>₹{(sale.total / 100).toFixed(0)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
