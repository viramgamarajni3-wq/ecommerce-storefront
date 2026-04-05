"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { motion } from "framer-motion"
import { CreditCard, MapPin, Loader2, Shield, Truck } from "lucide-react"
import { useRouter } from "next/navigation"
import { useCartStore } from "@/store/cart"
import { medusaClient } from "@/lib/medusa"
import toast from "react-hot-toast"
import Image from "next/image"

const checkoutSchema = z.object({
  first_name: z.string().min(2, "Required"),
  last_name: z.string().min(2, "Required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(10, "Valid phone required"),
  address_1: z.string().min(5, "Required"),
  address_2: z.string().optional(),
  city: z.string().min(2, "Required"),
  province: z.string().optional(),
  postal_code: z.string().min(6, "Valid pincode required"),
  country_code: z.string().default("in"),
})

type CheckoutForm = z.infer<typeof checkoutSchema>

export default function CheckoutPage() {
  const router = useRouter()
  const { cart, cartId, clearCart, initCart } = useCartStore()
  const [isProcessing, setIsProcessing] = useState(false)
  const [shippingOptions, setShippingOptions] = useState<any[]>([])
  const [selectedShipping, setSelectedShipping] = useState<string>("")
  const [step, setStep] = useState(1) // 1: Address, 2: Shipping, 3: Payment

  useEffect(() => {
    if (!cart) initCart()
  }, [cart, initCart])

  const { register, handleSubmit, formState: { errors }, watch } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { country_code: "in" }
  })

  // 1. Submit Address
  const onAddressSubmit = async (data: CheckoutForm) => {
    if (!cartId) return
    setIsProcessing(true)
    try {
      // Update cart with email and address
      await medusaClient.carts.update(cartId, {
        email: data.email,
        shipping_address: {
          first_name: data.first_name,
          last_name: data.last_name,
          phone: data.phone,
          address_1: data.address_1,
          address_2: data.address_2,
          city: data.city,
          province: data.province,
          postal_code: data.postal_code,
          country_code: data.country_code,
        },
      })
      // Fetch shipping options
      const { shipping_options } = await medusaClient.shippingOptions.listCartOptions(cartId)
      setShippingOptions(shipping_options)
      if (shipping_options.length) setSelectedShipping(shipping_options[0].id)
      setStep(2)
      setIsProcessing(false)
    } catch (err: any) {
      toast.error("Failed to save address. Check fields.")
      setIsProcessing(false)
    }
  }

  // 2. Select Shipping
  const onShippingSubmit = async () => {
    if (!cartId || !selectedShipping) return
    setIsProcessing(true)
    try {
      await medusaClient.carts.addShippingMethod(cartId, { option_id: selectedShipping })
      await medusaClient.carts.createPaymentSessions(cartId)
      // Default to "manual" or first provider
      await medusaClient.carts.setPaymentSession(cartId, { provider_id: "manual" })
      setStep(3)
      setIsProcessing(false)
    } catch {
      toast.error("Failed to set shipping method")
      setIsProcessing(false)
    }
  }

  // 3. Complete Payment
  const completeCheckout = async () => {
    if (!cartId) return
    setIsProcessing(true)
    try {
      const { type, data: completeData } = await medusaClient.carts.complete(cartId)
      if (type === "order") {
        clearCart()
        toast.success("Order Placed Successfully! 🎉")
        router.push(`/order-success?orderId=${completeData.id}`)
      } else {
        toast.error("Cart completion requires further action.")
        setIsProcessing(false)
      }
    } catch (err) {
      toast.error("Failed to complete order.")
      setIsProcessing(false)
    }
  }

  const items = cart?.items || []
  if (!cart) return null

  const inputClasses = (hasError: boolean) =>
    `w-full bg-slate-50 px-4 py-3 rounded-xl border-1.5 transition-colors text-[14px] font-medium outline-none ${hasError ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10" : "border-slate-200 focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 placeholder:text-slate-400"}`

  return (
    <div className="bg-slate-50/50 min-h-screen py-10 px-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-6xl mx-auto">
        <h1 className="font-outfit text-[32px] sm:text-[40px] font-black text-slate-900 mb-8 tracking-tight">Checkout</h1>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Main Area */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
            
            {/* Step 1: Address */}
            <div className={`bg-white rounded-[2rem] p-6 sm:p-8 border shadow-sm ${step === 1 ? 'border-brand-500 shadow-brand-500/10' : 'border-slate-200 opacity-60'}`}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold">1</div>
                <h2 className="font-outfit font-black text-2xl text-slate-900">Shipping Address</h2>
              </div>
              
              {step === 1 && (
                <form onSubmit={handleSubmit(onAddressSubmit)} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[12px] font-bold text-slate-700 tracking-wider uppercase mb-2">First Name</label>
                      <input {...register("first_name")} className={inputClasses(!!errors.first_name)} placeholder="John" />
                    </div>
                    <div>
                       <label className="block text-[12px] font-bold text-slate-700 tracking-wider uppercase mb-2">Last Name</label>
                       <input {...register("last_name")} className={inputClasses(!!errors.last_name)} placeholder="Doe" />
                    </div>
                    <div className="sm:col-span-2">
                       <label className="block text-[12px] font-bold text-slate-700 tracking-wider uppercase mb-2">Email</label>
                       <input {...register("email")} type="email" className={inputClasses(!!errors.email)} placeholder="john@example.com" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[12px] font-bold text-slate-700 tracking-wider uppercase mb-2">Phone</label>
                      <input {...register("phone")} className={inputClasses(!!errors.phone)} placeholder="1234567890" />
                    </div>
                    <div className="sm:col-span-2">
                       <label className="block text-[12px] font-bold text-slate-700 tracking-wider uppercase mb-2">Address</label>
                       <input {...register("address_1")} className={inputClasses(!!errors.address_1)} placeholder="Street Address" />
                    </div>
                    <div>
                       <label className="block text-[12px] font-bold text-slate-700 tracking-wider uppercase mb-2">City</label>
                       <input {...register("city")} className={inputClasses(!!errors.city)} placeholder="City" />
                    </div>
                    <div>
                       <label className="block text-[12px] font-bold text-slate-700 tracking-wider uppercase mb-2">Pincode</label>
                       <input {...register("postal_code")} className={inputClasses(!!errors.postal_code)} placeholder="400001" />
                    </div>
                  </div>
                  <button type="submit" disabled={isProcessing} className="btn-primary w-full shadow-glow py-4">
                    {isProcessing ? "Saving..." : "Continue to Delivery"}
                  </button>
                </form>
              )}
            </div>

            {/* Step 2: Shipping Method */}
            <div className={`bg-white rounded-[2rem] p-6 sm:p-8 border shadow-sm ${step === 2 ? 'border-brand-500 shadow-brand-500/10' : 'border-slate-200 opacity-60'}`}>
              <div className="flex items-center gap-4 mb-6">
                 <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold">2</div>
                 <h2 className="font-outfit font-black text-2xl text-slate-900">Delivery Method</h2>
              </div>
              {step === 2 && (
                <div className="space-y-4">
                  {shippingOptions.map(opt => (
                    <label key={opt.id} className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-colors ${selectedShipping === opt.id ? 'border-brand-500 bg-orange-50' : 'border-slate-100'}`}>
                      <div className="flex items-center gap-3">
                        <input type="radio" value={opt.id} checked={selectedShipping === opt.id} onChange={(e) => setSelectedShipping(e.target.value)} className="w-5 h-5 accent-brand-500" />
                         <span className="font-bold">{opt.name}</span>
                      </div>
                      <span className="font-bold">₹{(opt.amount / 100).toLocaleString("en-IN")}</span>
                    </label>
                  ))}
                  <button onClick={onShippingSubmit} disabled={isProcessing || !selectedShipping} className="btn-primary w-full shadow-glow py-4">
                    {isProcessing ? "Saving..." : "Continue to Payment"}
                  </button>
                </div>
              )}
            </div>

            {/* Step 3: Payment Section */}
            <div className={`bg-white rounded-[2rem] p-6 sm:p-8 border shadow-sm ${step === 3 ? 'border-brand-500 shadow-brand-500/10' : 'border-slate-200 opacity-60'}`}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold">3</div>
                <h2 className="font-outfit font-black text-2xl text-slate-900">Payment</h2>
              </div>
              {step === 3 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100">
                    <Shield className="w-8 h-8 text-emerald-500 flex-shrink-0" />
                    <p className="text-slate-600 font-medium text-[15px] leading-relaxed">
                      Payments are securely processed by <strong className="font-bold text-slate-900">Store API</strong>. 
                      You will not be charged (using Manual Payment for testing).
                    </p>
                  </div>
                  <button onClick={completeCheckout} disabled={isProcessing} className="btn-primary w-full items-center justify-center text-[17px] py-4 shadow-glow">
                    {isProcessing ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Shield className="w-5 h-5 mr-2" />}
                    Complete Order
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm sticky top-24">
              <h3 className="font-outfit font-black text-[22px] text-slate-900 mb-6">Order Summary</h3>
              <div className="flex flex-col gap-4 mb-6 max-h-[340px] overflow-y-auto px-1 custom-scrollbar">
                {items.map((item: any) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <div className="w-14 h-14 rounded-xl bg-slate-50 border border-slate-100 overflow-hidden relative">
                      {item.thumbnail && <Image src={item.thumbnail} alt={item.title} fill className="object-cover" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-900 font-bold text-[15px] line-clamp-1">{item.title}</p>
                      <p className="text-slate-500 text-[13px] font-medium">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-black text-slate-900 font-outfit text-lg">
                      ₹{((item.unit_price * item.quantity)/100).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>

               <div className="flex flex-col gap-3 border-t border-slate-100 pt-6">
                  <div className="flex justify-between text-[15px] text-slate-500 font-medium">
                    <span>Subtotal</span><span>₹{((cart.subtotal||0)/100).toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-[15px] text-slate-500 font-medium">
                    <span>Shipping</span><span>₹{((cart.shipping_total||0)/100).toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-[15px] text-slate-500 font-medium">
                    <span>Taxes</span><span>₹{((cart.tax_total||0)/100).toLocaleString("en-IN")}</span>
                  </div>
               </div>
              
               <div className="h-px bg-slate-200 my-6" />

               <div className="flex justify-between items-end mb-4">
                  <span className="text-lg font-bold text-slate-900 font-outfit uppercase tracking-widest">Total</span>
                  <span className="text-[34px] leading-none font-black text-slate-900 font-outfit tracking-tighter">₹{((cart.total||0)/100).toLocaleString("en-IN")}</span>
                </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
