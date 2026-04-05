"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { motion, AnimatePresence } from "framer-motion"
import { X, Send, BoxesIcon, Building2, User, Mail, Phone, MessageSquare, Loader2 } from "lucide-react"
import axios from "axios"
import toast from "react-hot-toast"

export function BulkInquiryForm({ 
  product, 
  variantId, 
  isOpen, 
  onClose 
}: { 
  product: any, 
  variantId?: string,
  isOpen: boolean,
  onClose: () => void 
}) {
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const onSubmit = async (data: any) => {
    setLoading(true)
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:9000/api/v1"
      await axios.post(`${API_URL}/inquiries`, {
        ...data,
        productId: product.id,
        variantId: variantId,
        requestedQuantity: Number(data.requestedQuantity)
      })
      toast.success("Inquiry submitted! We'll get back to you soon.")
      reset()
      onClose()
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to submit inquiry")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[999]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl bg-white rounded-[2.5rem] shadow-2xl z-[1000] overflow-hidden"
          >
            <div className="p-8 sm:p-10">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
                    <BoxesIcon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-900 leading-tight">Bulk Inquiry</h2>
                    <p className="text-slate-500 text-sm font-medium">Request custom pricing for volume</p>
                  </div>
                </div>
                <button onClick={onClose} className="w-10 h-10 bg-slate-50 hover:bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-8 flex items-center gap-4">
                 <div className="w-16 h-16 bg-white rounded-xl border border-slate-200 overflow-hidden shrink-0">
                    <img src={product.thumbnail || product.image_url} className="w-full h-full object-cover" alt="" />
                 </div>
                 <div>
                    <h4 className="font-bold text-slate-800 leading-tight">{product.name}</h4>
                    <p className="text-xs text-slate-400 mt-1 uppercase font-black tracking-widest">{product.category_name || "Hardware"}</p>
                 </div>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 absolute left-4 top-3 z-10">Full Name *</label>
                    <User className="w-4 h-4 text-slate-300 absolute left-4 bottom-3.5" />
                    <input {...register("customerName", { required: true })} className="w-full bg-slate-50 border-transparent focus:border-emerald-500 focus:bg-white focus:ring-0 rounded-2xl pt-8 pb-3 px-10 text-sm font-bold transition-all transition-all" placeholder="John Doe" />
                  </div>
                  <div className="relative">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 absolute left-4 top-3 z-10">Company Name</label>
                    <Building2 className="w-4 h-4 text-slate-300 absolute left-4 bottom-3.5" />
                    <input {...register("companyName")} className="w-full bg-slate-50 border-transparent focus:border-emerald-500 focus:bg-white focus:ring-0 rounded-2xl pt-8 pb-3 px-10 text-sm font-bold transition-all" placeholder="Tech Solutions Ltd" />
                  </div>
                  <div className="relative">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 absolute left-4 top-3 z-10">Work Email *</label>
                    <Mail className="w-4 h-4 text-slate-300 absolute left-4 bottom-3.5" />
                    <input {...register("email", { required: true })} type="email" className="w-full bg-slate-50 border-transparent focus:border-emerald-500 focus:bg-white focus:ring-0 rounded-2xl pt-8 pb-3 px-10 text-sm font-bold transition-all" placeholder="john@company.com" />
                  </div>
                  <div className="relative">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 absolute left-4 top-3 z-10">Phone Number</label>
                    <Phone className="w-4 h-4 text-slate-300 absolute left-4 bottom-3.5" />
                    <input {...register("phone")} className="w-full bg-slate-50 border-transparent focus:border-emerald-500 focus:bg-white focus:ring-0 rounded-2xl pt-8 pb-3 px-10 text-sm font-bold transition-all" placeholder="+91 00000 00000" />
                  </div>
                  <div className="relative">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 absolute left-4 top-3 z-10">Quantity *</label>
                    <BoxesIcon className="w-4 h-4 text-slate-300 absolute left-4 bottom-3.5" />
                    <input {...register("requestedQuantity", { required: true })} type="number" min="1" className="w-full bg-slate-50 border-transparent focus:border-emerald-500 focus:bg-white focus:ring-0 rounded-2xl pt-8 pb-3 px-10 text-sm font-bold transition-all" placeholder="Minimum 10" />
                  </div>
                  <div className="relative">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 absolute left-4 top-3 z-10">Budget Range</label>
                    <span className="absolute left-4 bottom-3.5 text-slate-300 font-bold text-sm">₹</span>
                    <input {...register("budgetRange")} className="w-full bg-slate-50 border-transparent focus:border-emerald-500 focus:bg-white focus:ring-0 rounded-2xl pt-8 pb-3 px-10 text-sm font-bold transition-all" placeholder="Expected price" />
                  </div>
                </div>

                <div className="relative">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 absolute left-4 top-3 z-10">Requirements & Notes</label>
                  <MessageSquare className="w-4 h-4 text-slate-300 absolute left-4 top-10" />
                  <textarea {...register("message")} rows={3} className="w-full bg-slate-50 border-transparent focus:border-emerald-500 focus:bg-white focus:ring-0 rounded-2xl pt-10 pb-3 px-10 text-sm font-bold transition-all" placeholder="Tell us more about your needs..." />
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 text-white rounded-2xl font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-xl shadow-emerald-100 transition-all hover:-translate-y-0.5 active:translate-y-0"
                  >
                    {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-5 h-5" />}
                    Submit Quote Request
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
