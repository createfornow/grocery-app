import { ProductCard } from "./product-card"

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

interface RelatedProductsProps {
  products: Product[]
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Related Products</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
