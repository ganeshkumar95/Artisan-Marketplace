"use client"

import { Button } from "@/components/ui/button"
import { Menu, X, LogOut, Settings, Users, BarChart3 } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    setIsMenuOpen(false)
  }

  const getNavigationItems = () => {
    if (!user) return []

    const baseItems = [{ href: "/dashboard", label: "Dashboard", icon: null }]

    switch (user.role) {
      case "artisan":
        return [...baseItems, { href: "/marketplace", label: "Marketplace", icon: null }]
      case "consumer":
        return [
          { href: "/marketplace", label: "Marketplace", icon: null },
          { href: "/dashboard", label: "My Account", icon: null },
        ]
      case "admin":
        return [
          ...baseItems,
          { href: "/marketplace", label: "Marketplace", icon: null },
          { href: "/admin/users", label: "Users", icon: Users },
          { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
          { href: "/admin/settings", label: "Settings", icon: Settings },
        ]
      default:
        return baseItems
    }
  }

  const navigationItems = getNavigationItems()

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/">
                <h1 className="text-xl font-bold text-[#1C2A39] cursor-pointer">
                  Artisan<span className="text-[#4A90E2]">AI</span>
                </h1>
              </Link>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {!user ? (
                <>
                  <a
                    href="#features"
                    className="text-gray-700 hover:text-[#4A90E2] px-3 py-2 text-sm font-medium transition-colors"
                  >
                    Features
                  </a>
                  <a
                    href="#how-it-works"
                    className="text-gray-700 hover:text-[#4A90E2] px-3 py-2 text-sm font-medium transition-colors"
                  >
                    How It Works
                  </a>
                  <a
                    href="#for-artisans"
                    className="text-gray-700 hover:text-[#4A90E2] px-3 py-2 text-sm font-medium transition-colors"
                  >
                    For Artisans
                  </a>
                  <a
                    href="#about"
                    className="text-gray-700 hover:text-[#4A90E2] px-3 py-2 text-sm font-medium transition-colors"
                  >
                    About
                  </a>
                  <Button
                    className="bg-[#4A90E2] hover:bg-[#357ABD] text-white px-4 py-2 rounded-lg font-medium mr-2"
                    asChild
                  >
                    <Link href="/login">Sign In</Link>
                  </Button>
                  <Button
                    className="bg-[#F59E0B] hover:bg-[#D97706] text-white px-4 py-2 rounded-lg font-medium"
                    asChild
                  >
                    <Link href="/signup">Get Started</Link>
                  </Button>
                </>
              ) : (
                <>
                  {navigationItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-gray-700 hover:text-[#4A90E2] px-3 py-2 text-sm font-medium transition-colors flex items-center"
                    >
                      {item.icon && <item.icon className="mr-2 h-4 w-4" />}
                      {item.label}
                    </Link>
                  ))}

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                          <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                        </Avatar>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end" forceMount>
                      <div className="flex items-center justify-start gap-2 p-2">
                        <div className="flex flex-col space-y-1 leading-none">
                          <p className="font-medium">{user.name}</p>
                          <p className="w-[200px] truncate text-sm text-muted-foreground">{user.email}</p>
                          <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
                        </div>
                      </div>
                      <DropdownMenuItem onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Log out</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700 hover:text-[#4A90E2] p-2">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200">
              {!user ? (
                <>
                  <a
                    href="#features"
                    className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-[#4A90E2]"
                  >
                    Features
                  </a>
                  <a
                    href="#how-it-works"
                    className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-[#4A90E2]"
                  >
                    How It Works
                  </a>
                  <a
                    href="#for-artisans"
                    className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-[#4A90E2]"
                  >
                    For Artisans
                  </a>
                  <a href="#about" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-[#4A90E2]">
                    About
                  </a>
                  <div className="px-3 py-2 space-y-2">
                    <Button
                      className="w-full bg-[#4A90E2] hover:bg-[#357ABD] text-white py-2 rounded-lg font-medium"
                      asChild
                    >
                      <Link href="/login">Sign In</Link>
                    </Button>
                    <Button
                      className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-white py-2 rounded-lg font-medium"
                      asChild
                    >
                      <Link href="/signup">Get Started</Link>
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="px-3 py-2 border-b border-gray-200">
                    <p className="font-medium text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                    <p className="text-xs text-gray-400 capitalize">{user.role}</p>
                  </div>
                  {navigationItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-[#4A90E2] flex items-center"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.icon && <item.icon className="mr-2 h-4 w-4" />}
                      {item.label}
                    </Link>
                  ))}
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-[#4A90E2]"
                  >
                    <LogOut className="inline mr-2 h-4 w-4" />
                    Log out
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
