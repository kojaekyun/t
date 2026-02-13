"use client"

import { motion } from "framer-motion"
import {
  LayoutDashboard,
  BarChart3,
  ShoppingBag,
  Users,
  Settings,
} from "lucide-react"
import { cn } from "@/lib/utils"

const tabs = [
  { icon: LayoutDashboard, label: "Overview", id: "overview" },
  { icon: BarChart3, label: "Analytics", id: "analytics" },
  { icon: ShoppingBag, label: "Orders", id: "orders" },
  { icon: Users, label: "Customers", id: "customers" },
  { icon: Settings, label: "Settings", id: "settings" },
]

interface BottomTabBarProps {
  activeTab: string
  onTabChange: (id: string) => void
}

export function BottomTabBar({ activeTab, onTabChange }: BottomTabBarProps) {
  return (
    <motion.nav
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="lg:hidden fixed bottom-4 left-4 right-4 z-50 glass-lg squircle"
      role="navigation"
      aria-label="Mobile navigation"
    >
      <div className="relative z-10 flex items-center justify-around px-2 py-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <motion.button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "relative flex flex-col items-center justify-center gap-0.5 py-2 px-3 min-w-[56px] min-h-[48px] rounded-2xl transition-colors",
                isActive
                  ? "text-[hsl(215,80%,52%)]"
                  : "text-muted-foreground"
              )}
              whileTap={{ scale: 0.9 }}
              aria-current={isActive ? "page" : undefined}
              aria-label={tab.label}
            >
              {isActive && (
                <motion.div
                  layoutId="tab-active"
                  className="absolute inset-0 rounded-2xl bg-[hsl(215,80%,52%)]/10"
                  transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                />
              )}
              <tab.icon className="relative z-10 w-5 h-5" />
              <span className="relative z-10 text-[10px] font-medium">{tab.label}</span>
            </motion.button>
          )
        })}
      </div>
    </motion.nav>
  )
}
