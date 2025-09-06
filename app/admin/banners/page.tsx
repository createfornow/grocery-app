import { BannersTable } from "@/components/admin/banners-table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search } from "lucide-react"
import { prisma } from "@/lib/prisma"

async function getBanners() {
  return await prisma.banner.findMany({
    orderBy: { createdAt: "desc" },
  })
}

export default async function BannersPage() {
  const banners = await getBanners()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Banners</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage promotional banners</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <Plus className="mr-2 h-4 w-4" />
          Add Banner
        </Button>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search banners..." className="pl-10" />
        </div>
      </div>

      <BannersTable banners={banners} />
    </div>
  )
}
