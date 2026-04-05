"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

export function ProductGallery({ product }: { product: any }) {
  const images = product.images?.length > 0 ? product.images : (product.thumbnail ? [{ url: product.thumbnail }] : [])
  const [activeImg, setActiveImg] = useState(images[0]?.url || null)

  return (
    <div className="space-y-4">
      <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-white border-2 border-slate-100 shadow-sm flex items-center justify-center p-8 lg:p-12 group cursor-zoom-in">
        {activeImg ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeImg}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative w-full h-full"
            >
              <Image 
                src={activeImg} 
                alt={product.title} 
                fill 
                className="object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
              />
            </motion.div>
          </AnimatePresence>
        ) : (
          <span className="text-slate-300 text-lg font-bold">Image Unavailable</span>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar p-1">
          {images.map((img: any) => (
            <button
              key={img.id || img.url}
              onClick={() => setActiveImg(img.url)}
              className={`w-20 h-20 shrink-0 rounded-2xl overflow-hidden relative transition-all duration-200 border-2 ${activeImg === img.url ? 'border-brand-500 shadow-sm shadow-brand-500/20 ring-4 ring-brand-500/10' : 'border-slate-200 bg-white hover:border-slate-300'}`}
            >
              <Image src={img.url} alt={product.title} fill className="object-contain p-2 mix-blend-multiply" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
