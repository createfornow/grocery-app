import { prisma } from "../lib/prisma"
import bcrypt from "bcryptjs"

async function verifyAdmin() {
  try {
    console.log("🔍 Checking database connection...")

    // Check if admin user exists
    const adminUser = await prisma.user.findUnique({
      where: { email: "ravi@gmail.com" },
    })

    if (!adminUser) {
      console.log("❌ Admin user not found in database")
      console.log("💡 Run: npx prisma db seed")
      return
    }

    console.log("✅ Admin user found:", adminUser.email)
    console.log("👤 Role:", adminUser.role)

    // Test password
    const isPasswordValid = await bcrypt.compare("Ravi@123", adminUser.password)
    console.log("🔐 Password test:", isPasswordValid ? "✅ Valid" : "❌ Invalid")

    if (!isPasswordValid) {
      console.log("💡 Password hash might be corrupted. Re-run seed script.")
    }

    // Check total users
    const userCount = await prisma.user.count()
    console.log("👥 Total users in database:", userCount)
  } catch (error) {
    console.error("❌ Database error:", error)
    console.log("💡 Make sure to run: npx prisma db push")
  } finally {
    await prisma.$disconnect()
  }
}

verifyAdmin()
