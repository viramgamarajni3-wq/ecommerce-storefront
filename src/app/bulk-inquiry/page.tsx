"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { submitBulkInquiry } from "@/lib/api"
import { CheckCircle, ShoppingBag, Mail, Phone, Users, Plus, Minus, Send } from "lucide-react"

export default function BulkInquiryPage() {
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    customerName: "",
    companyName: "",
    email: "",
    phone: "",
    requestedQuantity: 50,
    message: "",
    productId: "" // Optional if coming from a product page
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await submitBulkInquiry(formData)
      setSubmitted(true)
    } catch (error) {
      alert("Failed to submit inquiry. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  const adjustQty = (amount: number) => {
    setFormData(prev => ({ ...prev, requestedQuantity: Math.max(10, prev.requestedQuantity + amount) }))
  }

  return (
    <main className="min-h-screen bg-slate-50 py-20 overflow-hidden relative">
      {/* Decorative Orbs */}
      <div className="absolute top-20 -left-20 w-80 h-80 bg-brand-500/10 blur-[100px] rounded-full" />
      <div className="absolute bottom-20 -right-20 w-80 h-80 bg-blue-500/10 blur-[100px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          <div className="space-y-12">
            <div>
              <p className="text-brand-500 font-bold text-xs uppercase tracking-widest mb-3">Enterprise Sales</p>
              <h1 className="font-outfit text-4xl sm:text-5xl lg:text-[64px] font-black text-slate-900 tracking-tight leading-[1.05] mb-8"> Request A <br/> Bulk Quote </h1>
              <p className="text-slate-500 text-lg sm:text-xl leading-relaxed max-w-lg font-medium">
                Looking for 50+ laptops or a complete CCTV setup for your organization? Get unbeatable B2B pricing and wholesale rates from SJ INFOTECH.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
               <div className="flex items-center gap-4 group">
                 <div className="w-14 h-14 flex-shrink-0 rounded-[1.25rem] bg-white border border-slate-200 flex items-center justify-center text-brand-500 shadow-sm group-hover:bg-brand-500 group-hover:text-white transition-all duration-300">
                   <Users className="w-7 h-7" />
                 </div>
                 <div className="flex flex-col">
                   <span className="text-slate-900 text-base font-bold tracking-tight">Dedicated Support</span>
                   <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Account Managers</span>
                 </div>
               </div>
               <div className="flex items-center gap-4 group">
                 <div className="w-14 h-14 flex-shrink-0 rounded-[1.25rem] bg-white border border-slate-200 flex items-center justify-center text-brand-500 shadow-sm group-hover:bg-brand-500 group-hover:text-white transition-all duration-300">
                   <ShoppingBag className="w-7 h-7" />
                 </div>
                 <div className="flex flex-col">
                   <span className="text-slate-900 text-base font-bold tracking-tight">Wholesale Rates</span>
                   <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Bulk Discounts</span>
                 </div>
               </div>
            </div>

            <div className="p-8 bg-slate-900/5 rounded-[2rem] border border-slate-200 space-y-4">
               <div className="flex items-center gap-3 text-slate-700">
                  <CheckCircle size={20} className="text-emerald-500" />
                  <span className="font-bold text-[15px]">GST Invoice Available</span>
               </div>
               <div className="flex items-center gap-3 text-slate-700">
                  <CheckCircle size={20} className="text-emerald-500" />
                  <span className="font-bold text-[15px]">On-site Warranty Support</span>
               </div>
               <div className="flex items-center gap-3 text-slate-700">
                  <CheckCircle size={20} className="text-emerald-500" />
                  <span className="font-bold text-[15px]">Pan-India Shipping</span>
               </div>
            </div>
          </div>

          <div className="bg-white border-4 border-slate-100 rounded-[3rem] p-8 md:p-14 shadow-[0_40px_100px_rgba(0,0,0,0.06)] relative overflow-hidden">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20 space-y-8"
              >
                <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle size={48} />
                </div>
                <div className="space-y-4">
                  <h2 className="text-4xl font-black text-slate-900 leading-tight">Quote Requested!</h2>
                  <p className="text-slate-500 font-bold text-lg">Our account managers will prepare your custom quote and contact you within 1 business day.</p>
                </div>
                <button onClick={() => setSubmitted(false)} className="btn-primary text-lg px-8 py-4">New Inquiry</button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="mb-10 text-center">
                  <h2 className="text-3xl font-black text-slate-900 mb-3">Bulk Inquiry Form</h2>
                  <p className="text-slate-500 text-[15px] font-bold">Provide your requirements for a personalized price quote.</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[13px] font-black text-slate-700 uppercase tracking-wider ml-1">Contact Name</label>
                    <input 
                      required
                      className="w-full px-6 py-4.5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-brand-500 focus:bg-white transition-all font-bold text-slate-900 outline-none"
                      value={formData.customerName}
                      onChange={e => setFormData({...formData, customerName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[13px] font-black text-slate-700 uppercase tracking-wider ml-1">Company / Org</label>
                    <input 
                      className="w-full px-6 py-4.5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-brand-500 focus:bg-white transition-all font-bold text-slate-900 outline-none"
                      value={formData.companyName}
                      onChange={e => setFormData({...formData, companyName: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[13px] font-black text-slate-700 uppercase tracking-wider ml-1">Work Email</label>
                    <input 
                      required
                      type="email"
                      className="w-full px-6 py-4.5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-brand-500 focus:bg-white transition-all font-bold text-slate-900 outline-none"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[13px] font-black text-slate-700 uppercase tracking-wider ml-1">Phone Number</label>
                    <input 
                      required
                      type="tel"
                      className="w-full px-6 py-4.5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-brand-500 focus:bg-white transition-all font-bold text-slate-900 outline-none"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[13px] font-black text-slate-700 uppercase tracking-wider ml-1 block">Requested Quantity</label>
                  <div className="flex items-center gap-6 p-4 bg-slate-50 border-2 border-slate-100 rounded-3xl justify-between">
                    <button type="button" onClick={() => adjustQty(-10)} className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brand-500 hover:border-brand-500 shadow-sm transition-all active:scale-95"><Minus size={24} /></button>
                    <span className="text-3xl font-black text-slate-900 font-outfit">{formData.requestedQuantity} <span className="text-sm font-bold text-slate-400 ml-1 tracking-widest uppercase">Units</span></span>
                    <button type="button" onClick={() => adjustQty(10)} className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brand-500 hover:border-brand-500 shadow-sm transition-all active:scale-95"><Plus size={24} /></button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[13px] font-black text-slate-700 uppercase tracking-wider ml-1">Specific Requirements</label>
                  <textarea 
                    rows={4}
                    placeholder="E.g. 50x Laptops with 16GB RAM, 512GB SSD..."
                    className="w-full px-6 py-4.5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-brand-500 focus:bg-white transition-all font-medium text-slate-900 outline-none resize-none"
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                  />
                </div>

                <button 
                  disabled={submitting}
                  type="submit" 
                  className="w-full py-6 bg-brand-500 hover:bg-orange-600 text-white rounded-[1.5rem] font-black text-xl transition-all shadow-glow flex items-center justify-center gap-3 relative overflow-hidden group"
                >
                  {submitting ? "Sending..." : (
                    <>
                      <span className="relative z-10">Send Request</span>
                      <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform relative z-10" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </main>
  )
}
