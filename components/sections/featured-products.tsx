import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AddToCartButton } from "@/components/products/add-to-cart-button"

interface Product {
  id: string
  name: string
  slug: string
  images: string
  packSize: string | null
  mrp: number
  price: number
  category: {
    name: string
  }
}

interface FeaturedProductsProps {
  products: Product[]
}

function formatPrice(priceInPaise: number) {
  return `₹${(priceInPaise / 100).toFixed(0)}`
}

function calculateDiscount(mrp: number, price: number) {
  return Math.round(((mrp - price) / mrp) * 100)
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-balance mb-2">Featured Products</h2>
            <p className="text-muted-foreground">Handpicked items just for you</p>
          </div>
          <Button variant="outline" asChild className="hidden sm:flex bg-transparent">
            <Link href="/products">View All</Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => {
            const images = JSON.parse(product.images) as string[]
            const discount = calculateDiscount(product.mrp, product.price)

            return (
              <Card
                key={product.id}
                className="group overflow-hidden border-0 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <Link href={`/product/${product.slug}`}>
                      <div className="relative aspect-square">
                        <Image
                          src={images[0] || "/placeholder.svg?height=200&width=200"}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        {discount > 0 && (
                          <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">{discount}% OFF</Badge>
                        )}
                      </div>
                    </Link>

                    <div className="p-3 space-y-2">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">{product.category.name}</p>
                        <Link href={`/product/${product.slug}`}>
                          <h3 className="font-medium text-sm line-clamp-2 hover:text-green-600 transition-colors">
                            {product.name}
                          </h3>
                        </Link>
                        {product.packSize && <p className="text-xs text-muted-foreground">{product.packSize}</p>}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm">{formatPrice(product.price)}</span>
                            {product.mrp > product.price && (
                              <span className="text-xs text-muted-foreground line-through">
                                {formatPrice(product.mrp)}
                              </span>
                            )}
                          </div>
                        </div>

                        <AddToCartButton product={product} />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-8 sm:hidden">
          <Button variant="outline" asChild>
            <Link href="/products">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
