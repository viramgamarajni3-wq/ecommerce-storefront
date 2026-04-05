"use client"

import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { motion, AnimatePresence } from "framer-motion"
import { Search, SlidersHorizontal, X, Package, Filter, ChevronDown } from "lucide-react"
import { ProductCard } from "@/components/product/ProductCard"
import { medusaClient } from "@/lib/medusa"

interface Props {
  searchParams: { q?: string; category?: string; sort?: string; page?: string }
}

const SORT_OPTIONS = [
  { value: "created_at",  label: "Newest First" },
  { value: "price_asc",   label: "Price: Low to High" },
  { value: "price_desc",  label: "Price: High to Low" },
]

export function ProductsGrid({ searchParams }: Props) {
  const [search, setSearch] = useState(searchParams.q ?? "")
  const [sort, setSort] = useState(searchParams.sort ?? "created_at")
  const [category, setCategory] = useState(searchParams.category ?? "")
  const [page, setPage] = useState(Number(searchParams.page ?? 1))
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false)

  const limit = 20
  const offset = (page - 1) * limit

  const { data: productsData, isLoading } = useQuery({
    queryKey: ["medusa-products", search, sort, category, page],
    queryFn: () => {
      const order = sort === "price_asc" ? "prices" : sort === "price_desc" ? "-prices" : "-created_at"
      return medusaClient.products.list({
        q: search || undefined,
        category_id: category ? [category] : undefined,
        order: order as any,
        limit,
        offset,
      })
    },
    placeholderData: prev => prev,
  })

  const { data: categoriesData } = useQuery({
    queryKey: ["medusa-categories"],
    queryFn: () => medusaClient.productCategories.list().then(r => r.product_categories),
    staleTime: 300000,
  })

  const products = productsData?.products ?? []
  const total = productsData?.count ?? 0
  const totalPages = Math.ceil(total / limit)
  const categories = categoriesData ?? []

  // Mock filters for UI Demo
  const MOCK_FILTERS = [
    { name: "Brand", options: ["ASUS", "MSI", "Dell", "NVIDIA", "AMD", "Corsair"] },
    { name: "RAM", options: ["8GB", "16GB", "32GB", "64GB"] },
    { name: "Storage", options: ["512GB SSD", "1TB SSD", "2TB NVMe"] },
    { name: "Processor", options: ["Intel Core i5", "Intel Core i7", "Intel Core i9", "AMD Ryzen 5", "AMD Ryzen 7", "AMD Ryzen 9"] }
  ]

  const SidebarFilters = () => (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="bg-white rounded-[1.5rem] p-5 sm:p-6 border border-slate-200 shadow-sm">
        <h3 className="font-outfit font-black text-lg text-slate-900 mb-4 tracking-tight">Categories</h3>
        <ul className="space-y-2.5">
          <li>
            <button onClick={() => setCategory("")} className={`w-full text-left font-medium text-[15px] transition-colors ${!category ? "text-brand-600 font-bold" : "text-slate-600 hover:text-brand-500"}`}>
              All Hardware
            </button>
          </li>
          {categories.map((c: any) => (
            <li key={c.id}>
              <button onClick={() => setCategory(c.id)} className={`w-full text-left font-medium text-[15px] transition-colors ${category === c.id ? "text-brand-600 font-bold" : "text-slate-600 hover:text-brand-500"}`}>
                {c.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Hardware Specific Filters (Visual only for demo) */}
      <div className="bg-white rounded-[1.5rem] p-5 sm:p-6 border border-slate-200 shadow-sm space-y-6">
        {MOCK_FILTERS.map((filter) => (
           <div key={filter.name}>
             <h3 className="font-outfit font-bold text-[15px] text-slate-900 mb-3 tracking-tight">{filter.name}</h3>
             <div className="space-y-2">
               {filter.options.map((opt, i) => (
                 <label key={i} className="flex items-center gap-3 cursor-pointer group">
                   <div className="w-5 h-5 rounded border-2 border-slate-300 group-hover:border-brand-500 flex items-center justify-center transition-colors">
                      {/* Fake checkbox inner state not managed for demo */}
                   </div>
                   <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">{opt}</span>
                 </label>
               ))}
             </div>
           </div>
        ))}

        <div>
          <h3 className="font-outfit font-bold text-[15px] text-slate-900 mb-3 tracking-tight">Price Range</h3>
          <div className="flex gap-2 items-center">
            <input type="number" placeholder="Min" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm outline-none focus:border-brand-500" />
            <span className="text-slate-400">-</span>
            <input type="number" placeholder="Max" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm outline-none focus:border-brand-500" />
            <button className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs px-3 py-2 rounded-lg transition-colors">Go</button>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-7">
        <h1 className="text-3xl font-black text-slate-900 font-outfit mb-1 tracking-tight">
          {search ? `Results for "${search}"` : category ? "Category Products" : "All Components"}
        </h1>
        <p className="text-slate-500 text-[15px] font-medium">{total.toLocaleString()} products available</p>
      </div>

      {/* Main Layout: Sidebar + Content */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Mobile Filter Toggle */}
        <button onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)} className="lg:hidden w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border-1.5 border-slate-200 font-bold text-[14px] bg-white text-slate-700 active:scale-95 transition-transform">
          <Filter className="w-4 h-4" /> Filters
        </button>

        {/* Desktop Sidebar Filters */}
        <div className="hidden lg:block w-[280px] shrink-0 sticky top-24">
           <SidebarFilters />
        </div>

        {/* Mobile Sidebar Modal */}
        <AnimatePresence>
          {isMobileFiltersOpen && (
             <motion.div initial={{ opacity: 0, scale: 0.95, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 10 }} className="lg:hidden fixed inset-4 top-20 z-50 bg-slate-50 rounded-2xl shadow-2xl p-4 overflow-y-auto border border-slate-200">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-outfit font-black text-xl">Filters</h2>
                  <button onClick={() => setIsMobileFiltersOpen(false)} className="p-2 bg-slate-200 rounded-full"><X className="w-5 h-5"/></button>
                </div>
                <SidebarFilters />
             </motion.div>
          )}
        </AnimatePresence>

        {/* Right Content */}
        <div className="flex-1 w-full min-w-0">
          {/* Top Bar (Search + Sort) */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
             <div className="relative flex-1">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-400" />
               <input
                 value={search}
                 onChange={e => { setSearch(e.target.value); setPage(1) }}
                 placeholder="Search components or brands…"
                 className="w-full bg-white pl-11 pr-11 py-3.5 rounded-xl border-1.5 border-slate-200 text-[15px] outline-none font-medium transition-colors focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 placeholder:text-slate-400"
               />
               {search && (
                 <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-2 rounded-lg hover:bg-slate-50">
                   <X className="w-4 h-4" />
                 </button>
               )}
             </div>
             <div className="relative shrink-0">
                <select value={sort} onChange={e => { setSort(e.target.value); setPage(1) }}
                  className="w-full sm:w-auto appearance-none bg-white pl-4 pr-10 py-3.5 rounded-xl border-1.5 border-slate-200 text-[14px] font-bold outline-none cursor-pointer hover:border-slate-300 transition-colors focus:border-brand-500">
                  {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
             </div>
          </div>

          {/* Product Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="bg-white border border-slate-100 rounded-2xl h-[340px] animate-pulse p-4 flex flex-col gap-4">
                  <div className="w-full h-40 bg-slate-100 rounded-xl" />
                  <div className="w-3/4 h-4 bg-slate-100 rounded-lg mt-auto" />
                  <div className="w-1/2 h-4 bg-slate-100 rounded-lg" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-24 px-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-24 h-24 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-6">
                <Package className="w-10 h-10 text-slate-300" />
              </div>
              <h3 className="font-black text-[22px] text-slate-800 mb-2 font-outfit tracking-tight">No products found</h3>
              <p className="text-slate-500 mb-8 font-medium">Try adjusting your search or category filters</p>
              <button onClick={() => { setSearch(""); setCategory("") }} className="btn-primary shadow-glow px-8 py-3.5 text-[15px]">
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {products.map((product: any, i: number) => (
                <motion.div key={product.id}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-wrap justify-center items-center gap-3 mt-14">
              <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page===1}
                className={`px-5 py-3 rounded-xl border-1.5 border-slate-200 bg-white font-bold text-[14px] transition-colors
                  ${page === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-slate-50 text-slate-700 hover:border-slate-300'}`}>
                ← Prev
              </button>
              
              <div className="hidden sm:flex items-center gap-1.5">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pn = page <= 3 ? i + 1 : page + i - 2
                  if (pn < 1 || pn > totalPages) return null
                  return (
                    <button key={pn} onClick={() => setPage(pn)}
                      className={`w-11 h-11 rounded-xl font-bold text-[15px] flex items-center justify-center transition-all
                        ${page === pn ? 'bg-gradient-to-r from-brand-500 to-orange-600 text-white shadow-brand-500/30 shadow-lg border-none' : 'border-1.5 border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:border-slate-300'}`}>
                      {pn}
                    </button>
                  )
                })}
              </div>

              <button onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page===totalPages}
                className={`px-5 py-3 rounded-xl border-1.5 border-slate-200 bg-white font-bold text-[14px] transition-colors
                  ${page === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-slate-50 text-slate-700 hover:border-slate-300'}`}>
                Next →
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
