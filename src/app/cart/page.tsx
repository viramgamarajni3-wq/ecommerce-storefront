"use client"

import { useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ShoppingCart, Minus, Plus, Trash2, ArrowRight, Shield, CheckCircle2, Ticket, Loader2 } from "lucide-react"
import { useCartStore } from "@/store/cart"

export default function CartPage() {
  const { cart, isLoading, initCart, updateQuantity, removeItem } = useCartStore()

  useEffect(() => {
    if (!cart && !isLoading) {
      initCart()
    }
  }, [cart, isLoading, initCart])

  const items = cart?.items || []
  const subtotal = cart?.subtotal || 0
  const shippingAmount = subtotal >= 500 ? 0 : 49
  const taxAmount = cart?.tax_total || Math.round(subtotal * 0.18) // Medusa cart will have tax_total
  const total = cart?.total || (subtotal + shippingAmount + taxAmount)

  if (isLoading && !cart) {
    return (
      <div className="min-h-[600px] flex items-center justify-center bg-slate-50">
        <Loader2 className="w-12 h-12 text-brand-500 animate-spin" />
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[600px] flex flex-col items-center justify-center text-center px-6 bg-slate-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full"
        >
          <div className="w-40 h-40 mx-auto bg-white rounded-full flex items-center justify-center shadow-lg shadow-slate-200/50 mb-8 border border-slate-100">
            <ShoppingCart className="w-20 h-20 text-slate-300" />
          </div>
          <h1 className="font-outfit text-[40px] font-black text-slate-900 mb-4 tracking-tight leading-none">Your cart is empty</h1>
          <p className="text-slate-500 font-medium text-lg px-4 mb-10 leading-relaxed">
            Looks like you haven&apos;t added anything to your cart yet. Let&apos;s find something amazing!
          </p>
          <Link href="/products" className="btn-primary px-10 py-4.5 text-lg shadow-glow-lg rounded-[1.25rem]">
            Start Shopping Now
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-outfit text-3xl sm:text-[40px] font-black text-slate-900 mb-8 tracking-tight">Shopping Cart <span className="text-slate-400 font-medium text-[28px]">({items.length})</span></h1>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-4">
            <div className="bg-white rounded-[2rem] p-4 sm:p-8 border border-slate-200 shadow-sm flex flex-col gap-6">
              <AnimatePresence>
                {items.map((item: any) => (
                  <motion.div
                    key={item.id}
                    layout // Animate height changes
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col sm:flex-row gap-5 p-5 rounded-3xl border border-slate-100 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-500/5 transition-all group/item"
                  >
                    {/* Item Image */}
                    <Link href={`/products`} className="w-full sm:w-[140px] aspect-square rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 overflow-hidden relative isolate">
                      <div className="absolute inset-0 bg-brand-500/0 group-hover/item:bg-brand-500/5 transition-colors z-10" />
                      {item.thumbnail ? (
                        <Image src={item.thumbnail} alt={item.title} fill className="object-cover transition-transform duration-500 group-hover/item:scale-105" />
                      ) : (
                        <ShoppingCart className="w-10 h-10 text-slate-300" />
                      )}
                    </Link>

                    {/* Item Details */}
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start gap-4 mb-2">
                          <Link href={`/products`} className="flex-1">
                            <h3 className="font-bold text-lg text-slate-900 leading-tight group-hover/item:text-brand-600 transition-colors line-clamp-2">{item.title}</h3>
                          </Link>
                          {/* Price Desktop */}
                          <div className="hidden sm:block text-right">
                            <div className="font-outfit font-black text-[22px] text-slate-900 tracking-tight leading-none">
                              ₹{item.unit_price.toLocaleString("en-IN")}
                            </div>
                          </div>
                        </div>
                        <p className="text-[13px] font-bold text-slate-400 uppercase tracking-widest">{item.description}</p>
                      </div>

                      <div className="flex items-end justify-between mt-6 sm:mt-0">
                        {/* Price Mobile */}
                        <div className="sm:hidden text-left mb-1">
                          <div className="font-outfit font-black text-xl text-slate-900 tracking-tight">₹{item.unit_price.toLocaleString("en-IN")}</div>
                        </div>

                        {/* Controls */}
                        <div className="flex items-center gap-4 ml-auto sm:ml-0 overflow-hidden bg-slate-50 border-[1.5px] border-slate-200 rounded-xl p-1">
                           <button
                             onClick={() => updateQuantity(item.id, item.quantity - 1)}
                             className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-white hover:text-slate-800 rounded-lg transition-colors hover:shadow-sm"
                           >
                             <Minus className="w-4 h-4" />
                           </button>
                           <span className="w-8 text-center text-[15px] font-black">{item.quantity}</span>
                           <button
                             onClick={() => updateQuantity(item.id, item.quantity + 1)}
                             className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-white hover:text-slate-800 rounded-lg transition-colors hover:shadow-sm"
                           >
                             <Plus className="w-4 h-4" />
                           </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-4 w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 border-[1.5px] border-transparent hover:border-rose-100 transition-colors group/delete"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-5 h-5 group-hover/delete:scale-110 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm sticky top-24">
              <h2 className="font-outfit font-black text-2xl text-slate-900 mb-6 tracking-tight">Order Summary</h2>

               {/* Free Shipping Progress */}
               {subtotal < 500 ? (
                <div className="mb-8 bg-orange-50 border border-brand-200 rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
                      <Ticket className="w-5 h-5 text-brand-600" />
                    </div>
                    <p className="text-[14px] font-bold text-brand-700 leading-snug">
                      Add <span className="text-brand-900 font-black">₹{(500 - subtotal).toLocaleString("en-IN")}</span> more for FREE shipping!
                    </p>
                  </div>
                  <div className="h-2.5 w-full bg-orange-200/50 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-brand-400 to-brand-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(subtotal / 500) * 100}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ) : (
                <div className="mb-8 bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  </div>
                  <p className="text-[14px] font-bold text-emerald-700 leading-snug">
                    You have unlocked <span className="font-black text-emerald-800">FREE Shipping!</span>
                  </p>
                </div>
              )}

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-[15px] font-medium text-slate-500">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-800">₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-[15px] font-medium text-slate-500">
                  <span>Shipping</span>
                  <span className={`font-bold ${shippingAmount === 0 ? "text-emerald-500" : "text-slate-800"}`}>
                    {shippingAmount === 0 ? "FREE" : `₹${shippingAmount.toLocaleString("en-IN")}`}
                  </span>
                </div>
                <div className="flex justify-between text-[15px] font-medium text-slate-500">
                  <span>Estimated Tax</span>
                  <span className="font-bold text-slate-800">₹{taxAmount.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="h-px bg-slate-200 mb-6" />

              <div className="flex justify-between items-end mb-8">
                <span className="text-lg font-bold text-slate-900 font-outfit uppercase tracking-widest">Total</span>
                <span className="text-[34px] leading-none font-black text-slate-900 font-outfit tracking-tighter">₹{total.toLocaleString("en-IN")}</span>
              </div>

              <Link
                href="/checkout"
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-4.5 rounded-[1rem] font-bold text-[17px] bg-gradient-to-br from-brand-500 to-orange-600 text-white shadow-brand-500/30 shadow-xl hover:shadow-brand-500/40 transition-all group"
              >
                Proceed to Checkout
                <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                     <ArrowRight className="w-4 h-4" />
                </span>
              </Link>

              <div className="mt-6 flex flex-col items-center gap-4">
                <Link href="/products" className="text-[13px] font-bold text-slate-500 hover:text-brand-600 uppercase tracking-widest transition-colors">
                  Continue Shopping
                </Link>
                <div className="flex items-center justify-center gap-2 text-[12px] text-slate-400 font-semibold px-4 py-2 bg-slate-50 rounded-lg">
                  <Shield className="w-3.5 h-3.5 text-emerald-500" />
                  Secured Checkout by ShopHub
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
