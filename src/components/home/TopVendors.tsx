"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Star, ChevronRight } from "lucide-react"

interface Vendor {
  id: string
  store_name: string
  store_slug: string
  logo_url?: string
  rating: number
  rating_count: number
  total_orders: number
}

interface TopVendorsProps {
  vendors: Vendor[]
}

export function TopVendors({ vendors }: TopVendorsProps) {
  if (!vendors?.length) return null

  return (
    <section className="py-20 bg-slate-50">
      <div className="section">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-brand-500 font-semibold text-sm uppercase tracking-wider mb-2">Sellers</p>
            <h2 className="font-display text-4xl font-bold text-dark-900">Top Rated Vendors</h2>
          </div>
          <Link
            href="/vendors"
            className="flex items-center gap-1 text-brand-500 font-semibold hover:text-brand-600 transition-colors"
          >
            All Vendors <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {vendors.map((vendor, idx) => (
            <motion.div
              key={vendor.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
            >
              <Link
                href={`/vendors/${vendor.store_slug}`}
                className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white border border-dark-100
                  hover:border-brand-200 hover:shadow-card transition-all group text-center"
              >
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center group-hover:scale-105 transition-transform">
                  {vendor.logo_url ? (
                    <Image src={vendor.logo_url} alt={vendor.store_name} width={64} height={64} className="object-cover" />
                  ) : (
                    <span className="text-xl font-bold text-slate-400">{vendor.store_name.charAt(0)}</span>
                  )}
                </div>
                <div>
                  <p className="font-semibold text-dark-800 text-sm">{vendor.store_name}</p>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    <span className="text-xs text-dark-500 font-medium">{Number(vendor.rating).toFixed(1)}</span>
                  </div>
                  <p className="text-xs text-dark-400 mt-0.5">{vendor.total_orders} orders</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
