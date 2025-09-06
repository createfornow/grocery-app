import { ProductForm } from "@/components/admin/product-form"
import { prisma } from "@/lib/prisma"

async function getCategories() {
  return await prisma.category.findMany({
    orderBy: { name: "asc" },
  })
}

export default async function NewProductPage() {
  const categories = await getCategories()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Add New Product</h1>
        <p className="text-gray-600 dark:text-gray-400">Create a new product for your store</p>
      </div>

      <ProductForm categories={categories} />
    </div>
  )
}
