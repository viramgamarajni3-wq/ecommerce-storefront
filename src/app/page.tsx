import { HeroSection } from "@/components/home/HeroSection"
import { FeaturedCategories } from "@/components/home/FeaturedCategories"
import { FeaturedProducts } from "@/components/home/FeaturedProducts"
import { TrustBadges } from "@/components/home/TrustBadges"
import { PromoBanner } from "@/components/home/PromoBanner"
import { ServicesSection } from "@/components/home/ServicesSection"
import { ContactInfo } from "@/components/home/ContactInfo"
import { medusaClient } from "@/lib/medusa"
import { getServices } from "@/lib/api"

export const revalidate = 60 // Revalidate every minute

async function getHomepageData() {
  try {
    const [productsRes, categoriesRes, servicesRes] = await Promise.all([
      medusaClient.products.list({ limit: 12, is_giftcard: false }),
      medusaClient.productCategories.list({ limit: 12 }),
      getServices().catch(() => ({ data: [] }))
    ])

    return {
      featuredProducts: productsRes.products,
      categories: categoriesRes.product_categories,
      services: servicesRes.data || []
    }
  } catch (error) {
    console.error("Failed to fetch homepage data", error)
    return { featuredProducts: [], categories: [], services: [] }
  }
}

export default async function HomePage() {
  const { featuredProducts, categories, services } = await getHomepageData()

  const laptopProducts = featuredProducts.filter((p: any) => 
    p.category_slug?.includes('laptop') || p.title?.toLowerCase().includes('laptop')
  ).slice(0, 4)

  const securityProducts = featuredProducts.filter((p: any) => 
    p.category_slug?.includes('security') || p.category_slug?.includes('cctv')
  ).slice(0, 4)

  return (
    <>
      <HeroSection />
      <TrustBadges />
      <FeaturedCategories categories={categories} />
      
      {/* Featured Products */}
      <FeaturedProducts products={featuredProducts.slice(0, 8)} />

      {/* Laptop Deals Section */}
      {laptopProducts.length > 0 && (
        <FeaturedProducts products={laptopProducts} title="Premium Laptop Deals" subtitle="High-performance laptops for home & office" />
      )}

      {/* Services Section */}
      <ServicesSection services={services} />

      {/* Security Section (Reusing FeaturedProducts component with proper data) */}
      {securityProducts.length > 0 && (
        <FeaturedProducts products={securityProducts} title="Surveillance & Security" subtitle="Keep your business safe with SJ INFOTECH" />
      )}

      <PromoBanner />
      <ContactInfo />
    </>
  )
}
