"use client"

import { useQuery } from "@tanstack/react-query"
import { motion } from "framer-motion"
import { Package, ChevronLeft, Calendar, CreditCard, Truck, MapPin } from "lucide-react"
import { api } from "@/lib/api"
import Link from "next/link"
import { format } from "date-fns"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import Image from "next/image"

const STATUS_STYLES: Record<string, string> = {
  pending:    "bg-amber-100 text-amber-800",
  confirmed:  "bg-blue-100 text-blue-800",
  processing: "bg-indigo-100 text-indigo-800",
  shipped:    "bg-emerald-100 text-emerald-800",
  delivered:  "bg-emerald-100 text-emerald-800",
  cancelled:  "bg-rose-100 text-rose-800",
}

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login")
  }, [status, router])

  const { data: order, isLoading } = useQuery({
    queryKey: ["customer-order", params.id],
    queryFn: () => api.get(`/orders/${params.id}`, { headers: { Authorization: `Bearer ${(session?.user as any)?.accessToken}` } }).then(r => r.data.data),
    enabled: status === "authenticated",
  })

  // Alternatively, medusaClient.orders.retrieve(params.id) can be used, but customers/me/orders ensures it belongs to them!
  // Wait, retrieving an order by ID via store/orders/:id doesn't require authentication if you have the ID, but it's fine.

  if (status === "loading" || isLoading) {
    return (
      <main className="min-h-[60vh] flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-brand-500 animate-spin" />
      </main>
    )
  }

  if (!order) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-10 text-center">
        <h1 className="text-3xl font-black text-slate-900 mb-4 font-outfit">Order Not Found</h1>
        <Link href="/orders" className="btn-primary inline-flex">Back to Orders</Link>
      </main>
    )
  }

  const statusClass = STATUS_STYLES[order.status] ?? STATUS_STYLES.pending
  const address = order.shipping_address

  return (
    <main className="max-w-4xl mx-auto px-6 py-10">
      <Link href="/orders" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-brand-600 transition-colors uppercase tracking-widest mb-8">
        <ChevronLeft className="w-4 h-4" /> Back to Orders
      </Link>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mb-3 font-outfit tracking-tight">Order #{order.order_number || order.id}</h1>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {order.created_at ? format(new Date(order.created_at), "MMM dd, yyyy 'at' hh:mm a") : ""}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[13px] font-bold uppercase tracking-widest text-slate-400">Order Status:</span>
          <span className={`px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider ${statusClass}`}>
            {order.status}
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Items list */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm">
            <h2 className="text-[22px] font-black text-slate-900 mb-6 font-outfit tracking-tight">Items Ordered</h2>
            
            <div className="flex flex-col gap-5">
              {order.items?.map((item: any) => (
                <div key={item.id} className="flex gap-4 items-center">
                  <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-slate-100 flex-shrink-0 relative overflow-hidden">
                    {item.image_url ? (
                      <Image src={item.image_url} alt={item.product_name || "Product"} fill className="object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center"><Package className="w-8 h-8 text-slate-300" /></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[16px] text-slate-900 mb-1">{item.product_name}</p>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{item.variant_title || "Standard"}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-outfit font-black text-xl text-slate-900">₹{(item.unit_price / 100).toLocaleString("en-IN")}</div>
                    <div className="text-sm font-medium text-slate-500 mt-1">Qty: {item.quantity}</div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col gap-3">
              <div className="flex justify-between text-[15px] font-medium text-slate-500">
                <span>Subtotal</span><span>₹{((order.subtotal||0)/100).toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-[15px] font-medium text-slate-500">
                <span>Shipping</span><span>₹{((order.shipping_amount||0)/100).toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-[15px] font-medium text-slate-500">
                <span>Tax</span><span>₹{((order.tax_amount||0)/100).toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between items-end mt-4 pt-4 border-t border-slate-100">
                <span className="text-lg font-bold text-slate-900 font-outfit uppercase tracking-widest">Total</span>
                <span className="text-[34px] leading-none font-black text-slate-900 font-outfit tracking-tighter">₹{((order.total||0)/100).toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="space-y-6">
          <div className="bg-white rounded-[2rem] p-6 border border-slate-200 shadow-sm flex flex-col gap-5">
            <h3 className="font-outfit font-black text-lg text-slate-900 tracking-tight flex items-center gap-2">
              <MapPin className="w-5 h-5 text-brand-500" /> Shipping Address
            </h3>
            {address ? (
              <div className="text-[15px] font-medium text-slate-600 leading-relaxed">
                <span className="font-bold text-slate-900 block mb-1">{address.first_name} {address.last_name}</span>
                {address.company && <span>{address.company}</span>}
                <div>{address.address_1} {address.address_2}</div>
                <div>{address.city}, {address.province} {address.postal_code}</div>
                <div>{address.country_code?.toUpperCase()}</div>
                <div className="mt-2 text-slate-500">{address.phone}</div>
              </div>
            ) : (
              <div className="text-sm text-slate-400">No address details provided.</div>
            )}
          </div>

          <div className="bg-white rounded-[2rem] p-6 border border-slate-200 shadow-sm flex flex-col gap-5">
            <h3 className="font-outfit font-black text-lg text-slate-900 tracking-tight flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-emerald-500" /> Payment
            </h3>
            <div className="flex items-center gap-3">
              <div className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-100 text-[13px] font-bold text-emerald-600 uppercase tracking-widest">
                {order.payment_status}
              </div>
            </div>
            {order.payments?.length > 0 && (
              <div className="text-sm font-medium text-slate-500">
                Paid via {order.payments[0].provider_id}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
