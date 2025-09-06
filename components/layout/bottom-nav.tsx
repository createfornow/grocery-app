"use client"

import { Home, Grid3X3, ShoppingCart, User } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { useCartStore } from "@/store/cart"

export function BottomNav() {
  const pathname = usePathname()
  const { getItemCount } = useCartStore()
  const cartCount = getItemCount()

  const navItems = [
    {
      href: "/",
      label: "Home",
      icon: Home,
    },
    {
      href: "/categories",
      label: "Categories",
      icon: Grid3X3,
    },
    {
      href: "/cart",
      label: "Cart",
      icon: ShoppingCart,
      badge: cartCount, // Use real cart count
    },
    {
      href: "/account",
      label: "Account",
      icon: User,
    },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden">
      <div className="grid grid-cols-4 gap-1 px-2 py-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 rounded-lg px-3 py-2 text-xs transition-colors",
                isActive
                  ? "bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <div className="relative">
                <Icon className="h-5 w-5" />
                {item.badge && item.badge > 0 && (
                  <Badge variant="destructive" className="absolute -right-2 -top-2 h-4 w-4 rounded-full p-0 text-xs">
                    {item.badge}
                  </Badge>
                )}
              </div>
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
