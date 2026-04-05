import type { Metadata } from "next"
import { Suspense } from "react"
import { ProductsGrid } from "@/components/product/ProductsGrid"

export const metadata: Metadata = {
  title: "All Products — ShopHub",
  description: "Browse thousands of products from verified vendors. Best prices, fast delivery.",
  openGraph: { title: "All Products — ShopHub", description: "Browse thousands of products from verified vendors.", siteName: "ShopHub" },
}

export default function ProductsPage({
  searchParams,
}: {
  searchParams: { q?: string; category?: string; sort?: string; page?: string; vendor?: string }
}) {
  return (
    <main>
      <Suspense fallback={<ProductsGridSkeleton />}>
        <ProductsGrid searchParams={searchParams} />
      </Suspense>
    </main>
  )
}

function ProductsGridSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className="bg-slate-100 rounded-2xl h-[340px] animate-pulse" />
        ))}
      </div>
    </div>
  )
}
