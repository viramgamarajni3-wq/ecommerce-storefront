"use client"

import { Truck, Shield, RotateCcw, Headphones } from "lucide-react"
import { motion } from "framer-motion"

const BADGES = [
  { icon: Truck,       title: "Free Shipping",    sub: "On orders above ₹500" },
  { icon: Shield,      title: "Secure Payments",  sub: "100% safe & encrypted" },
  { icon: RotateCcw,   title: "Easy Returns",     sub: "7-day hassle-free returns" },
  { icon: Headphones,  title: "24/7 Support",     sub: "Always here to help" },
]

export function TrustBadges() {
  return (
    <section className="py-12 bg-white border-y border-dark-100">
      <div className="section">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {BADGES.map(({ icon: Icon, title, sub }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-50 flex items-center justify-center flex-shrink-0">
                <Icon className="w-6 h-6 text-brand-500" />
              </div>
              <div>
                <p className="font-bold text-dark-900 text-sm">{title}</p>
                <p className="text-dark-400 text-xs mt-0.5">{sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
