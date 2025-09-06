import { notFound } from "next/navigation"
import Image from "next/image"
import { Breadcrumbs } from "@/components/ui/breadcrumbs"
import { ProductActions } from "@/components/products/product-actions"
import { RelatedProducts } from "@/components/products/related-products"
import { Badge } from "@/components/ui/badge"
import { prisma } from "@/lib/prisma"

interface ProductPageProps {
  params: {
    slug: string
  }
}

async function getProductWithRelated(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug, isActive: true },
    include: { category: true },
  })

  if (!product) {
    return null
  }

  const relatedProducts = await prisma.product.findMany({
    where: {
      categoryId: product.categoryId,
      isActive: true,
      id: { not: product.id },
    },
    include: { category: true },
    take: 4,
  })

  return { product, relatedProducts }
}

function formatPrice(priceInPaise: number) {
  return `₹${(priceInPaise / 100).toFixed(0)}`
}

function calculateDiscount(mrp: number, price: number) {
  return Math.round(((mrp - price) / mrp) * 100)
}

export default async function ProductPage({ params }: ProductPageProps) {
  const data = await getProductWithRelated(params.slug)

  if (!data) {
    notFound()
  }

  const { product, relatedProducts } = data
  const images = JSON.parse(product.images) as string[]
  const discount = calculateDiscount(product.mrp, product.price)

  return (
    <div className="container px-4 py-6">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories" },
          { label: product.category.name, href: `/category/${product.category.slug}` },
          { label: product.name, href: `/product/${product.slug}` },
        ]}
      />

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-lg border">
            <Image
              src={images[0] || "/placeholder.svg?height=500&width=500"}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
            {discount > 0 && (
              <Badge className="absolute top-4 left-4 bg-red-500 hover:bg-red-600">{discount}% OFF</Badge>
            )}
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {images.slice(1, 5).map((image, index) => (
                <div key={index} className="relative aspect-square overflow-hidden rounded border">
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} ${index + 2}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <p className="text-sm text-muted-foreground mb-2">{product.category.name}</p>
            <h1 className="text-3xl font-bold text-balance">{product.name}</h1>
            {product.brand && <p className="text-lg text-muted-foreground mt-1">by {product.brand}</p>}
          </div>

          {product.description && (
            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground text-pretty">{product.description}</p>
            </div>
          )}

          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold">{formatPrice(product.price)}</span>
              {product.mrp > product.price && (
                <>
                  <span className="text-lg text-muted-foreground line-through">{formatPrice(product.mrp)}</span>
                  <Badge variant="destructive">{discount}% OFF</Badge>
                </>
              )}
            </div>
            {product.packSize && <p className="text-sm text-muted-foreground">Pack size: {product.packSize}</p>}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-medium">Availability:</span>
              <span className={product.stockQty > 0 ? "text-green-600" : "text-red-600"}>
                {product.stockQty > 0 ? `In Stock (${product.stockQty} available)` : "Out of Stock"}
              </span>
            </div>
          </div>

          <ProductActions product={product} />

          <div className="border-t pt-6 space-y-3">
            <h3 className="font-semibold">Product Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Category:</span>
                <span className="ml-2">{product.category.name}</span>
              </div>
              {product.brand && (
                <div>
                  <span className="text-muted-foreground">Brand:</span>
                  <span className="ml-2">{product.brand}</span>
                </div>
              )}
              {product.packSize && (
                <div>
                  <span className="text-muted-foreground">Pack Size:</span>
                  <span className="ml-2">{product.packSize}</span>
                </div>
              )}
              {product.unit && (
                <div>
                  <span className="text-muted-foreground">Unit:</span>
                  <span className="ml-2">{product.unit}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <RelatedProducts products={relatedProducts} />
        </div>
      )}
    </div>
  )
}

export async function generateStaticParams() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    select: { slug: true },
  })

  return products.map((product) => ({
    slug: product.slug,
  }))
}
