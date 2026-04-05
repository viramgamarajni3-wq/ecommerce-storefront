import type { Metadata } from "next"
import { Inter, Outfit } from "next/font/google"
import "./globals.css"
import { Providers } from "./providers"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Toaster } from "react-hot-toast"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "ShopHub — Multi-Vendor Marketplace",
    template: "%s | ShopHub",
  },
  description:
    "Discover millions of products from thousands of sellers. Shop electronics, fashion, home & more at the best prices.",
  keywords: ["ecommerce", "marketplace", "online shopping", "buy online", "multi-vendor"],
  authors: [{ name: "ShopHub" }],
  creator: "ShopHub",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: process.env.NEXT_PUBLIC_APP_URL || "https://ecommerce.netlify.app",
    siteName: "ShopHub",
    title: "ShopHub — Multi-Vendor Marketplace",
    description: "Discover millions of products from thousands of sellers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShopHub",
    description: "Multi-Vendor Marketplace",
  },
  robots: { index: true, follow: true },
}

export const viewport = {
  themeColor: "#f97316",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-dark-50 font-sans antialiased">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: "#1e293b",
                color: "#f8fafc",
                borderRadius: "12px",
                border: "1px solid #334155",
                fontFamily: "var(--font-inter)",
                fontSize: "14px",
              },
              success: { iconTheme: { primary: "#f97316", secondary: "#fff" } },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}
