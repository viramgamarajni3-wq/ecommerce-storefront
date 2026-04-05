import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronRight } from "lucide-react"
import { medusaClient } from "@/lib/medusa"
import { ProductGallery } from "@/components/product/ProductGallery"
import { ProductDetailClient } from "@/components/product/ProductDetailClient"
import { ProductSpecs } from "@/components/product/ProductSpecs"

async function getProduct(id: string) {
  try {
    const res = await medusaClient.products.retrieve(id)
    return res.product
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const product = await getProduct(params.id)
  if (!product) return { title: "Product Not Found" }
  return {
    title: `${product.title} — ShopHub`,
    description: product.description?.slice(0, 155),
    openGraph: {
      title: product.title,
      description: product.description || undefined,
      images: product.thumbnail ? [{ url: product.thumbnail }] : [],
      type: "website",
    },
  }
}

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = (await getProduct(params.id)) as any
  if (!product) notFound()

  // Primary variant logic
  const variant = product.variants?.[0]
  
  // Format specs securely from description or metadata if stringified
  const specs = product.metadata?.specs || {}

  return (
    <main className="min-h-[100dvh] bg-slate-50">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-6 text-[13px] font-bold uppercase tracking-wider text-slate-500">
          <Link href="/" className="hover:text-brand-600 transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4 text-slate-300" />
          <Link href="/products" className="hover:text-brand-600 transition-colors">Components</Link>
          <ChevronRight className="w-4 h-4 text-slate-300" />
          <span className="text-slate-900 max-w-[200px] sm:max-w-xs truncate">{product.title}</span>
        </nav>

        {/* 3-Column Layout for Large Screens */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 relative items-start">
          
          {/* Left: Sticky Image Gallery */}
          <div className="w-full lg:w-[45%] xl:w-[40%] flex-shrink-0 lg:sticky top-24">
            <ProductGallery product={product} />
          </div>

          {/* Center: Info & Content */}
          <div className="w-full lg:flex-1 min-w-0 pb-10">
            {(product.vendor_name || product.metadata?.vendor) && (
              <Link href={`/vendors/${product.vendor_name}`} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-orange-100/50 border border-brand-200 text-brand-700 text-[11px] font-black uppercase tracking-widest mb-4 hover:bg-orange-100 transition-colors">
                {product.vendor_name || product.metadata?.vendor}
              </Link>
            )}

            <h1 className="text-2xl sm:text-3xl xl:text-4xl font-black text-slate-900 leading-[1.2] mb-4 font-outfit tracking-tight">
              {product.title}
            </h1>

            {/* Quick Stats / Mini Specs */}
            <div className="flex flex-wrap gap-4 mb-6 border-b border-slate-200 pb-6">
              <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-600">
                <span className="text-yellow-500 text-base">★</span> 4.8 (120 Reviews)
              </div>
              <div className="w-px h-5 bg-slate-300 shrink-0" />
              <div className="text-sm font-bold text-slate-500 uppercase tracking-wide">
                SKU: {variant?.sku || 'N/A'}
              </div>
            </div>
            
            {/* Description Paragraph */}
            {product.description && (
               <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed font-medium mb-8">
                {product.description}
               </p>
            )}

            {/* Technical Specifications Section */}
            <ProductSpecs product={product} specs={specs} />
          </div>

          {/* Right: Sticky Action/Buy Box */}
          <div className="w-full lg:w-[360px] xl:w-[400px] flex-shrink-0 lg:sticky top-24 mb-10">
            <div className="bg-white border-2 border-slate-200 rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <ProductDetailClient product={product} initialVariant={variant} />
            </div>
          </div>

        </div>
      </div>
    </main>
  )
}
