"use client"

import { useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"

export default function GoogleCallbackPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { setUser } = useAuth()

  useEffect(() => {
    const token = searchParams.get("token")
    const user = searchParams.get("user")

    if (token && user) {
      localStorage.setItem("token", token)
      setUser(JSON.parse(decodeURIComponent(user)))
      router.push("/dashboard")
    } else {
      router.push("/login?error=auth_failed")
    }
  }, [searchParams, router, setUser])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-orange-50">
      <div className="text-center space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent shadow-lg mx-auto"></div>
        <p className="text-muted-foreground">Finalisation de la connexion...</p>
      </div>
    </div>
  )
}
