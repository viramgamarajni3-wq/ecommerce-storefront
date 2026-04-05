import { create } from "zustand"
import { persist } from "zustand/middleware"
import { medusaClient } from "@/lib/medusa"
import toast from "react-hot-toast"

interface CartState {
  cartId: string | null
  cart: any | null
  isOpen: boolean
  isLoading: boolean

  // Actions
  initCart: (token?: string) => Promise<void>
  addItem: (variantId: string, quantity: number) => Promise<void>
  removeItem: (lineId: string) => Promise<void>
  updateQuantity: (lineId: string, quantity: number) => Promise<void>
  clearCart: () => void
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cartId: null,
      cart: null,
      isOpen: false,
      isLoading: false,

      initCart: async (token?: string) => {
        const { cartId, isLoading, cart } = get()
        
        // Block consecutive calls while one is in progress
        if (isLoading) return

        // Set the token globally on the medusa client - standard medusa-js way
        if (token) {
          medusaClient.setToken(token)
        } else {
          medusaClient.setToken("")
        }
        
        // If we already have a loaded cart that matches the session state (guest or auth), skip
        // This prevents re-initialization on every render
        if (cart && cartId) {
          // If we have a cart but no token, and it's already a guest cart (or we're just checking), skip
          if (!token) return
          // If we have a token and the cart is already associated with this user, skip (check for user_id in cart)
          if (token && cart.user_id) return
        }

        set({ isLoading: true })
        try {
          if (cartId) {
            try {
              const { cart: retrievedCart } = await medusaClient.carts.retrieve(cartId)
              set({ cart: retrievedCart, isLoading: false })
              console.log("[CART] Successfully retrieved existing cart:", cartId)
              return
            } catch (err: any) {
              console.warn("[CART] Failed to retrieve cart, might be expired:", cartId, err.message)
              // If cart is not found (404), we continue to create a new one. 
              // For other errors (CORS, 500), we stop to avoid loops.
              if (err?.response?.status !== 404) {
                set({ isLoading: false })
                return
              }
            }
          }
          
          console.log("[CART] Creating new cart...")
          const { cart: newCart } = await medusaClient.carts.create()
          set({ cartId: newCart.id, cart: newCart, isLoading: false })
        } catch (error: any) {
          console.error("[CART] Final initialization failure:", error)
          set({ isLoading: false })
        }
      },

      addItem: async (variantId, quantity) => {
        set({ isLoading: true })
        try {
          let { cartId } = get()
          if (!cartId) {
            const { cart } = await medusaClient.carts.create()
            cartId = cart.id
            set({ cartId, cart })
          }
          const { cart } = await medusaClient.carts.lineItems.create(cartId, { variant_id: variantId, quantity })
          set({ cart, isOpen: true, isLoading: false })
          toast.success("Added to cart!")
        } catch (error) {
          console.error("Failed to add item", error)
          toast.error("Failed to add item")
          set({ isLoading: false })
        }
      },

      removeItem: async (lineId) => {
        const { cartId } = get()
        if (!cartId) return
        set({ isLoading: true })
        try {
          const { cart } = await medusaClient.carts.lineItems.delete(cartId, lineId)
          set({ cart, isLoading: false })
        } catch (error) {
          console.error("Failed to remove item", error)
          set({ isLoading: false })
        }
      },

      updateQuantity: async (lineId, quantity) => {
        const { cartId } = get()
        if (!cartId) return
        if (quantity <= 0) {
          return get().removeItem(lineId)
        }
        set({ isLoading: true })
        try {
          const { cart } = await medusaClient.carts.lineItems.update(cartId, lineId, { quantity })
          set({ cart, isLoading: false })
        } catch (error) {
          console.error("Failed to update quantity", error)
          set({ isLoading: false })
        }
      },

      clearCart: () => set({ cartId: null, cart: null }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set(state => ({ isOpen: !state.isOpen })),
    }),
    {
      name: "medusa-cart",
      partialize: (state) => ({ cartId: state.cartId }), // Only persist cartId
    }
  )
)
