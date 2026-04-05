"use client"

import { MapPin, Phone, Mail, Clock, ShieldCheck, Globe } from "lucide-react"

export function ContactInfo() {
  const contactDetails = [
    { icon: MapPin, label: "Visit Our Shop", value: "Dahisar East, Mumbai, India", sub: "SJ INFOTECH – SALES & SERVICE" },
    { icon: Phone, label: "Call Us", value: "+91 9137452392", sub: "Mon - Sat, 10 AM - 8 PM" },
    { icon: Mail, label: "Email Us", value: "sjinfotech@example.com", sub: "Quick Response Guaranteed" },
  ]

  return (
    <section className="py-24 bg-slate-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          <div className="space-y-12">
            <div className="space-y-6">
              <p className="text-brand-500 font-bold text-xs uppercase tracking-widest">Connect With Us</p>
              <h2 className="font-outfit text-3xl sm:text-[40px] font-black text-white tracking-tight leading-none">Your Trusted Technology Partner</h2>
              <p className="text-slate-400 text-lg leading-relaxed max-w-lg font-medium">
                Whether it's hardware repair, CCTV installation, or finding the perfect laptop, SJ INFOTECH is here to help. Visit our Dahisar showroom or reach out online.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
               <div className="flex items-center gap-4 group">
                 <div className="w-12 h-12 flex-shrink-0 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300">
                   <ShieldCheck className="w-6 h-6" />
                 </div>
                 <div className="flex flex-col">
                   <span className="text-white text-sm font-bold">Authorized Service</span>
                   <span className="text-slate-500 text-xs font-semibold uppercase tracking-widest">All Major Brands</span>
                 </div>
               </div>
               <div className="flex items-center gap-4 group">
                 <div className="w-12 h-12 flex-shrink-0 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300">
                   <Globe className="w-6 h-6" />
                 </div>
                 <div className="flex flex-col">
                   <span className="text-white text-sm font-bold">Reliable Hardware</span>
                   <span className="text-slate-500 text-xs font-semibold uppercase tracking-widest">New & Refurbished</span>
                 </div>
               </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
            {contactDetails.map((item) => (
              <div key={item.label} className="p-8 bg-slate-900/50 border border-slate-800 rounded-[2rem] hover:border-brand-500/30 transition-all duration-300 relative group overflow-hidden">
                <div className="absolute top-0 right-0 p-8 text-slate-800 group-hover:text-brand-500/10 transition-colors">
                  <item.icon size={64} />
                </div>
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-brand-500 mb-6 font-bold shadow-lg">
                  <item.icon className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">{item.label}</h4>
                <div className="text-xl font-bold text-white mb-1">{item.value}</div>
                <div className="text-[13px] font-bold text-slate-500 tracking-wide">{item.sub}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
