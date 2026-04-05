"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ChevronRight } from "lucide-react"

interface Category {
  id: string
  name: string
  handle: string
  metadata?: any
}

const CATEGORY_COLORS = [
  "from-orange-400 to-red-500",
  "from-blue-400 to-indigo-500",
  "from-emerald-400 to-teal-500",
  "from-purple-400 to-violet-500",
  "from-pink-400 to-rose-500",
  "from-yellow-400 to-orange-500",
  "from-cyan-400 to-sky-500",
  "from-lime-400 to-green-500",
]

interface FeaturedCategoriesProps {
  categories: Category[]
}

export function FeaturedCategories({ categories }: FeaturedCategoriesProps) {
  if (!categories?.length) return null

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-brand-500 font-bold text-xs uppercase tracking-widest mb-3">Browse by Collection</p>
            <h2 className="font-outfit text-3xl sm:text-[40px] font-black text-slate-900 tracking-tight leading-none">Shop by Category</h2>
          </div>
          <Link href="/products" className="inline-flex items-center gap-2 text-[15px] font-bold text-brand-500 hover:text-brand-600 transition-colors group">
            All Categories 
            <span className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center group-hover:bg-orange-100 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {categories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <Link
                href={`/categories/${category.handle}`}
                className="group flex flex-col items-center gap-4 p-5 rounded-3xl border border-slate-100 bg-white
                  hover:border-brand-200 hover:shadow-xl hover:shadow-brand-500/10 transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className={`w-[72px] h-[72px] rounded-[1.25rem] bg-gradient-to-br ${CATEGORY_COLORS[idx % CATEGORY_COLORS.length]}
                  flex items-center justify-center shadow-md shadow-${CATEGORY_COLORS[idx % CATEGORY_COLORS.length].split('-')[1]}-500/30 group-hover:scale-110 transition-transform duration-300 overflow-hidden relative`}>
                  {category.metadata?.image ? (
                    <Image src={category.metadata.image as string} alt={category.name} fill className="object-cover" />
                  ) : (
                    <span className="text-white text-3xl font-black font-outfit">{category.name.charAt(0)}</span>
                  )}
                </div>
                <span className="text-slate-800 text-[15px] font-bold text-center leading-tight group-hover:text-brand-600 transition-colors">
                  {category.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
