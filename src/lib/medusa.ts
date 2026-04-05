import Medusa from "@medusajs/medusa-js"

let rawBackendUrl = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000"

if (!rawBackendUrl || rawBackendUrl.trim() === "") {
  rawBackendUrl = "http://localhost:9000"
} else if (!rawBackendUrl.startsWith("http")) {
  rawBackendUrl = `https://${rawBackendUrl}`
}

const NEXT_PUBLIC_MEDUSA_BACKEND_URL = rawBackendUrl

const medusa = new Medusa({ 
  baseUrl: NEXT_PUBLIC_MEDUSA_BACKEND_URL, 
  maxRetries: process.env.NODE_ENV === 'production' && !process.env.NETLIFY ? 1 : 3 
})

// Set timeout directly on axios instance inside the medusa client
;(medusa as any).client.axiosClient.defaults.timeout = 5000;

// The @medusajs/medusa-js client doesn't have a built-in setToken method.
// We extend the instance to support setting a global Authorization header.
export const medusaClient = Object.assign(medusa, {
  setToken: (token: string | null | undefined) => {
    const client = (medusa as any).client.axiosClient
    if (token) {
      client.defaults.headers.common["Authorization"] = `Bearer ${token}`
    } else {
      delete client.defaults.headers.common["Authorization"]
    }
  }
})
