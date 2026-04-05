"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ChevronRight } from "lucide-react"
import { ProductCard } from "@/components/product/ProductCard"

interface FeaturedProductsProps {
  products: any[]
  title?: string
  subtitle?: string
}

export function FeaturedProducts({ products, title = "Top Picks For You", subtitle = "Featured" }: FeaturedProductsProps) {
  if (!products?.length) return null

  return (
    <section className="py-24 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-brand-500 font-bold text-xs uppercase tracking-widest mb-3">{subtitle}</p>
            <h2 className="font-outfit text-3xl sm:text-[40px] font-black text-slate-900 tracking-tight leading-none">{title}</h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-[15px] font-bold text-brand-500 hover:text-brand-600 transition-colors group"
          >
            View All
            <span className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center group-hover:bg-orange-100 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
