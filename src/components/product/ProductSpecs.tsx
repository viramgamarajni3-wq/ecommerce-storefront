"use client"

import { Cpu, Maximize, MonitorPlay, Zap, HardDrive, Wifi } from "lucide-react"

export function ProductSpecs({ product, specs }: { product: any, specs?: Record<string, string> }) {
  const hardwareSpecs = {
    "Brand": product.brand,
    "Model": product.model,
    "Condition": product.condition,
    "Processor": product.processor,
    "CPU Generation": product.cpu_generation,
    "GPU": product.gpu,
    "RAM": product.ram,
    "Storage": product.storage,
    "Storage Type": product.storage_type,
    "Motherboard": product.motherboard,
    "Power Supply": product.power_supply,
    "Display Size": product.display_size,
    "Ports": product.ports,
    "Operating System": product.operating_system,
    "Warranty": product.warranty,
    "Material": product.material,
    "Country of Origin": product.origin_country,
  }

  // Filter out empty values
  const displaySpecs = Object.fromEntries(
    Object.entries(hardwareSpecs).filter(([_, v]) => v != null && v !== "")
  )

  // Fallback if no specs
  const finalSpecs = Object.keys(displaySpecs).length > 0 ? displaySpecs : {
    "Material/Build": "Premium Aluminum/Plastic",
    "Weight": "Varies by configuration",
    "Dimensions": "Standard ATX / Component size",
    "Warranty": "1 Year Manufacturer Warranty"
  }

  return (
    <div className="mt-10 pt-10 border-t border-slate-200">
      <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-6 font-outfit tracking-tight">Technical Specifications</h2>
      
      <div className="bg-white rounded-[1.5rem] border border-slate-200 overflow-hidden shadow-[0_2px_10px_rgb(0,0,0,0.02)]">
        <div className="grid grid-cols-1 sm:grid-cols-2">
          {Object.entries(finalSpecs || {}).map(([key, value], idx) => (
            <div key={key} className={`flex flex-col sm:flex-row gap-2 sm:gap-6 p-4 md:p-5 ${idx % 2 === 0 ? 'bg-slate-50/50' : 'bg-white'} border-b border-slate-100 last:border-0`}>
              <span className="text-sm font-bold text-slate-500 sm:w-1/3 shrink-0">{key}</span>
              <span className="text-[15px] font-semibold text-slate-900 leading-snug">{value as string}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {[
          { icon: Cpu, label: "High Performance" },
          { icon: HardDrive, label: "Reliable Support" },
          { icon: MonitorPlay, label: "Tested Hardware" },
          { icon: Zap, label: "Quick Delivery" },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center justify-center p-5 bg-white border border-slate-100 rounded-2xl gap-3 text-center">
             <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-brand-500">
               <Icon className="w-5 h-5" />
             </div>
             <span className="text-[13px] font-bold text-slate-700 leading-tight">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
