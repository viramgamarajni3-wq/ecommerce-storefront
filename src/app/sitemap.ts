import type { MetadataRoute } from "next"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: new Date(), changeFrequency: "daily",   priority: 1.0 },
    { url: `${base}/products`,  lastModified: new Date(), changeFrequency: "hourly",  priority: 0.9 },
    { url: `${base}/login`,     lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/register`,  lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ]

  let productRoutes: MetadataRoute.Sitemap = []
  let categoryRoutes: MetadataRoute.Sitemap = []

  try {
    const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:9000/api/v1").replace(/\/+$/, "")
    
    let productRes: Response | null = null
    let categoryRes: Response | null = null
    
    try {
      [productRes, categoryRes] = await Promise.all([
        fetch(`${apiUrl}/products?limit=500&status=active`, { cache: "no-store" }),
        fetch(`${apiUrl}/categories`, { cache: "no-store" }),
      ])
    } catch {
      // Build-time fetch failed (expected if backend isn't up)
    }

    if (productRes?.ok) {
      const data = await productRes.json()
      productRoutes = (data.data?.products ?? []).map((p: any) => ({
        url: `${base}/products/${p.slug}`,
        lastModified: p.updated_at ? new Date(p.updated_at) : new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }))
    }

    if (categoryRes?.ok) {
      const data = await categoryRes.json()
      categoryRoutes = (data.data ?? []).map((c: any) => ({
        url: `${base}/categories/${c.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }))
    }
  } catch {
    // silently fail
  }

  return [...staticRoutes, ...categoryRoutes, ...productRoutes]
}
