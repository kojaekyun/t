"use client"

import { motion } from "framer-motion"
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  BarChart3,
  Settings,
  Bell,
  Search,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface NavItem {
  icon: LucideIcon
  label: string
  id: string
  badge?: number
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: "Overview", id: "overview" },
  { icon: BarChart3, label: "Analytics", id: "analytics" },
  { icon: ShoppingBag, label: "Orders", id: "orders", badge: 3 },
  { icon: Users, label: "Customers", id: "customers" },
  { icon: Bell, label: "Notifications", id: "notifications", badge: 5 },
  { icon: Settings, label: "Settings", id: "settings" },
]

interface FloatingSidebarProps {
  activeTab: string
  onTabChange: (id: string) => void
}

export function FloatingSidebar({ activeTab, onTabChange }: FloatingSidebarProps) {
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="hidden lg:flex fixed left-4 top-4 bottom-4 z-40 w-[220px] flex-col glass-lg squircle"
    >
      <div className="relative z-10 flex flex-col h-full">
        {/* Logo area */}
        <div className="flex items-center gap-3 px-5 pt-6 pb-4">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-[hsl(215,80%,52%)] text-[hsl(0,0%,100%)]">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-tight text-foreground">Dashboard</h1>
            <p className="text-[11px] text-muted-foreground">Pro Analytics</p>
          </div>
        </div>

        {/* Search */}
        <div className="px-4 pb-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-foreground/[0.04] border border-foreground/[0.06]">
            <Search className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Search...</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-2 scroll-fade-y overflow-y-auto" role="navigation" aria-label="Main navigation">
          <ul className="flex flex-col gap-0.5">
            {navItems.map((item) => {
              const isActive = activeTab === item.id
              return (
                <li key={item.id}>
                  <motion.button
                    onClick={() => onTabChange(item.id)}
                    className={cn(
                      "relative flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm transition-colors min-h-[44px]",
                      isActive
                        ? "text-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                    whileTap={{ scale: 0.97 }}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-active"
                        className="absolute inset-0 rounded-xl bg-foreground/[0.07]"
                        transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                      />
                    )}
                    <item.icon className="relative z-10 w-[18px] h-[18px]" />
                    <span className="relative z-10">{item.label}</span>
                    {item.badge && (
                      <span className="relative z-10 ml-auto flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[hsl(215,80%,52%)] text-[hsl(0,0%,100%)] text-[11px] font-semibold">
                        {item.badge}
                      </span>
                    )}
                  </motion.button>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* User avatar */}
        <div className="px-4 pb-5 pt-3 border-t border-foreground/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[hsl(215,80%,52%)] to-[hsl(175,60%,45%)] flex items-center justify-center text-[hsl(0,0%,100%)] text-xs font-semibold">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">Jane Doe</p>
              <p className="text-[11px] text-muted-foreground truncate">jane@company.com</p>
            </div>
          </div>
        </div>
      </div>
    </motion.aside>
  )
}
