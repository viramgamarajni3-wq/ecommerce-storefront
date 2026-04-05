"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ChevronRight, Settings, Monitor, Printer, Shield, Wrench, GraduationCap } from "lucide-react"

const icons: Record<string, any> = {
  "laptop-repair": Monitor,
  "desktop-repair": Settings,
  "printer-repair": Printer,
  "cctv-installation": Shield,
  "computer-amc": Wrench,
  "wilcom-training": GraduationCap
}

export function ServicesSection({ services }: { services: any[] }) {
  if (!services?.length) return null

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-500/5 blur-[100px] rounded-full -mr-40 -mt-40" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 text-center sm:text-left">
          <div>
            <p className="text-brand-500 font-bold text-xs uppercase tracking-widest mb-3">Excellence in Service</p>
            <h2 className="font-outfit text-3xl sm:text-[40px] font-black text-slate-900 tracking-tight leading-none">Our Expert Services</h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[15px] font-bold text-brand-500 hover:text-brand-600 transition-colors group"
          >
            All Services
            <span className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center group-hover:bg-orange-100 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 6).map((service, idx) => {
            const Icon = icons[service.slug] || Wrench
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="group p-8 bg-slate-50 border border-slate-100 rounded-[2rem] hover:bg-white hover:border-brand-200 hover:shadow-[0_20px_50px_rgba(255,108,0,0.08)] transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-brand-500 mb-6 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
                  {service.description}
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 group-hover:text-brand-500 transition-colors"
                >
                  Book Now
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
