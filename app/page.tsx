import { HeroSection } from "@/components/sections/hero-section"
import { CategoriesSection } from "@/components/sections/categories-section"
import { FeaturedProducts } from "@/components/sections/featured-products"
import { PromoBanners } from "@/components/sections/promo-banners"
import { prisma } from "@/lib/prisma"

async function getHomePageData() {
  const [categories, featuredProducts, banners] = await Promise.all([
    prisma.category.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" },
    }),
    prisma.product.findMany({
      where: { isActive: true },
      include: { category: true },
      take: 8,
      orderBy: { createdAt: "desc" },
    }),
    prisma.banner.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
    }),
  ])

  return { categories, featuredProducts, banners }
}

export default async function HomePage() {
  const { categories, featuredProducts, banners } = await getHomePageData()

  return (
    <div className="flex flex-col">
      <HeroSection banners={banners.filter((b) => b.placement === "HERO")} />
      <CategoriesSection categories={categories} />
      <FeaturedProducts products={featuredProducts} />
      <PromoBanners banners={banners.filter((b) => b.placement === "PRIMARY_CAROUSEL")} />
    </div>
  )
}
