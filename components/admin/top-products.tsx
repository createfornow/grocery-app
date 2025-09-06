import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface TopProduct {
  name: string
  _sum: {
    qty: number | null
    total: number | null
  }
}

interface TopProductsProps {
  products: TopProduct[]
}

function formatPrice(priceInPaise: number) {
  return `₹${(priceInPaise / 100).toFixed(0)}`
}

export function TopProducts({ products }: TopProductsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Selling Products</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {products.map((product, index) => (
            <div key={product.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600 text-sm font-medium">
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm text-muted-foreground">{product._sum.qty || 0} units sold</p>
                </div>
              </div>
              <p className="font-semibold">{formatPrice(product._sum.total || 0)}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
