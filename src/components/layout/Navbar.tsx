"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  ShoppingBag, Search, Menu, X, User, Heart,
  ChevronDown, LogOut, Package, Settings, Store,
} from "lucide-react"
import { useSession, signOut } from "next-auth/react"
import { CartDrawer } from "@/components/cart/CartDrawer"
import { useCartStore } from "@/store/cart"
import { clsx } from "clsx"

const NAV_LINKS = [
  { label: "Hardware", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Bulk Inquiry", href: "/bulk-inquiry" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const pathname = usePathname()
  const { data: session, status } = useSession()
  const { cart, initCart, isOpen, openCart, closeCart } = useCartStore()

  const items = cart?.items || []
  const cartCount = items.reduce((sum: number, item: any) => sum + item.quantity, 0)
  const token = (session?.user as any)?.accessToken

  useEffect(() => {
    // Only call initCart when session is finalized (either authenticated or unauthenticated)
    if (status !== "loading") {
      initCart(token)
    }
  }, [status, token, initCart])

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`
    }
  }

  return (
    <>
      <header
        className={clsx(
          "fixed top-0 left-0 right-0 z-30 transition-all duration-300",
          isScrolled
            ? "bg-white/90 backdrop-blur-xl shadow-md border-b border-dark-100"
            : "bg-dark-950/80 backdrop-blur-md"
        )}
      >
        <div className="section">
          <div className="flex items-center gap-4 h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <span className={clsx(
                "font-outfit font-black text-xl tracking-tighter uppercase",
                isScrolled ? "text-slate-900" : "text-white"
              )}>
                SJ INFOTECH
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6 ml-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "text-sm font-medium transition-colors",
                    pathname === link.href
                      ? "text-brand-500"
                      : isScrolled ? "text-dark-600 hover:text-brand-500" : "text-white/80 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Search */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-sm mx-4">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl border border-dark-200 bg-white/90
                    text-dark-800 text-sm placeholder-dark-400
                    focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
                />
              </div>
            </form>

            {/* Actions */}
            <div className="flex items-center gap-2 ml-auto">
              {/* Cart */}
              <button
                onClick={() => openCart()}
                className={clsx(
                  "relative p-2 rounded-xl transition-colors",
                  isScrolled ? "hover:bg-dark-50 text-dark-700" : "hover:bg-white/10 text-white"
                )}
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-brand-500 text-white
                      text-xs font-bold rounded-full flex items-center justify-center"
                  >
                    {cartCount > 9 ? "9+" : cartCount}
                  </motion.span>
                )}
              </button>

              {/* User menu */}
              {session ? (
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className={clsx(
                      "flex items-center gap-2 px-3 py-2 rounded-xl transition-colors text-sm font-medium",
                      isScrolled ? "hover:bg-dark-50 text-dark-700" : "hover:bg-white/10 text-white"
                    )}
                  >
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-xs font-bold">
                      {session.user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <ChevronDown className="w-3 h-3" />
                  </button>

                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-card-hover border border-dark-100 overflow-hidden"
                      >
                        <div className="p-3 border-b border-dark-100 bg-dark-50">
                          <p className="font-semibold text-dark-900 text-sm">{session.user?.name}</p>
                          <p className="text-dark-400 text-xs truncate">{session.user?.email}</p>
                        </div>
                        {[
                          { icon: User, label: "Profile", href: "/profile" },
                          { icon: Package, label: "My Orders", href: "/orders" },
                          { icon: Heart, label: "Wishlist", href: "/wishlist" },
                          { icon: Store, label: "Become a Seller", href: "/vendor/register" },
                          { icon: Settings, label: "Settings", href: "/profile/settings" },
                        ].map(({ icon: Icon, label, href }) => (
                          <Link
                            key={href}
                            href={href}
                            onClick={() => setIsUserMenuOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-dark-700 hover:bg-dark-50 hover:text-brand-600 transition-colors"
                          >
                            <Icon className="w-4 h-4" />
                            {label}
                          </Link>
                        ))}
                        <div className="border-t border-dark-100">
                          <button
                            onClick={() => signOut()}
                            className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <LogOut className="w-4 h-4" /> Sign out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="hidden md:flex items-center gap-2">
                  <Link href="/login" className={clsx(
                    "px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                    isScrolled ? "text-dark-700 hover:text-brand-600" : "text-white hover:text-brand-400"
                  )}>
                    Sign In
                  </Link>
                  <Link href="/register" className="btn-primary py-2 text-sm">
                    Sign Up
                  </Link>
                </div>
              )}

              {/* Mobile menu toggle */}
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className={clsx(
                  "md:hidden p-2 rounded-xl transition-colors",
                  isScrolled ? "hover:bg-dark-50 text-dark-700" : "hover:bg-white/10 text-white"
                )}
              >
                {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-dark-100 overflow-hidden"
            >
              <div className="p-4 space-y-2">
                <form onSubmit={handleSearch} className="mb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search products..."
                      className="input pl-9"
                    />
                  </div>
                </form>
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-700 hover:bg-brand-50 hover:text-brand-600 font-medium transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                {!session && (
                  <div className="flex gap-3 pt-2">
                    <Link href="/login" className="btn-secondary flex-1 text-center">Sign In</Link>
                    <Link href="/register" className="btn-primary flex-1 text-center">Sign Up</Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Spacer for fixed navbar */}
      <div className="h-16" />

      <CartDrawer isOpen={isOpen} onClose={closeCart} />
    </>
  )
}
