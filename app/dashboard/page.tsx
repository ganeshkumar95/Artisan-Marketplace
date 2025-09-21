"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import ArtisanDashboard from "@/components/artisan-dashboard"
import ConsumerDashboard from "@/components/consumer-dashboard"
import AdminDashboard from "@/components/admin-dashboard"

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  // Render role-specific dashboard
  switch (user.role) {
    case "artisan":
      return <ArtisanDashboard />
    case "consumer":
      return <ConsumerDashboard />
    case "admin":
      return <AdminDashboard />
    default:
      return <div>Invalid user role</div>
  }
}
