import Link from "next/link"
import { ShoppingBag, Mail, Phone, MapPin, Instagram, Twitter, Facebook, Youtube } from "lucide-react"

const FOOTER_LINKS = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
    { label: "Press", href: "/press" },
  ],
  Support: [
    { label: "Help Center", href: "/help" },
    { label: "Track Order", href: "/orders" },
    { label: "Returns & Refunds", href: "/returns" },
    { label: "Contact Us", href: "/contact" },
  ],
  Sellers: [
    { label: "Sell on ShopHub", href: "/vendor/register" },
    { label: "Vendor Dashboard", href: "http://localhost:3002" },
    { label: "Seller Policies", href: "/seller-policies" },
    { label: "Shipping Info", href: "/shipping" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "Sitemap", href: "/sitemap" },
  ],
}

const SOCIAL_LINKS = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Youtube, href: "#", label: "YouTube" },
]

export function Footer() {
  return (
    <footer className="bg-dark-950 text-white">
      {/* Top section */}
      <div className="section py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2 space-y-5">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl">ShopHub</span>
            </Link>
            <p className="text-dark-300 text-sm leading-relaxed max-w-xs">
              India&apos;s fastest-growing multi-vendor marketplace. Shop from thousands of verified sellers with best prices & fast delivery.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-dark-400 text-sm">
                <Mail className="w-4 h-4 text-brand-500 flex-shrink-0" />
                <span>support@shophub.in</span>
              </div>
              <div className="flex items-center gap-2 text-dark-400 text-sm">
                <Phone className="w-4 h-4 text-brand-500 flex-shrink-0" />
                <span>1800-123-4567 (Toll Free)</span>
              </div>
              <div className="flex items-center gap-2 text-dark-400 text-sm">
                <MapPin className="w-4 h-4 text-brand-500 flex-shrink-0" />
                <span>Mumbai, Maharashtra, India</span>
              </div>
            </div>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/8 hover:bg-brand-500 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section} className="space-y-4">
              <h3 className="font-semibold text-white text-sm uppercase tracking-wider">{section}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-dark-400 text-sm hover:text-brand-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="section py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-dark-500">
          <p>© {new Date().getFullYear()} ShopHub Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-xs">Payments secured by</span>
            <span className="font-bold text-brand-400 text-xs">Razorpay</span>
            <span className="text-dark-700">|</span>
            <span className="text-xs">Images hosted on</span>
            <span className="font-bold text-blue-400 text-xs">Cloudinary</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
