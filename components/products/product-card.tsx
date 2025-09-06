import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Heart } from "lucide-react"

interface Product {
  id: string
  name: string
  slug: string
  images: string
  packSize: string | null
  mrp: number
  price: number
  stockQty: number
  category: {
    name: string
  }
}

interface ProductCardProps {
  product: Product
}

function formatPrice(priceInPaise: number) {
  return `₹${(priceInPaise / 100).toFixed(0)}`
}

function calculateDiscount(mrp: number, price: number) {
  return Math.round(((mrp - price) / mrp) * 100)
}

export function ProductCard({ product }: ProductCardProps) {
  const images = JSON.parse(product.images) as string[]
  const discount = calculateDiscount(product.mrp, product.price)
  const isOutOfStock = product.stockQty === 0

  return (
    <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-md transition-all duration-300">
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
              {isOutOfStock && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <Badge variant="destructive">Out of Stock</Badge>
                </div>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 h-8 w-8 bg-white/80 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Heart className="h-4 w-4" />
              </Button>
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
                    <span className="text-xs text-muted-foreground line-through">{formatPrice(product.mrp)}</span>
                  )}
                </div>
              </div>

              <Button size="sm" className="h-8 w-8 p-0 bg-green-600 hover:bg-green-700" disabled={isOutOfStock}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
