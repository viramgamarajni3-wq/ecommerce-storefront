import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Package, ChevronRight } from "lucide-react"
import { ProductCard } from "@/components/product/ProductCard"
import { medusaClient } from "@/lib/medusa"

async function getCategory(slug: string) {
  try {
    const res = await medusaClient.productCategories.list({ handle: slug, limit: 1 })
    if (!res.product_categories.length) return null
    return res.product_categories[0]
  } catch { return null }
}

async function getCategoryProducts(categoryId: string) {
  try {
    const res = await medusaClient.products.list({ category_id: [categoryId], limit: 40 })
    return res.products
  } catch { return [] }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const cat = await getCategory(params.slug)
  if (!cat) return { title: "Category Not Found" }
  return {
    title: `${cat.name} — ShopHub`,
    description: cat.description || `Browse ${cat.name} products on ShopHub. Best prices from verified vendors.`,
  }
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const category = await getCategory(params.slug)
  if (!category) notFound()

  const products = await getCategoryProducts(category.id)

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 mb-10 text-[13px] font-bold uppercase tracking-wider text-slate-500">
        <Link href="/" className="hover:text-brand-600 transition-colors">Home</Link>
        <ChevronRight className="w-4 h-4 text-slate-300" />
        <Link href="/products" className="hover:text-brand-600 transition-colors">Products</Link>
        <ChevronRight className="w-4 h-4 text-slate-300" />
        <span className="text-slate-900 truncate">{category.name}</span>
      </nav>

      {/* Category header */}
      <div className="relative overflow-hidden rounded-[2rem] p-8 sm:p-14 mb-12 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 shadow-xl shadow-slate-950/20">
        <div className="absolute -right-20 -top-20 w-[400px] h-[400px] rounded-full bg-brand-500/20 blur-[100px]" />
        <div className="absolute -left-20 -bottom-20 w-[300px] h-[300px] rounded-full bg-emerald-500/10 blur-[80px]" />
        
        <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-end justify-between gap-8 text-center sm:text-left">
          <div className="flex-1 max-w-2xl">
            <h1 className="text-4xl sm:text-[48px] font-black text-white mb-5 font-outfit tracking-tighter leading-none">{category.name}</h1>
            {category.description && (
              <p className="text-slate-300 text-lg leading-relaxed font-medium">{category.description}</p>
            )}
          </div>
          <div className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 shadow-inner">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm font-bold text-white tracking-wide uppercase">{products.length} products</span>
          </div>
        </div>
      </div>

      {/* Products grid */}
      {products.length === 0 ? (
        <div className="text-center py-24 px-6 bg-slate-50 border border-slate-100 rounded-[2rem]">
          <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center mx-auto mb-6 shadow-sm">
            <Package className="w-10 h-10 text-slate-300" />
          </div>
          <h2 className="font-black text-[24px] text-slate-900 mb-2 font-outfit tracking-tight">No products yet</h2>
          <p className="text-slate-500 font-medium mb-10 text-lg">Check back soon — vendors are adding inventory to {category.name}!</p>
          <Link href="/products" className="btn-primary shadow-glow text-[15px] px-8 py-4">
            Browse All Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {products.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  )
}
