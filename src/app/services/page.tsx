"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { getServices, submitServiceRequest } from "@/lib/api"
import { CheckCircle, Clock, MapPin, Phone, MessageSquare, Wrench } from "lucide-react"

export default function ServicesPage() {
  const [services, setServices] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    customer_name: "",
    phone: "",
    email: "",
    service_type: "",
    description: "",
    address: ""
  })

  useEffect(() => {
    getServices()
      .then(res => {
        setServices(res.data)
        if (res.data.length > 0) {
          setFormData(prev => ({ ...prev, service_type: res.data[0].name }))
        }
      })
      .finally(() => setLoading(false))
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const selectedService = services.find(s => s.name === formData.service_type)
      await submitServiceRequest({
        ...formData,
        service_id: selectedService?.id
      })
      setSubmitted(true)
    } catch (error) {
      alert("Failed to submit request. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>

  return (
    <main className="min-h-screen bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left: Info & List */}
          <div className="space-y-12">
            <div>
              <p className="text-brand-500 font-bold text-xs uppercase tracking-widest mb-3">Service & Repair</p>
              <h1 className="font-outfit text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-6"> Professional Support <br/> For Your Technology </h1>
              <p className="text-slate-500 text-lg leading-relaxed max-w-lg font-medium">
                From laptop repairs to complex CCTV installations, SJ INFOTECH provides fast, reliable, and affordable services in Mumbai.
              </p>
            </div>

            <div className="space-y-6">
              {services.map((service, idx) => (
                <motion.div 
                  key={service.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-5 p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-brand-500/20 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-50 border border-brand-100 flex items-center justify-center text-brand-500 flex-shrink-0">
                    <Wrench className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">{service.name}</h3>
                    <p className="text-slate-500 text-sm font-medium">{service.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-8 pt-8">
               <div className="flex items-center gap-3">
                 <Clock className="w-5 h-5 text-brand-500" />
                 <span className="text-sm font-bold text-slate-700">Quick Turnaround</span>
               </div>
               <div className="flex items-center gap-3">
                 <CheckCircle className="w-5 h-5 text-brand-500" />
                 <span className="text-sm font-bold text-slate-700">Expert Technicians</span>
               </div>
            </div>
          </div>

          {/* Right: Request Form */}
          <div className="bg-white border border-slate-200 rounded-[2.5rem] p-8 md:p-12 shadow-[0_30px_80px_rgba(0,0,0,0.05)] sticky top-24">
            {submitted ? (
              <div className="text-center py-20 space-y-6">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle size={40} />
                </div>
                <h2 className="text-3xl font-black text-slate-900">Request Sent!</h2>
                <p className="text-slate-500 font-medium">Our team will contact you within 2-4 hours to confirm your appointment.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="btn-primary"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="mb-8">
                  <h2 className="text-2xl font-black text-slate-900 mb-2">Book a Service</h2>
                  <p className="text-slate-500 text-sm font-semibold">Fill out the form below and we'll get back to you immediately.</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[13px] font-black text-slate-700 uppercase tracking-wider">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. John Doe"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium"
                      value={formData.customer_name}
                      onChange={e => setFormData({...formData, customer_name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[13px] font-black text-slate-700 uppercase tracking-wider">Phone Number</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="+91 91234 56789"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[13px] font-black text-slate-700 uppercase tracking-wider">Service Type</label>
                  <select 
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-bold appearance-none"
                    value={formData.service_type}
                    onChange={e => setFormData({...formData, service_type: e.target.value})}
                  >
                    {services.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[13px] font-black text-slate-700 uppercase tracking-wider">Problem Description</label>
                  <textarea 
                    rows={4}
                    placeholder="Briefly describe the issue..."
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium resize-none"
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[13px] font-black text-slate-700 uppercase tracking-wider">Pickup/Visit Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-5 top-5 text-slate-400 w-5 h-5" />
                    <input 
                      type="text" 
                      placeholder="Shop/Flat No, Building, Area"
                      className="w-full pl-12 pr-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium"
                      value={formData.address}
                      onChange={e => setFormData({...formData, address: e.target.value})}
                    />
                  </div>
                </div>

                <button 
                  disabled={submitting}
                  type="submit" 
                  className="w-full py-5 bg-slate-900 hover:bg-black text-white rounded-2xl font-black text-lg transition-all transform active:scale-[0.98] disabled:opacity-50 inline-flex items-center justify-center gap-3 shadow-xl"
                >
                  {submitting ? "Sending..." : (
                    <>
                      Submit Request 
                      <MessageSquare size={20} />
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
