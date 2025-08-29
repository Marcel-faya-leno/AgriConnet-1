"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"
import Image from "next/image"
import {
  Home,
  Users,
  Settings,
  Shield,
  BarChart3,
  LogOut,
  Menu,
  X,
  CreditCard,
  ShoppingCart,
  Sprout,
  TrendingUp,
  BookOpen,
  MessageSquare,
  Bot,
  Receipt,
  User,
  Bell,
  Wallet,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const menuItems = [
    { icon: Home, label: "Dashboard", href: "/dashboard", roles: ["admin", "moderator", "farmer"] },
    { icon: CreditCard, label: "Microcrédit", href: "/dashboard/microcredit", roles: ["admin", "moderator", "farmer"] },
    {
      icon: ShoppingCart,
      label: "Marketplace",
      href: "/dashboard/marketplace",
      roles: ["admin", "moderator", "farmer"],
    },
    { icon: Sprout, label: "Analyse Sol", href: "/dashboard/soil-analysis", roles: ["admin", "moderator", "farmer"] },
    {
      icon: TrendingUp,
      label: "Données Marché",
      href: "/dashboard/market-data",
      roles: ["admin", "moderator", "farmer"],
    },
    { icon: BookOpen, label: "Guides", href: "/dashboard/guides", roles: ["admin", "moderator", "farmer"] },
    {
      icon: MessageSquare,
      label: "Publications",
      href: "/dashboard/publications",
      roles: ["admin", "moderator", "farmer"],
    },
    { icon: Bot, label: "AgriBot", href: "/dashboard/agribot", roles: ["admin", "moderator", "farmer"] },
    { icon: Receipt, label: "Mes Commandes", href: "/dashboard/orders", roles: ["admin", "moderator", "farmer"] },
    { icon: Wallet, label: "Paiements", href: "/dashboard/payments", roles: ["admin", "moderator", "farmer"] },
    { icon: User, label: "Mon Profil", href: "/dashboard/profile", roles: ["admin", "moderator", "farmer"] },
    { icon: Bell, label: "Notifications", href: "/dashboard/notifications", roles: ["admin", "moderator", "farmer"] },
    { icon: Users, label: "Utilisateurs", href: "/dashboard/users", roles: ["admin"] },
    { icon: Shield, label: "Modération", href: "/dashboard/moderation", roles: ["admin", "moderator"] },
    { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics", roles: ["admin"] },
    { icon: Settings, label: "Paramètres", href: "/dashboard/settings", roles: ["admin", "moderator", "farmer"] },
  ]

  const filteredMenuItems = menuItems.filter((item) => user?.role && item.roles.includes(user.role))

  return (
    <div
      className={cn(
        "flex flex-col h-full bg-sidebar border-r border-sidebar-border transition-all duration-300",
        "fixed lg:relative z-50 lg:z-auto", // Mobile: fixed overlay, Desktop: relative
        collapsed ? "w-16" : "w-64 lg:w-64", // Responsive width
        "lg:translate-x-0", // Always visible on desktop
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <Image src="/logo.png" alt="AgriConnect" width={32} height={32} className="rounded" />
            <h2 className="text-lg font-semibold text-sidebar-foreground">AgriConnect</h2>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="text-sidebar-foreground hover:bg-sidebar-accent"
        >
          {collapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
        </Button>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-sidebar-primary rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-sidebar-primary-foreground">
              {user?.email?.charAt(0).toUpperCase()}
            </span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">{user?.email}</p>
              <p className="text-xs text-sidebar-foreground/60 capitalize">{user?.role}</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {filteredMenuItems.map((item) => (
          <Button
            key={item.href}
            variant="ghost"
            className={cn(
              "w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              "transition-all duration-200 hover:scale-105", // Added hover animation
              collapsed ? "px-2" : "px-3",
            )}
            onClick={() => router.push(item.href)}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            {!collapsed && <span className="ml-3 truncate">{item.label}</span>}
          </Button>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-sidebar-border">
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start text-sidebar-foreground hover:bg-destructive hover:text-destructive-foreground",
            "transition-all duration-200", // Added smooth transition
            collapsed ? "px-2" : "px-3",
          )}
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4 flex-shrink-0" />
          {!collapsed && <span className="ml-3">Déconnexion</span>}
        </Button>
      </div>
    </div>
  )
}
