import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface CartItem {
  id: string
  name: string
  slug: string
  image: string
  price: number
  mrp: number
  quantity: number
  packSize?: string
  category: string
  stockQty: number
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: any) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  openCart: () => void
  closeCart: () => void
  getItemCount: () => number
  getSubtotal: () => number
  getTotalSavings: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product) => {
        const items = get().items
        const existingItem = items.find((item) => item.id === product.id)

        if (existingItem) {
          // Update quantity if item already exists
          set({
            items: items.map((item) =>
              item.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, item.stockQty) } : item,
            ),
          })
        } else {
          // Add new item
          const images = JSON.parse(product.images) as string[]
          const newItem: CartItem = {
            id: product.id,
            name: product.name,
            slug: product.slug,
            image: images[0] || "/placeholder.svg",
            price: product.price,
            mrp: product.mrp,
            quantity: 1,
            packSize: product.packSize,
            category: product.category.name,
            stockQty: product.stockQty,
          }
          set({ items: [...items, newItem] })
        }
      },

      removeItem: (productId) => {
        set({ items: get().items.filter((item) => item.id !== productId) })
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }

        set({
          items: get().items.map((item) =>
            item.id === productId ? { ...item, quantity: Math.min(quantity, item.stockQty) } : item,
          ),
        })
      },

      clearCart: () => {
        set({ items: [] })
      },

      openCart: () => {
        set({ isOpen: true })
      },

      closeCart: () => {
        set({ isOpen: false })
      },

      getItemCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },

      getSubtotal: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0)
      },

      getTotalSavings: () => {
        return get().items.reduce((total, item) => total + (item.mrp - item.price) * item.quantity, 0)
      },
    }),
    {
      name: "cart-storage",
    },
  ),
)
