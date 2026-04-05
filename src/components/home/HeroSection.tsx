"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Cpu, ArrowRight, Zap, ShieldCheck, MonitorPlay } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#0A0B10]">
      {/* Animated background grids & orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_40%,#000_20%,transparent_100%)]" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-brand-500/20 blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-blue-600/20 blur-[120px]"
        />
      </div>

      <div className="section relative z-10 py-24 w-full max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 backdrop-blur-md"
            >
              <Zap className="w-4 h-4 text-brand-500 fill-brand-500" />
              <span className="text-slate-300 text-sm font-semibold tracking-wide uppercase">SJ INFOTECH — Sales & Service</span>
            </motion.div>

            {/* Headline */}
            <div className="space-y-6">
              <h1 className="font-outfit text-5xl lg:text-[72px] font-black leading-[1.1] tracking-tight">
                <span className="text-white">Expert Sales &</span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-orange-600">IT Solutions</span>
                <br />
                <span className="text-white">In Mumbai.</span>
              </h1>
              <p className="text-slate-400 text-lg sm:text-xl max-w-lg leading-relaxed font-medium">
                Your one-stop destination for Premium Laptops, CCTV Security, and Professional PC Repair Services in Dahisar East.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/products" className="btn-primary text-lg px-8 py-4.5 shadow-glow">
                <Cpu className="w-5 h-5 mr-2" />
                Shop Hardware
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 text-lg px-8 py-4 font-bold rounded-xl text-white bg-slate-800/80 hover:bg-slate-700 border border-slate-700 transition-all duration-300"
              >
                Our Services
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-6 border-t border-slate-800/80 mt-8">
              {[
                { value: "Dahisar East", label: "Mumbai Location" },
                { value: "10+ Years", label: "Industry Expertise" },
                { value: "Verified", label: "Service Provider" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-xl font-black font-outfit text-white mb-1 whitespace-nowrap">{stat.value}</div>
                  <div className="text-brand-500 text-[11px] font-bold uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right column — stylized hardware representation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:flex items-center justify-center h-[600px]"
          >
            {/* Main hero showcase */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-20 w-full max-w-md aspect-square rounded-[3rem] border border-slate-800 bg-slate-900/50 backdrop-blur-2xl shadow-2xl flex items-center justify-center p-8 overlow-visible"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 to-transparent rounded-[3rem]" />
              {/* Abstract GPU/Motherboard graphic */}
              <div className="relative w-full h-full bg-slate-950 rounded-[2rem] border border-slate-800 p-6 flex flex-col gap-4 shadow-inner">
                 <div className="flex justify-between items-center">
                   <div className="w-16 h-16 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
                     <Cpu className="w-8 h-8 text-orange-500" />
                   </div>
                   <div className="flex gap-2">
                     <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                     <div className="w-3 h-3 rounded-full bg-slate-800" />
                   </div>
                 </div>
                 <div className="w-full flex-1 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%)] bg-[length:10px_10px]" />
                    <MonitorPlay className="w-16 h-16 text-slate-700" />
                 </div>
                 <div className="grid grid-cols-4 gap-2 h-12">
                   {[1,2,3,4].map(i => <div key={i} className="rounded-lg bg-brand-500/20 border border-brand-500/30" />)}
                 </div>
              </div>
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-10 right-0 z-30 rounded-2xl p-4 bg-slate-800/90 backdrop-blur-xl border border-slate-700 shadow-xl"
            >
              <div className="flex flex-col gap-1">
                <span className="text-white text-sm font-bold">RTX 4090 In Stock</span>
                <span className="text-emerald-400 text-xs font-bold uppercase tracking-wider">Ships Today</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-20 -left-10 z-30 rounded-2xl p-4 bg-slate-800/90 backdrop-blur-xl border border-slate-700 shadow-xl flex items-center gap-3"
            >
              <ShieldCheck className="w-8 h-8 text-brand-500" />
              <div className="flex flex-col">
                <span className="text-white text-sm font-bold">3-Year Warranty</span>
                <span className="text-slate-400 text-xs font-medium">On All Custom Builds</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
