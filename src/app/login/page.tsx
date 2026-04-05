"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter, useSearchParams } from "next/navigation"
import { useForm } from "react-hook-form"
import { motion } from "framer-motion"
import { Eye, EyeOff, Loader2, Lock, Mail, ArrowRight, ShoppingBag } from "lucide-react"
import Link from "next/link"
import toast from "react-hot-toast"
import { Suspense } from "react"

function LoginForm() {
  const router = useRouter()
  const params = useSearchParams()
  const callbackUrl = params.get("callbackUrl") || "/"
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm<{ email: string; password: string }>()

  const onSubmit = async (data: { email: string; password: string }) => {
    setLoading(true)
    const result = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    })
    setLoading(false)

    if (result?.ok) {
      toast.success("Welcome back! 👋")
      router.push(callbackUrl)
    } else {
      toast.error("Invalid email or password")
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-orange-50/50 p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }} 
        animate={{ opacity: 1, scale: 1, y: 0 }} 
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-[440px] bg-white rounded-[2rem] p-8 sm:p-10 shadow-xl shadow-slate-200/50 border border-slate-100"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-orange-600 flex items-center justify-center mx-auto mb-5 shadow-glow">
            <ShoppingBag className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-[28px] font-black text-slate-900 font-outfit tracking-tight mb-2">Welcome back</h1>
          <p className="text-slate-500 font-medium text-[15px]">Sign in to your ShopHub account</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-[13px] font-bold text-slate-700 tracking-wide uppercase mb-2">Email</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
              <input
                {...register("email", { required: "Email is required", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email" } })}
                type="email" placeholder="you@example.com"
                className={`w-full bg-slate-50 pl-12 pr-4 py-3.5 rounded-xl border-1.5 transition-colors text-[15px] outline-none ${errors.email ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10" : "border-slate-200 focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 placeholder:text-slate-400"}`}
              />
            </div>
            {errors.email && <p className="text-rose-500 text-xs font-bold mt-2">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="block text-[13px] font-bold text-slate-700 tracking-wide uppercase">Password</label>
              <Link href="/forgot-password" className="text-sm text-brand-500 hover:text-brand-600 font-bold transition-colors">Forgot?</Link>
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
              <input
                {...register("password", { required: "Password is required" })}
                type={showPassword ? "text" : "password"} placeholder="••••••••"
                className={`w-full bg-slate-50 pl-12 pr-12 py-3.5 rounded-xl border-1.5 transition-colors text-[15px] outline-none tracking-wide ${errors.password ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10" : "border-slate-200 focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 placeholder:text-slate-400"}`}
              />
              <button type="button" onClick={() => setShowPassword(v => !v)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.password && <p className="text-rose-500 text-xs font-bold mt-2">{errors.password.message}</p>}
          </div>

          <button type="submit" disabled={loading}
            className="w-full btn-primary justify-center py-4 text-[17px] shadow-glow mt-4">
            {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <ArrowRight className="w-5 h-5 mr-2" />}
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>

        <p className="text-center font-medium text-[15px] text-slate-500 mt-8">
          New to ShopHub?{" "}
          <Link href="/register" className="text-brand-600 font-bold hover:underline underline-offset-4">Create account</Link>
        </p>

        {/* Vendor link */}
        <div className="text-center mt-6 pt-6 border-t border-slate-100">
          <Link href="http://localhost:3002" className="text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors">
            Vendor Portal Sign In →
          </Link>
        </div>
      </motion.div>
    </main>
  )
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}
