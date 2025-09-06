import { notFound } from "next/navigation"
import { Suspense } from "react"
import { ProductGrid } from "@/components/products/product-grid"
import { ProductFilters } from "@/components/products/product-filters"
import { Breadcrumbs } from "@/components/ui/breadcrumbs"
import { prisma } from "@/lib/prisma"

interface CategoryPageProps {
  params: {
    slug: string
  }
  searchParams: {
    sort?: string
    minPrice?: string
    maxPrice?: string
    brand?: string
  }
}

async function getCategoryWithProducts(slug: string, searchParams: CategoryPageProps["searchParams"]) {
  const category = await prisma.category.findUnique({
    where: { slug, isActive: true },
  })

  if (!category) {
    return null
  }

  // Build where clause for products
  const where: any = {
    categoryId: category.id,
    isActive: true,
  }

  // Price filters
  if (searchParams.minPrice || searchParams.maxPrice) {
    where.price = {}
    if (searchParams.minPrice) {
      where.price.gte = Number.parseInt(searchParams.minPrice) * 100 // Convert to paise
    }
    if (searchParams.maxPrice) {
      where.price.lte = Number.parseInt(searchParams.maxPrice) * 100 // Convert to paise
    }
  }

  // Brand filter
  if (searchParams.brand) {
    where.brand = searchParams.brand
  }

  // Build orderBy clause
  let orderBy: any = { createdAt: "desc" }
  switch (searchParams.sort) {
    case "price-low":
      orderBy = { price: "asc" }
      break
    case "price-high":
      orderBy = { price: "desc" }
      break
    case "name":
      orderBy = { name: "asc" }
      break
    case "newest":
      orderBy = { createdAt: "desc" }
      break
  }

  const [products, brands] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { category: true },
      orderBy,
    }),
    prisma.product.findMany({
      where: { categoryId: category.id, isActive: true },
      select: { brand: true },
      distinct: ["brand"],
    }),
  ])

  return {
    category,
    products,
    brands: brands.map((p) => p.brand).filter(Boolean) as string[],
  }
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const data = await getCategoryWithProducts(params.slug, searchParams)

  if (!data) {
    notFound()
  }

  const { category, products, brands } = data

  return (
    <div className="container px-4 py-6">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories" },
          { label: category.name, href: `/category/${category.slug}` },
        ]}
      />

      <div className="mt-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-balance">{category.name}</h1>
            <p className="text-muted-foreground mt-2">{products.length} products found</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Suspense fallback={<div>Loading filters...</div>}>
              <ProductFilters brands={brands} />
            </Suspense>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <Suspense fallback={<div>Loading products...</div>}>
              <ProductGrid products={products} />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}

export async function generateStaticParams() {
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    select: { slug: true },
  })

  return categories.map((category) => ({
    slug: category.slug,
  }))
}
