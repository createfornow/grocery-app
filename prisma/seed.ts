import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Seeding database...")

  // Create admin user
  const hashedPassword = await bcrypt.hash("Ravi@123", 12)
  const admin = await prisma.user.upsert({
    where: { email: "ravi@gmail.com" },
    update: {},
    create: {
      email: "ravi@gmail.com",
      name: "Ravi Admin",
      password: hashedPassword,
      role: "ADMIN",
    },
  })

  console.log("👤 Created admin user:", admin.email)

  // Create categories
  const categories = [
    {
      name: "Fresh Produce",
      slug: "fresh-produce",
      imageUrl: "/fresh-produce-abundance.png",
    },
    {
      name: "Dairy & Eggs",
      slug: "dairy-eggs",
      imageUrl: "/milk-and-dairy-products.jpg",
    },
    {
      name: "Bakery",
      slug: "bakery",
      imageUrl: "/bread-and-bakery-items.jpg",
    },
    {
      name: "Pantry Staples",
      slug: "pantry-staples",
      imageUrl: "/rice-grains-and-pantry-items.jpg",
    },
    {
      name: "Beverages",
      slug: "beverages",
      imageUrl: "/drinks-and-beverages.jpg",
    },
    {
      name: "Snacks & Sweets",
      slug: "snacks-sweets",
      imageUrl: "/snacks-and-sweets.jpg",
    },
    {
      name: "Personal Care",
      slug: "personal-care",
      imageUrl: "/personal-care-products-collection.png",
    },
    {
      name: "Home & Kitchen",
      slug: "home-kitchen",
      imageUrl: "/kitchen-and-home-supplies.jpg",
    },
  ]

  const createdCategories = []
  for (const category of categories) {
    const created = await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    })
    createdCategories.push(created)
  }

  console.log("📂 Created categories:", createdCategories.length)

  // Create products
  const products = [
    // Fresh Produce
    {
      name: "Organic Apples",
      slug: "organic-apples",
      description: "Fresh and crisp organic apples, perfect for snacking",
      brand: "FreshFarms",
      categoryId: createdCategories[0].id,
      images: JSON.stringify(["/fresh-red-apples.png"]),
      packSize: "1 kg",
      unit: "kg",
      mrp: 29900, // ₹299
      price: 25000, // ₹250
      stockQty: 50,
    },
    {
      name: "Ripe Bananas",
      slug: "ripe-bananas",
      description: "Sweet and ripe bananas, rich in potassium",
      brand: "FreshFarms",
      categoryId: createdCategories[0].id,
      images: JSON.stringify(["/yellow-ripe-bananas.jpg"]),
      packSize: "1 kg",
      unit: "kg",
      mrp: 8000, // ₹80
      price: 7000, // ₹70
      stockQty: 75,
    },
    {
      name: "Fresh Avocados",
      slug: "fresh-avocados",
      description: "Premium quality avocados, perfect for healthy meals",
      brand: "FreshFarms",
      categoryId: createdCategories[0].id,
      images: JSON.stringify(["/fresh-green-avocados.jpg"]),
      packSize: "2 pcs",
      unit: "pcs",
      mrp: 34900, // ₹349
      price: 32000, // ₹320
      stockQty: 30,
    },
    {
      name: "Sweet Strawberries",
      slug: "sweet-strawberries",
      description: "Fresh and juicy strawberries, perfect for desserts",
      brand: "FreshFarms",
      categoryId: createdCategories[0].id,
      images: JSON.stringify(["/fresh-red-strawberries.jpg"]),
      packSize: "250g",
      unit: "g",
      mrp: 19900, // ₹199
      price: 18000, // ₹180
      stockQty: 25,
    },
    {
      name: "Crisp Lettuce",
      slug: "crisp-lettuce",
      description: "Fresh and crispy lettuce leaves for salads",
      brand: "FreshFarms",
      categoryId: createdCategories[0].id,
      images: JSON.stringify(["/fresh-green-lettuce.png"]),
      packSize: "1 head",
      unit: "head",
      mrp: 12000, // ₹120
      price: 10000, // ₹100
      stockQty: 40,
    },

    // Dairy & Eggs
    {
      name: "Whole Milk",
      slug: "whole-milk",
      description: "Fresh whole milk, rich in calcium and protein",
      brand: "DairyFresh",
      categoryId: createdCategories[1].id,
      images: JSON.stringify(["/vintage-milk-bottle.png"]),
      packSize: "1L",
      unit: "L",
      mrp: 6000, // ₹60
      price: 5500, // ₹55
      stockQty: 100,
    },
    {
      name: "Free-Range Eggs",
      slug: "free-range-eggs",
      description: "Farm fresh free-range eggs, dozen pack",
      brand: "FarmFresh",
      categoryId: createdCategories[1].id,
      images: JSON.stringify(["/dozen-eggs-in-carton.jpg"]),
      packSize: "12 pcs",
      unit: "pcs",
      mrp: 45000, // ₹450
      price: 42000, // ₹420
      stockQty: 60,
    },

    // Bakery
    {
      name: "Whole Wheat Bread",
      slug: "whole-wheat-bread",
      description: "Healthy whole wheat bread loaf",
      brand: "BreadCo",
      categoryId: createdCategories[2].id,
      images: JSON.stringify(["/whole-wheat-bread-loaf.jpg"]),
      packSize: "400g",
      unit: "g",
      mrp: 4500, // ₹45
      price: 4000, // ₹40
      stockQty: 80,
    },

    // Pantry Staples
    {
      name: "Basmati Rice",
      slug: "basmati-rice",
      description: "Premium quality basmati rice",
      brand: "RiceKing",
      categoryId: createdCategories[3].id,
      images: JSON.stringify(["/basmati-rice-grains.jpg"]),
      packSize: "5kg",
      unit: "kg",
      mrp: 50000, // ₹500
      price: 45000, // ₹450
      stockQty: 40,
    },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    })
  }

  console.log("🛍️ Created products:", products.length)

  // Create banners
  const banners = [
    {
      title: "Fresh Groceries Delivered",
      imageUrl: "/fresh-groceries-delivery-banner.jpg",
      targetUrl: "/category/fresh-produce",
      placement: "HERO",
    },
    {
      title: "Up to 50% Off",
      imageUrl: "/grocery-discount-offer-banner.jpg",
      targetUrl: "/deals",
      placement: "PRIMARY_CAROUSEL",
    },
    {
      title: "Buy 2 Get 1 Free",
      imageUrl: "/buy-2-get-1-free-offer-banner.jpg",
      targetUrl: "/deals",
      placement: "PRIMARY_CAROUSEL",
    },
  ]

  for (const banner of banners) {
    await prisma.banner.upsert({
      where: { title: banner.title },
      update: {},
      create: banner,
    })
  }

  console.log("🎯 Created banners:", banners.length)

  // Create sample coupons
  const coupons = [
    {
      code: "WELCOME10",
      type: "PERCENT",
      value: 10, // 10%
      minOrder: 50000, // ₹500
      maxDiscount: 10000, // ₹100
      startAt: new Date(),
      endAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      usageLimit: 100,
    },
    {
      code: "FLAT50",
      type: "FLAT",
      value: 5000, // ₹50
      minOrder: 30000, // ₹300
      startAt: new Date(),
      endAt: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days from now
      usageLimit: 50,
    },
  ]

  for (const coupon of coupons) {
    await prisma.coupon.upsert({
      where: { code: coupon.code },
      update: {},
      create: coupon,
    })
  }

  console.log("🎫 Created coupons:", coupons.length)

  console.log("✅ Database seeded successfully!")
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
