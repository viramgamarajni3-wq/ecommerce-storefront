"use client"

import { useState, useMemo, useEffect } from "react"
import { useCartStore } from "@/store/cart"
import { ShoppingCart, ShieldCheck, Truck, Lock, BoxesIcon } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import toast from "react-hot-toast"
import { BulkInquiryForm } from "./BulkInquiryForm"

interface Props {
  product: any
  initialVariant: any
}

export function ProductDetailClient({ product, initialVariant }: Props) {
  const [inquiryOpen, setInquiryOpen] = useState(false)
  const [options, setOptions] = useState<Record<string, string>>(() => {
    const defaultOpt: Record<string, string> = {}
    if (initialVariant?.options) {
      initialVariant.options.forEach((opt: any) => {
        defaultOpt[opt.option_id] = opt.value
      })
    }
    return defaultOpt
  })

  // Find the selected variant
  const activeVariant = useMemo(() => {
    if (!product.variants || product.variants.length === 0) return null
    return product.variants.find((v: any) => {
      return (v.options || []).every((opt: any) => options[opt.option_id] === opt.value)
    }) || product.variants[0]
  }, [product.variants, options])

  useEffect(() => {
    if (activeVariant) {
      const currentOpts = { ...options }
      let changed = false
      activeVariant.options.forEach((opt: any) => {
        if (currentOpts[opt.option_id] !== opt.value) {
          currentOpts[opt.option_id] = opt.value
          changed = true
        }
      })
      if (changed) setOptions(currentOpts)
    }
  }, [activeVariant, options])

  const [qty, setQty] = useState(1)
  const addItem = useCartStore(s => s.addItem)
  const [isAdding, setIsAdding] = useState(false)

  const price = useMemo(() => {
    if (!activeVariant) return Number(product.price) || 0
    return activeVariant.prices?.find((p: any) => p.currency_code === "inr")?.amount 
           || activeVariant.prices?.[0]?.amount 
           || Number(activeVariant.price)
           || 0
  }, [activeVariant, product.price])

  const stock = activeVariant?.inventory_quantity || activeVariant?.stock_quantity || 0
  const inStock = stock > 0
  const maxQty = Math.min(stock, 10)

  useEffect(() => {
    if (qty > maxQty && maxQty > 0) setQty(Math.max(1, maxQty))
  }, [maxQty, qty])

  const handleAddToCart = async () => {
    if (!activeVariant || !inStock) return
    setIsAdding(true)
    await addItem(activeVariant.id, qty)
    setIsAdding(false)
  }

  // Handle buy now
  const handleBuyNow = async () => {
    if (!activeVariant || !inStock) return
    await handleAddToCart()
    window.location.href = '/checkout'
  }

  const handleOptionSelect = (optionId: string, value: string) => {
    setOptions(prev => ({ ...prev, [optionId]: value }))
  }

  return (
    <div className="space-y-6">
      {/* Price Header */}
      <div>
        <div className="flex items-baseline gap-3 mb-1">
          <motion.div 
            key={price}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl font-black text-slate-900 font-outfit tracking-tight"
          >
            ₹{price.toLocaleString("en-IN")}
          </motion.div>
          {(product.compare_at_price || product.metadata?.compare_at_price) && (
            <div className="text-sm font-bold text-slate-400 line-through">
              ₹{Number(product.compare_at_price || product.metadata.compare_at_price).toLocaleString("en-IN")}
            </div>
          )}
        </div>
        
        {/* Amazon-style prime/delivery text */}
        <div className="text-sm font-medium text-slate-600 flex flex-col gap-1.5 mt-3">
          <span className="flex items-center gap-1.5"><Truck className="w-4 h-4 text-emerald-600" /> Free Delivery</span>
          <span>Delivery by <strong className="font-bold text-slate-900">Tomorrow, before 9 PM</strong></span>
        </div>
      </div>

      {/* Bulk Pricing Section */}
      {product.bulk_price && (
        <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100/50">
          <div className="flex items-center gap-2 mb-2 text-emerald-700">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-[11px] font-black uppercase tracking-widest">Business Price Available</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-emerald-600">₹{Number(product.bulk_price).toLocaleString("en-IN")}</span>
            <span className="text-[11px] font-bold text-emerald-500 uppercase">Min {product.minimum_bulk_quantity || 10} units</span>
          </div>
        </div>
      )}

      <div className="h-px bg-slate-100" />

      {/* Stock Status */}
      <h3 className={`text-xl font-bold font-outfit tracking-tight ${inStock ? 'text-emerald-600' : 'text-rose-600'}`}>
        {inStock ? `In Stock (${stock})` : "Currently Unavailable"}
      </h3>

      {/* Options Selection (e.g. RAM, Storage) */}
      {product.options && product.options.map((option: any) => (
        <div key={option.id} className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-sm border-l-4 border-brand-500 pl-2 font-bold text-slate-800">{option.title}:</span>
            <span className="text-sm font-bold text-brand-600">{options[option.id]}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {option.values.map((v: any, index: number) => {
              const isSelected = options[option.id] === v.value
              return (
                <button 
                  key={v.id ?? index} 
                  onClick={() => handleOptionSelect(option.id, v.value)}
                  className={`bg-white relative p-2.5 rounded-xl border-2 text-center transition-all focus:outline-none
                    ${isSelected 
                      ? "border-brand-500 bg-brand-50/50 text-brand-700 shadow-sm" 
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"}`}
                >
                  <span className="text-[13px] font-bold z-10 relative">{v.value}</span>
                </button>
              )
            })}
          </div>
        </div>
      ))}

      {/* Quantity & Actions */}
      <div className="space-y-4 pt-2">
        {inStock && (
          <>
            <div className="flex items-center gap-3">
               <span className="text-sm font-bold text-slate-700">Quantity:</span>
               <select 
                 value={qty} 
                 onChange={(e) => setQty(Number(e.target.value))}
                 className="bg-slate-50 border-2 border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block p-2 font-bold outline-none cursor-pointer"
               >
                 {Array.from({ length: Math.max(1, maxQty) }, (_, i) => i + 1).map(n => (
                   <option key={n} value={n}>{n}</option>
                 ))}
               </select>
            </div>

            <div className="flex flex-col gap-3">
              <motion.button
                onClick={handleAddToCart}
                whileTap={{ scale: 0.98 }}
                disabled={isAdding}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-slate-900 hover:bg-black text-white font-black uppercase tracking-widest text-[13px] transition-all shadow-xl shadow-slate-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <ShoppingCart className="w-4 h-4" />
                {isAdding ? "Adding..." : "Add to Cart"}
              </motion.button>
              <motion.button
                onClick={handleBuyNow}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black uppercase tracking-widest text-[13px] transition-all shadow-xl shadow-orange-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                 Buy Now
              </motion.button>
            </div>
          </>
        )}

        {/* B2B Action */}
        <motion.button
          onClick={() => setInquiryOpen(true)}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-3 py-4 rounded-xl border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 font-black uppercase tracking-widest text-[13px] transition-all hover:scale-[1.02]"
        >
          <BoxesIcon className="w-4 h-4" />
          Request Bulk Quote
        </motion.button>
      </div>

      {/* Security Info */}
      <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-slate-500 text-[11px] font-black uppercase tracking-wider">
         <Lock className="w-3.5 h-3.5" />
         Secure Checkout Protected
      </div>
      
      {/* Short Policies */}
      <div className="text-[13px] text-slate-600 space-y-3 font-medium bg-slate-50 p-4 rounded-2xl border border-slate-100">
         <div className="flex justify-between items-center">
           <span className="text-[11px] font-black uppercase tracking-widest text-slate-400">Sold by</span>
           <span className="text-slate-900 font-bold px-3 py-1 bg-white border border-slate-200 rounded-lg shadow-sm">{product.vendor_name || product.metadata?.vendor || "Licensed Partner"}</span>
         </div>
         <div className="flex justify-between items-center">
           <span className="text-[11px] font-black uppercase tracking-widest text-slate-400">Policy</span>
           <span className="text-slate-700 font-bold">7-day Replacement</span>
         </div>
      </div>

      <BulkInquiryForm 
        product={product} 
        variantId={activeVariant?.id} 
        isOpen={inquiryOpen} 
        onClose={() => setInquiryOpen(false)} 
      />
    </div>
  )
}
