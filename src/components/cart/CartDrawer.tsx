"use client"

import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Loader2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useSession } from "next-auth/react"
import { useCartStore } from "@/store/cart"

export function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { cart, isLoading, initCart, updateQuantity, removeItem } = useCartStore()

  const { data: session } = useSession()

  useEffect(() => {
    if (isOpen && !cart && !isLoading) {
      const token = (session?.user as any)?.accessToken
      initCart(token)
    }
  }, [isOpen, cart, isLoading, session, initCart])

  const items = cart?.items || []
  const subtotal = cart?.subtotal || 0

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-[440px] bg-white shadow-2xl z-[110] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-[14px] bg-orange-50 flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6 text-brand-500" />
                </div>
                <div>
                  <h2 className="font-outfit font-black text-[22px] text-slate-900 tracking-tight leading-none mb-1">Your Cart</h2>
                  <p className="text-slate-500 text-sm font-semibold">{items.length} item{items.length !== 1 ? "s" : ""}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {isLoading && !cart ? (
                <div className="h-full flex items-center justify-center">
                  <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
                </div>
              ) : items.length === 0 ? (
                <motion.div
                   initial={{ opacity: 0, scale: 0.95 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="flex flex-col items-center justify-center h-full gap-5 text-center mt-12"
                 >
                   <div className="w-32 h-32 rounded-full bg-slate-50 flex flex-col items-center justify-center mb-2">
                     <ShoppingBag className="w-14 h-14 text-slate-300 mb-2" />
                   </div>
                   <h3 className="font-outfit font-black text-2xl text-slate-900 tracking-tight">Your cart is empty</h3>
                   <p className="text-slate-500 font-medium px-6 -mt-2">Looks like you haven&apos;t added anything to your cart yet.</p>
                   <Link href="/products" onClick={onClose} className="btn-primary mt-4 shadow-glow px-8 py-3.5">
                     Start Shopping
                   </Link>
                 </motion.div>
              ) : (
                <div className="flex flex-col gap-4">
                  <AnimatePresence>
                    {items.map((item: any) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex gap-4 p-4 rounded-[1.25rem] border border-slate-100 bg-white hover:border-brand-200 hover:shadow-lg hover:shadow-brand-500/5 transition-all group"
                      >
                        {/* Image */}
                        <div className="w-[88px] h-[88px] rounded-2xl overflow-hidden bg-slate-50 flex-shrink-0 relative border border-slate-100">
                          {item.thumbnail ? (
                            <Image src={item.thumbnail} alt={item.title} fill className="object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <ShoppingBag className="w-8 h-8 text-slate-300" />
                            </div>
                          )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 flex flex-col justify-between py-0.5">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div>
                               <p className="font-bold text-[15px] text-slate-900 leading-snug line-clamp-2">{item.title}</p>
                               <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">{item.description}</p>
                            </div>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between mt-auto">
                            {/* Quantity */}
                            <div className="flex items-center border-[1.5px] border-slate-200 rounded-xl bg-slate-50 p-1">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-7 h-7 flex items-center justify-center text-slate-500 hover:bg-white hover:text-slate-800 rounded-lg transition-colors hover:shadow-sm"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-8 text-center text-[13px] font-black">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-7 h-7 flex items-center justify-center text-slate-500 hover:bg-white hover:text-slate-800 rounded-lg transition-colors hover:shadow-sm"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            {/* Price */}
                            <span className="font-outfit font-black text-[17px] text-slate-900">
                             ₹{item.unit_price.toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 bg-slate-50 border-t border-slate-200 flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[15px] text-slate-500 uppercase tracking-widest">Subtotal</span>
                  <span className="font-outfit font-black text-2xl text-slate-900 tracking-tight">₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                
                {subtotal < 500 && (
                  <div className="px-4 py-3 rounded-xl bg-orange-50 border border-brand-200">
                    <p className="text-[13px] font-bold text-brand-600 text-center tracking-wide">
                      Add <span className="text-brand-700">₹{(500 - subtotal).toLocaleString("en-IN")}</span> more for FREE shipping!
                    </p>
                  </div>
                )}

                <Link href="/cart" onClick={onClose} className="btn-primary w-full justify-center py-4.5 text-[17px] shadow-glow flex items-center gap-2 group">
                  Proceed to Checkout
                  <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                     <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
                <div className="flex items-center justify-center">
                    <button onClick={onClose} className="text-[13px] font-bold text-slate-500 hover:text-slate-800 transition-colors uppercase tracking-widest">
                    Continue Shopping
                    </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
