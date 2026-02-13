"use client"

import { useState } from "react"
import { FloatingSidebar } from "@/components/floating-sidebar"
import { BottomTabBar } from "@/components/bottom-tab-bar"
import { MetricWidgets } from "@/components/metric-widgets"
import { RevenueChart } from "@/components/revenue-chart"
import { StatusDonut } from "@/components/status-donut"
import { OrdersList } from "@/components/orders-list"
import { OrderDetail } from "@/components/order-detail"
import { CustomersList } from "@/components/customers-list"
import { metrics, type Order } from "@/lib/dashboard-data"
import { motion } from "framer-motion"
import { Calendar } from "lucide-react"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  return (
    <div className="immersive-bg">
      {/* Floating Sidebar - iPad / Desktop */}
      <FloatingSidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Mobile Bottom Tab Bar */}
      <BottomTabBar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main content area - offset for sidebar on large screens */}
      <main
        className="lg:ml-[244px] h-screen overflow-y-auto pb-24 lg:pb-8"
        role="main"
      >
        <div className="px-4 lg:px-6 pt-5 lg:pt-6 max-w-[1200px]">
          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex items-center justify-between mb-6"
          >
            <div>
              <h1 className="text-2xl lg:text-3xl font-semibold tracking-tight text-foreground text-balance">
                Good morning, Jane
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                {"Here's what's happening with your business today."}
              </p>
            </div>
            <motion.div
              className="hidden md:flex items-center gap-2 px-4 py-2 glass squircle cursor-pointer min-h-[44px]"
              whileTap={{ scale: 0.97 }}
            >
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-foreground font-medium">Feb 13, 2026</span>
            </motion.div>
          </motion.header>

          {/* Metric Widgets */}
          <MetricWidgets data={metrics} />

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 lg:gap-4 mt-4">
            <div className="lg:col-span-3">
              <RevenueChart />
            </div>
            <div className="lg:col-span-2">
              <StatusDonut />
            </div>
          </div>

          {/* Master-Detail: Orders + Detail / Customers */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 lg:gap-4 mt-4">
            <div className="lg:col-span-3">
              <OrdersList
                selectedOrder={selectedOrder}
                onSelectOrder={setSelectedOrder}
              />
            </div>
            <div className="lg:col-span-2">
              {selectedOrder ? (
                <OrderDetail
                  order={selectedOrder}
                  onClose={() => setSelectedOrder(null)}
                />
              ) : (
                <CustomersList />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
