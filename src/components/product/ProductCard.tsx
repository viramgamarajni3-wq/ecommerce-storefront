"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Star, ShoppingCart, Heart } from "lucide-react"
import { useCartStore } from "@/store/cart"
import toast from "react-hot-toast"

export function ProductCard({ product }: { product: any }) {
  const { addItem } = useCartStore()

  // Find the cheapest price or primary variant price
  const variant = product.variants?.[0]
  const price = variant?.prices?.find((p: any) => p.currency_code === "inr")?.amount || variant?.prices?.[0]?.amount || 0
  const stock = variant?.inventory_quantity || 0

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!variant || stock === 0) return
    
    addItem(variant.id, 1)
    toast.success("Added to cart!")
  }

  return (
    <Link href={`/products/${product.id}`}>
      <motion.div
        whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="group relative cursor-pointer h-full flex flex-col bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-300"
      >
        {/* Wishlist button */}
        <button
          onClick={(e) => { e.preventDefault(); toast.success("Added to wishlist") }}
          className="absolute top-3 right-3 z-20 p-2.5 rounded-2xl bg-white/90 backdrop-blur-md
            opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:text-red-500 shadow-xl border border-white"
        >
          <Heart className="w-4 h-4" />
        </button>

        {/* Bulk Badge */}
        {product.bulk_price && (
          <div className="absolute top-3 left-3 z-20 px-3 py-1 bg-emerald-500 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-500/20">
            Bulk Pricing
          </div>
        )}

        {/* Image */}
        <div className="relative h-56 bg-slate-50 flex-shrink-0 overflow-hidden">
          {product.thumbnail ? (
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
              <ShoppingCart className="w-16 h-16 text-slate-300" />
            </div>
          )}
          
          {/* Quick specs overlay on hover */}
          {(product.processor || product.ram || product.storage) && (
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-900/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10 hidden sm:block">
               <div className="flex flex-wrap gap-1.5">
                  {product.processor && <span className="px-2 py-0.5 bg-white/20 backdrop-blur-md rounded-md text-[9px] font-bold text-white uppercase">{product.processor}</span>}
                  {product.ram && <span className="px-2 py-0.5 bg-white/20 backdrop-blur-md rounded-md text-[9px] font-bold text-white uppercase">{product.ram}</span>}
                  {product.storage && <span className="px-2 py-0.5 bg-white/20 backdrop-blur-md rounded-md text-[9px] font-bold text-white uppercase">{product.storage}</span>}
               </div>
            </div>
          )}

          {stock === 0 && (
            <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center backdrop-blur-[2px] z-20">
              <span className="text-white font-black text-xs bg-slate-900/80 px-4 py-2 rounded-xl tracking-[0.2em] uppercase border border-white/20">Out of Stock</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] text-orange-600 font-black tracking-widest uppercase truncate">{product.brand || product.vendor_name || "Hardware"}</span>
            {product.condition && <span className="text-[9px] font-black uppercase tracking-widest bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-md ml-auto">{product.condition}</span>}
          </div>
          
          <h3 className="text-slate-800 font-bold text-[16px] leading-snug line-clamp-2 mb-4 group-hover:text-orange-600 transition-colors">
            {product.title}
          </h3>

          <div className="mt-auto pt-4 border-t border-slate-50">
            {/* Price section */}
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Offer Price</div>
                <span className="text-slate-900 font-black text-2xl font-outfit tracking-tight">
                  ₹{price.toLocaleString("en-IN")}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.9, rotate: 0 }}
                onClick={handleAddToCart}
                disabled={stock === 0}
                className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-900 text-white shadow-xl shadow-slate-200 hover:bg-orange-600 disabled:bg-slate-100 disabled:text-slate-300 disabled:shadow-none disabled:cursor-not-allowed transition-all duration-300"
              >
                <ShoppingCart className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
