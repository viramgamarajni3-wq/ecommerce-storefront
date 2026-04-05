"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Eye, EyeOff, Loader2, Mail, Lock, User, Phone, ArrowRight, ShoppingBag, ShieldCheck } from "lucide-react"
import Link from "next/link"
import toast from "react-hot-toast"
import { signIn } from "next-auth/react"

interface RegisterForm {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
  confirmPassword: string
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:9000/api/v1"

export default function RegisterPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterForm>()
  const password = watch("password")

  const onSubmit = async (data: RegisterForm) => {
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          password: data.password,
        }),
      })
      const payload = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(payload?.message || "Registration failed")
      }
      // Auto sign-in after register
      const result = await signIn("credentials", { email: data.email, password: data.password, redirect: false })
      if (result?.ok) {
        toast.success("Account created! Welcome 🎉")
        router.push("/")
      } else {
        toast.success("Account created! Please sign in.")
        router.push("/login")
      }
    } catch (err: any) {
      toast.error(err?.message ?? "Registration failed")
    } finally {
      setLoading(false)
    }
  }

  const inputClasses = (hasError: boolean) => 
    `w-full bg-slate-50 pl-11 pr-4 py-3.5 rounded-xl border-1.5 transition-colors text-[15px] font-medium outline-none ${hasError ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10" : "border-slate-200 focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 placeholder:text-slate-400"}`

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-orange-50/50 p-6 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }} 
        animate={{ opacity: 1, scale: 1, y: 0 }} 
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-[500px] bg-white rounded-[2rem] p-8 sm:p-10 shadow-xl shadow-slate-200/50 border border-slate-100"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center mx-auto mb-5 shadow-lg">
            <ShoppingBag className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-[28px] font-black text-slate-900 font-outfit tracking-tight mb-2">Create Account</h1>
          <p className="text-slate-500 font-medium text-[15px]">Join millions of buyers on ShopHub</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Name row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-[12px] font-bold text-slate-700 tracking-wider uppercase mb-2">First Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                <input {...register("firstName", { required: true })} placeholder="John" className={inputClasses(!!errors.firstName)} />
              </div>
            </div>
            <div>
              <label className="block text-[12px] font-bold text-slate-700 tracking-wider uppercase mb-2">Last Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                <input {...register("lastName", { required: true })} placeholder="Doe" className={inputClasses(!!errors.lastName)} />
              </div>
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-[12px] font-bold text-slate-700 tracking-wider uppercase mb-2">Email</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
              <input {...register("email", { required: true, pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email" } })}
                type="email" placeholder="you@example.com" className={inputClasses(!!errors.email)} />
            </div>
            {errors.email && <p className="text-rose-500 text-xs font-bold mt-2">{errors.email.message}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-[12px] font-bold text-slate-700 tracking-wider uppercase mb-2">Phone</label>
            <div className="relative group">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
              <input {...register("phone")} placeholder="+91 98XXX XXXXX" className={inputClasses(!!errors.phone)} />
            </div>
            {errors.phone && <p className="text-rose-500 text-xs font-bold mt-2">{errors.phone.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-[12px] font-bold text-slate-700 tracking-wider uppercase mb-2">Password</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
              <input {...register("password", { required: true, minLength: { value: 8, message: "Min 8 characters" } })}
                type={showPassword ? "text" : "password"} placeholder="Min 8 characters"
                className={`w-full bg-slate-50 pl-11 pr-12 py-3.5 rounded-xl border-1.5 transition-colors text-[15px] font-medium outline-none tracking-wider ${errors.password ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10" : "border-slate-200 focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 placeholder:text-slate-400 placeholder:tracking-normal"}`} />
              <button type="button" onClick={() => setShowPassword(v => !v)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.password && <p className="text-rose-500 text-xs font-bold mt-2">{errors.password.message}</p>}
          </div>

          {/* Confirm password */}
          <div>
            <label className="block text-[12px] font-bold text-slate-700 tracking-wider uppercase mb-2">Confirm Password</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
              <input {...register("confirmPassword", { required: true, validate: v => v === password || "Passwords don't match" })}
                type={showPassword ? "text" : "password"} placeholder="Repeat password"
                className={`w-full bg-slate-50 pl-11 pr-12 py-3.5 rounded-xl border-1.5 transition-colors text-[15px] font-medium outline-none tracking-wider ${errors.confirmPassword ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10" : "border-slate-200 focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 placeholder:text-slate-400 placeholder:tracking-normal"}`} />
            </div>
            {errors.confirmPassword && <p className="text-rose-500 text-xs font-bold mt-2">{errors.confirmPassword.message}</p>}
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mt-2">
            <p className="text-[13px] text-slate-500 font-medium leading-relaxed flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              By creating an account you agree to our <Link href="/terms" className="text-brand-600 font-bold hover:underline">Terms</Link> and <Link href="/privacy" className="text-brand-600 font-bold hover:underline">Privacy Policy</Link>.
            </p>
          </div>

          <button type="submit" disabled={loading}
            className="w-full btn-primary justify-center py-4 text-[17px] shadow-glow mt-2">
            {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <ArrowRight className="w-5 h-5 mr-2" />}
            {loading ? "Creating account…" : "Create Account"}
          </button>
        </form>

        <p className="text-center font-medium text-[15px] text-slate-500 mt-8">
          Already have an account?{" "}
          <Link href="/login" className="text-brand-600 font-bold hover:underline underline-offset-4">Sign in</Link>
        </p>
      </motion.div>
    </main>
  )
}
