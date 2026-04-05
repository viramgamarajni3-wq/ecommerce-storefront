"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Zap } from "lucide-react"

export function PromoBanner() {
  return (
    <section className="py-16 bg-white">
      <div className="section">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-dark-950 via-slate-800 to-dark-900 p-12 text-center"
        >
          {/* Orbs */}
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/15 border border-brand-500/25 mb-6">
              <Zap className="w-4 h-4 text-brand-400 fill-brand-400" />
              <span className="text-brand-300 text-sm font-semibold">Limited Time Offer</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Up to <span className="text-gradient">60% Off</span><br />on Top Brands
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-lg mx-auto">
              Shop the biggest sale of the year. Exclusive deals on electronics, fashion, and more.
            </p>
            <Link href="/products?featured=true" className="btn-primary text-lg px-8 py-4 shadow-glow-lg">
              Shop the Sale <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
