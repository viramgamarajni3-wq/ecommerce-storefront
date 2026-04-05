"use client"

import { useState, useEffect } from "react"
import { useSession, signOut } from "next-auth/react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { User, Shield, Package, MapPin, Save, Loader2, LogOut } from "lucide-react"
import { api } from "@/lib/api"
import toast from "react-hot-toast"
import Link from "next/link"

type Tab = "profile" | "orders" | "addresses" | "security"

const TABS: { key: Tab; icon: any; label: string }[] = [
  { key: "profile",    icon: User,    label: "Profile" },
  { key: "orders",     icon: Package, label: "Orders" },
  { key: "addresses",  icon: MapPin,  label: "Addresses" },
  { key: "security",   icon: Shield,  label: "Security" },
]

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [tab, setTab] = useState<Tab>("profile")
  const qc = useQueryClient()
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login")
  }, [status, router])

  const { data: profile, isLoading } = useQuery({
    queryKey: ["customer-profile"],
    queryFn: () => api.get("/auth/me", { headers: { Authorization: `Bearer ${(session?.user as any)?.accessToken}` } }).then(r => r.data.data),
    enabled: status === "authenticated",
  })

  const { data: orders } = useQuery({
    queryKey: ["customer-orders-mini"],
    queryFn: () => api.get("/orders", { headers: { Authorization: `Bearer ${(session?.user as any)?.accessToken}` } }).then(r => r.data.data ?? []),
    enabled: status === "authenticated",
  })

  const { register, handleSubmit } = useForm<any>({ values: profile ?? {} })

  const updateMutation = useMutation({
    mutationFn: (d: any) =>
      api.patch(
        "/auth/me",
        {
          firstName: d.first_name,
          lastName: d.last_name,
          phone: d.phone,
        },
        { headers: { Authorization: `Bearer ${(session?.user as any)?.accessToken}` } }
      ),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["customer-profile"] }); toast.success("Profile updated!") },
    onError: () => toast.error("Failed to update profile"),
  })

  const passwordMutation = useMutation({
    mutationFn: () =>
      api.patch(
        "/auth/change-password",
        { currentPassword, newPassword },
        { headers: { Authorization: `Bearer ${(session?.user as any)?.accessToken}` } }
      ),
    onSuccess: () => {
      setCurrentPassword("")
      setNewPassword("")
      setConfirmPassword("")
      toast.success("Password updated!")
    },
    onError: (err: any) => toast.error(err?.response?.data?.error || "Failed to update password"),
  })

  const onChangePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill all password fields")
      return
    }
    if (newPassword.length < 8) {
      toast.error("New password must be at least 8 characters")
      return
    }
    if (newPassword !== confirmPassword) {
      toast.error("New password and confirm password must match")
      return
    }
    passwordMutation.mutate()
  }

  if (status === "loading" || (status === "authenticated" && isLoading)) {
    return (
      <main className="min-h-[80vh] flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-brand-500 animate-spin" />
      </main>
    )
  }

  if (status !== "authenticated") return null

  const inputClasses = "w-full bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 text-[15px] font-medium outline-none transition-colors focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 placeholder:text-slate-400"

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm sticky top-24">
            {/* Avatar */}
            <div className="text-center pb-6 border-b border-slate-100 mb-6">
              <div className="w-[72px] h-[72px] rounded-full bg-gradient-to-br from-brand-500 to-orange-600 flex items-center justify-center mx-auto mb-4 text-[28px] font-black text-white shadow-lg shadow-brand-500/30 font-outfit">
                {(session?.user?.name ?? "U").charAt(0).toUpperCase()}
              </div>
              <div className="font-bold text-lg text-slate-900 font-outfit">{session?.user?.name ?? "User"}</div>
              <div className="text-[13px] font-medium text-slate-500">{session?.user?.email}</div>
            </div>

            {/* Tab nav */}
            <div className="flex flex-col gap-2">
              {TABS.map(({ key, icon: Icon, label }) => (
                <button key={key} onClick={() => setTab(key)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left w-full transition-all font-bold text-[14px] leading-none tracking-wide ${tab === key ? "bg-orange-50 text-brand-600 border-l-[3px] border-l-brand-500" : "bg-transparent text-slate-500 hover:bg-slate-50 border-l-[3px] border-transparent"}`}>
                  <Icon className="w-[18px] h-[18px]" /> {label}
                </button>
              ))}
            </div>

            <div className="border-t border-slate-100 mt-6 pt-4">
              <button onClick={() => signOut({ callbackUrl: "/" })}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-left w-full bg-transparent text-rose-500 font-bold text-[14px] leading-none tracking-wide hover:bg-rose-50 transition-colors">
                <LogOut className="w-[18px] h-[18px]" /> Sign Out
              </button>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <motion.div key={tab} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }}>
            {/* Profile Tab */}
            {tab === "profile" && (
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
                <h2 className="text-[22px] font-black text-slate-900 mb-8 font-outfit tracking-tight">Personal Details</h2>
                <form onSubmit={handleSubmit(d => updateMutation.mutate(d))}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">First Name</label>
                      <input {...register("first_name")} className={inputClasses} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">Last Name</label>
                      <input {...register("last_name")} className={inputClasses} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">Email</label>
                      <input {...register("email")} type="email" readOnly className={`${inputClasses} bg-slate-100 text-slate-400 cursor-not-allowed border-transparent focus:border-transparent focus:ring-0`} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">Phone</label>
                      <input {...register("phone")} className={inputClasses} placeholder="+91 98XXX XXXXX" />
                    </div>
                  </div>
                  <button type="submit" disabled={updateMutation.isPending}
                    className="btn-primary shadow-glow px-8 py-3.5 text-[15px]">
                    {updateMutation.isPending ? <Loader2 className="w-[18px] h-[18px] animate-spin mr-2" /> : <Save className="w-[18px] h-[18px] mr-2" />}
                    Save Changes
                  </button>
                </form>
              </div>
            )}

            {tab === "orders" && (
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
                <h2 className="text-[22px] font-black text-slate-900 mb-8 font-outfit tracking-tight">Recent Orders</h2>
                {(orders ?? []).length === 0 ? (
                  <div className="text-center py-16 px-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <Package className="w-[60px] h-[60px] mx-auto mb-4 text-slate-300" />
                    <p className="font-bold text-lg text-slate-800 mb-1 font-outfit">No orders yet</p>
                    <p className="text-slate-500 font-medium mb-6">Start shopping to see your recent transactions.</p>
                    <Link href="/products" className="btn-primary">Start Shopping →</Link>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {(orders ?? []).slice(0, 5).map((o: any) => (
                      <Link key={o.id} href={`/orders/${o.id}`}
                        className="flex items-center justify-between p-5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-brand-300 hover:shadow-md transition-all group">
                        <div>
                        <div className="font-black text-slate-900 font-outfit text-lg mb-1 group-hover:text-brand-600 transition-colors">#{o.order_number || o.id}</div>
                          <div className="text-sm font-medium text-slate-500">{o.item_count || 0} items · <span className="uppercase text-[11px] font-bold tracking-wider">{o.status}</span></div>
                        </div>
                        <div className="font-black text-brand-600 font-outfit text-xl">₹{(o.total / 100).toLocaleString("en-IN")}</div>
                      </Link>
                    ))}
                    <Link href="/orders" className="text-center mt-4 text-brand-600 font-bold text-[15px] hover:underline underline-offset-4 decoration-2">View all orders →</Link>
                  </div>
                )}
              </div>
            )}

            {tab === "addresses" && (
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
                <h2 className="text-[22px] font-black text-slate-900 mb-8 font-outfit tracking-tight">Saved Addresses</h2>
                <div className="bg-slate-50 rounded-2xl p-10 border-2 border-dashed border-slate-200 text-center">
                  <MapPin className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                  <p className="font-bold text-slate-800 text-lg mb-1 font-outfit">No saved addresses</p>
                  <p className="text-slate-500 font-medium text-sm">Addresses will be saved automatically when you place order.</p>
                </div>
              </div>
            )}

            {tab === "security" && (
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
                <h2 className="text-[22px] font-black text-slate-900 mb-8 font-outfit tracking-tight">Security Settings</h2>
                <div className="flex flex-col gap-6 max-w-md">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">Current Password</label>
                    <input type="password" className={inputClasses} placeholder="••••••••" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">New Password</label>
                    <input type="password" className={inputClasses} placeholder="Minimum 8 characters" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">Confirm New Password</label>
                    <input type="password" className={inputClasses} placeholder="Repeat new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                  </div>
                  <button onClick={onChangePassword} disabled={passwordMutation.isPending}
                    className="btn-primary shadow-glow px-8 py-3.5 mt-2 self-start text-[15px]">
                    {passwordMutation.isPending ? <Loader2 className="w-[18px] h-[18px] animate-spin mr-2" /> : <Shield className="w-[18px] h-[18px] mr-2" />} Update Password
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  )
}
