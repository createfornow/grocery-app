import { AdminStats } from "@/components/admin/admin-stats"
import { RecentOrders } from "@/components/admin/recent-orders"
import { SalesChart } from "@/components/admin/sales-chart"
import { TopProducts } from "@/components/admin/top-products"
import { prisma } from "@/lib/prisma"

async function getAdminStats() {
  const [totalOrders, totalRevenue, totalProducts, totalUsers, recentOrders, topProducts] = await Promise.all([
    prisma.order.count(),
    prisma.order.aggregate({
      _sum: { total: true },
      where: { status: { in: ["PAID", "DELIVERED"] } },
    }),
    prisma.product.count({ where: { isActive: true } }),
    prisma.user.count({ where: { role: "USER" } }),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { name: true, email: true } },
        items: { take: 1, select: { name: true } },
      },
    }),
    prisma.orderItem.groupBy({
      by: ["productId", "name"],
      _sum: { qty: true, total: true },
      orderBy: { _sum: { qty: "desc" } },
      take: 5,
    }),
  ])

  return {
    totalOrders,
    totalRevenue: totalRevenue._sum.total || 0,
    totalProducts,
    totalUsers,
    recentOrders,
    topProducts,
  }
}

export default async function AdminDashboard() {
  const stats = await getAdminStats()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Welcome to FreshFoods Admin Panel</p>
      </div>

      <AdminStats stats={stats} />

      <div className="grid gap-6 lg:grid-cols-2">
        <SalesChart />
        <TopProducts products={stats.topProducts} />
      </div>

      <RecentOrders orders={stats.recentOrders} />
    </div>
  )
}
