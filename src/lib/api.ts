import axios from "axios"
import { getSession } from "next-auth/react"

let raw_backend_url = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000"

if (!raw_backend_url || raw_backend_url.trim() === "") {
  raw_backend_url = "http://localhost:9000"
} else if (!raw_backend_url.startsWith('http')) {
  raw_backend_url = `https://${raw_backend_url}`
}

const API_URL = `${raw_backend_url.replace(/\/+$/, "")}/api/v1`

export const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 5000, 
})

// Add auth interceptor to Storefront API
api.interceptors.request.use(async (config) => {
  if (typeof window !== "undefined") {
    const session = await getSession()
    const token = (session as any)?.accessToken || (session?.user as any)?.accessToken
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

export async function getServices() {
  const res = await fetch(`${API_URL}/services`, { cache: 'no-store' });
  if (!res.ok) throw new Error("Failed to fetch services");
  return res.json();
}

export async function submitServiceRequest(data: any) {
  const res = await fetch(`${API_URL}/services/request`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to submit service request");
  return res.json();
}

export async function submitBulkInquiry(data: any) {
  const res = await fetch(`${API_URL}/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to submit bulk inquiry");
  return res.json();
}
