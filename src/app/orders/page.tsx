"use client"

import { useQuery } from "@tanstack/react-query"
import { motion } from "framer-motion"
import { Package, ChevronRight, ShoppingBag } from "lucide-react"
import { api } from "@/lib/api"
import Link from "next/link"
import { format } from "date-fns"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

// Centralized status styling
const STATUS_STYLES: Record<string, string> = {
  pending:    "bg-amber-100 text-amber-800",
  confirmed:  "bg-blue-100 text-blue-800",
  processing: "bg-indigo-100 text-indigo-800",
  shipped:    "bg-emerald-100 text-emerald-800",
  delivered:  "bg-emerald-100 text-emerald-800",
  cancelled:  "bg-rose-100 text-rose-800",
}

export default function OrdersPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login")
  }, [status, router])

  const { data, isLoading } = useQuery({
    queryKey: ["customer-orders"],
    queryFn: () => api.get("/orders", { headers: { Authorization: `Bearer ${(session?.user as any)?.accessToken}` } }).then(r => r.data.data ?? []),
    enabled: status === "authenticated",
  })

  const orders = data ?? []

  if (status === "loading" || isLoading) {
    return (
      <main className="min-h-[60vh] flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-brand-500 animate-spin" />
      </main>
    )
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mb-2 font-outfit tracking-tight">My Orders</h1>
      <p className="text-slate-500 font-medium text-base mb-10">{orders.length} order{orders.length !== 1 ? "s" : ""} placed</p>

      {orders.length === 0 ? (
        <div className="text-center py-20 px-6 rounded-3xl bg-slate-50 border border-slate-100">
          <div className="w-24 h-24 rounded-full bg-white shadow-sm flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-slate-300" />
          </div>
          <h2 className="font-bold text-2xl text-slate-900 mb-3 font-outfit">No orders yet</h2>
          <p className="text-slate-500 font-medium mb-8">Start shopping to see your orders here</p>
          <Link href="/products" className="btn-primary px-8 py-3.5 shadow-glow-lg text-base">
            Shop Now
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order: any, i: number) => {
            const statusClass = STATUS_STYLES[order.status] ?? STATUS_STYLES.pending
            return (
              <motion.div key={order.id}
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                <Link href={`/orders/${order.id}`} className="block group">
                  <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm flex items-center gap-5 transition-all duration-300 group-hover:border-brand-300 group-hover:shadow-md">
                    <div className="w-14 h-14 rounded-xl bg-orange-50 flex flex-shrink-0 items-center justify-center">
                      <Package className="w-7 h-7 text-brand-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                        <span className="font-black text-lg text-slate-900 font-outfit">#{order.order_number || order.id}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${statusClass}`}>
                          {order.status}
                        </span>
                      </div>
                      <div className="text-[13px] font-medium text-slate-500">
                        {order.created_at ? format(new Date(order.created_at), "dd MMM yyyy, hh:mm a") : ""}
                        {typeof order.item_count !== "undefined" ? ` · ${order.item_count} item${order.item_count !== 1 ? "s" : ""}` : ""}
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="font-black text-xl text-slate-900 font-outfit">₹{(order.total / 100).toLocaleString("en-IN")}</div>
                      <ChevronRight className="w-5 h-5 text-slate-300 ml-auto mt-1 group-hover:text-brand-500 transition-colors" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      )}
    </main>
  )
}
