"use client"

import { motion } from "framer-motion"
import { CheckCircle, Package, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import { useQuery } from "@tanstack/react-query"
import { medusaClient } from "@/lib/medusa"

function OrderSuccessContent() {
  const params = useSearchParams()
  const orderId = params.get("orderId")

  const { data: order, isLoading } = useQuery({
    queryKey: ["order-success", orderId],
    queryFn: () => medusaClient.orders.retrieve(orderId!).then(r => r.order),
    enabled: !!orderId,
  })

  const orderNumber = order?.display_id

  if (isLoading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-50/50">
         <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-brand-500 animate-spin" />
      </div>
    )
  }

  return (
    <main className="min-h-[80vh] flex items-center justify-center p-6 bg-slate-50/50">
      <div className="text-center w-full max-w-[560px]">
        {/* Animated checkmark */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 12, stiffness: 200 }}
          className="w-28 h-28 rounded-[2rem] bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mx-auto mb-8 shadow-xl shadow-emerald-500/30"
        >
          <CheckCircle className="w-14 h-14 text-white" />
        </motion.div>

        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
          <h1 className="text-4xl sm:text-[40px] font-black text-slate-900 mb-4 font-outfit tracking-tight">
            Order Confirmed! 🎉
          </h1>
          <p className="text-lg text-slate-500 font-medium leading-relaxed mb-10">
            Thank you for your purchase! Your order has been placed successfully and is being processed by the vendor.
          </p>
        </motion.div>

        {/* Order info card */}
        {(orderId || orderNumber) && (
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
            className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm mb-8">
            <div className="flex flex-col gap-5">
              {orderNumber && (
                <div className="flex justify-between items-center text-left">
                  <span className="text-[15px] font-bold text-slate-400 uppercase tracking-widest">Order Number</span>
                  <span className="font-black text-xl text-brand-600 font-outfit">#{orderNumber}</span>
                </div>
              )}
              <div className="h-px bg-slate-100 w-full" />
              <div className="flex justify-between items-center">
                <span className="text-[15px] font-bold text-slate-400 uppercase tracking-widest">Status</span>
                <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 px-3.5 py-1.5 rounded-full text-[13px] font-bold tracking-wide">
                  ✓ Confirmed
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[15px] font-bold text-slate-400 uppercase tracking-widest">Estimated Delivery</span>
                <span className="font-bold text-slate-800">3–5 business days</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* What's next steps */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}
          className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm mb-10 text-left">
          <div className="font-bold text-lg text-slate-900 mb-6 font-outfit">What happens next?</div>
          <div className="space-y-6">
            {[
              { icon: "📦", step: "Order Processing", desc: "Your vendor will prepare and pack your items." },
              { icon: "🚚", step: "Shipment", desc: "You'll receive a tracking number once shipped." },
              { icon: "✅", step: "Delivery", desc: "Your order will arrive in 3–5 business days." },
            ].map(({ icon, step, desc }) => (
              <div key={step} className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-2xl shrink-0">
                  {icon}
                </div>
                <div>
                  <div className="font-bold text-[15px] text-slate-900 mb-0.5">{step}</div>
                  <div className="text-sm font-medium text-slate-500">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/orders" className="btn-primary w-full sm:w-auto px-8 py-4 shadow-glow rounded-xl text-base">
            <Package className="w-5 h-5 mr-2" /> Track Order
          </Link>
          <Link href="/products" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-1.5 border-slate-200 bg-white text-slate-600 font-bold text-base hover:bg-slate-50 transition-colors">
            Continue Shopping <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </motion.div>
      </div>
    </main>
  )
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-brand-500 animate-spin" />
      </div>
    }>
      <OrderSuccessContent />
    </Suspense>
  )
}
