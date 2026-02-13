"use client"

import { motion, AnimatePresence } from "framer-motion"
import { GlassCard } from "./glass-card"
import { orders, type Order } from "@/lib/dashboard-data"
import { cn } from "@/lib/utils"
import { ChevronRight, Package } from "lucide-react"

const statusConfig: Record<Order["status"], { label: string; color: string; bg: string }> = {
  completed: { label: "Completed", color: "text-[hsl(175,60%,38%)]", bg: "bg-[hsl(175,60%,45%)]/15" },
  processing: { label: "Processing", color: "text-[hsl(215,80%,45%)]", bg: "bg-[hsl(215,80%,52%)]/15" },
  pending: { label: "Pending", color: "text-[hsl(30,85%,45%)]", bg: "bg-[hsl(30,85%,60%)]/15" },
  cancelled: { label: "Cancelled", color: "text-[hsl(340,65%,45%)]", bg: "bg-[hsl(340,65%,55%)]/15" },
}

interface OrdersListProps {
  selectedOrder: Order | null
  onSelectOrder: (order: Order) => void
}

export function OrdersList({ selectedOrder, onSelectOrder }: OrdersListProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <GlassCard className="p-5 lg:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold tracking-tight text-foreground">Recent Orders</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{orders.length} orders this week</p>
          </div>
          <motion.button
            className="text-xs font-medium text-[hsl(215,80%,52%)] min-h-[44px] min-w-[44px] flex items-center justify-center"
            whileTap={{ scale: 0.97 }}
          >
            View All
          </motion.button>
        </div>

        <div className="scroll-fade-y overflow-y-auto max-h-[400px] -mx-1 px-1">
          <ul className="flex flex-col gap-1.5">
            <AnimatePresence>
              {orders.map((order, i) => {
                const status = statusConfig[order.status]
                const isSelected = selectedOrder?.id === order.id
                return (
                  <motion.li
                    key={order.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.35 + i * 0.05 }}
                  >
                    <motion.button
                      onClick={() => onSelectOrder(order)}
                      className={cn(
                        "relative flex items-center gap-3 w-full p-3 rounded-xl text-left transition-all min-h-[56px]",
                        isSelected ? "bg-foreground/[0.06]" : "hover:bg-foreground/[0.03]"
                      )}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-foreground/[0.04] shrink-0">
                        <Package className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-foreground">{order.customer}</span>
                          <span className={cn("text-[10px] font-medium px-2 py-0.5 rounded-full", status.bg, status.color)}>
                            {status.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs text-muted-foreground">{order.id}</span>
                          <span className="text-xs text-muted-foreground/50">{"/"}</span>
                          <span className="text-xs text-muted-foreground">{order.items} items</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-sm font-semibold text-foreground">${order.amount.toLocaleString()}</span>
                        <ChevronRight className="w-4 h-4 text-muted-foreground/50" />
                      </div>
                    </motion.button>
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </ul>
        </div>
      </GlassCard>
    </motion.div>
  )
}
