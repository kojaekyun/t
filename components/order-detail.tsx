"use client"

import { motion, AnimatePresence } from "framer-motion"
import { GlassCard } from "./glass-card"
import type { Order } from "@/lib/dashboard-data"
import { X, Package, Calendar, Hash, Mail, CreditCard } from "lucide-react"

const statusConfig: Record<Order["status"], { label: string; color: string; bg: string }> = {
  completed: { label: "Completed", color: "text-[hsl(175,60%,95%)]", bg: "bg-[hsl(175,60%,45%)]" },
  processing: { label: "Processing", color: "text-[hsl(215,80%,95%)]", bg: "bg-[hsl(215,80%,52%)]" },
  pending: { label: "Pending", color: "text-[hsl(30,85%,95%)]", bg: "bg-[hsl(30,85%,45%)]" },
  cancelled: { label: "Cancelled", color: "text-[hsl(340,65%,95%)]", bg: "bg-[hsl(340,65%,50%)]" },
}

interface OrderDetailProps {
  order: Order | null
  onClose: () => void
}

export function OrderDetail({ order, onClose }: OrderDetailProps) {
  return (
    <AnimatePresence mode="wait">
      {order && (
        <motion.div
          key={order.id}
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <GlassCard variant="lg" className="p-5 lg:p-6">
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-[hsl(215,80%,52%)]/10">
                  <Package className="w-5 h-5 text-[hsl(215,80%,52%)]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-tight text-foreground">{order.id}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{order.customer}</p>
                </div>
              </div>
              <motion.button
                onClick={onClose}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-foreground/[0.05] hover:bg-foreground/[0.1] transition-colors min-h-[44px] min-w-[44px] -mt-1 -mr-1"
                whileTap={{ scale: 0.9 }}
                aria-label="Close detail"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </motion.button>
            </div>

            {/* Status badge */}
            <div className="mb-5">
              <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${statusConfig[order.status].bg} ${statusConfig[order.status].color}`}>
                {statusConfig[order.status].label}
              </span>
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-4">
              <DetailRow icon={Mail} label="Email" value={order.email} />
              <DetailRow icon={CreditCard} label="Amount" value={`$${order.amount.toLocaleString()}`} />
              <DetailRow icon={Calendar} label="Date" value={order.date} />
              <DetailRow icon={Hash} label="Items" value={`${order.items} items`} />
            </div>

            {/* Action buttons */}
            <div className="flex gap-2 mt-6">
              <motion.button
                className="flex-1 py-2.5 rounded-xl bg-[hsl(215,80%,52%)] text-[hsl(0,0%,100%)] text-sm font-medium min-h-[44px]"
                whileTap={{ scale: 0.97 }}
              >
                Process Order
              </motion.button>
              <motion.button
                className="flex-1 py-2.5 rounded-xl bg-foreground/[0.06] text-foreground text-sm font-medium min-h-[44px]"
                whileTap={{ scale: 0.97 }}
              >
                Contact
              </motion.button>
            </div>
          </GlassCard>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function DetailRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-foreground/[0.04] shrink-0 mt-0.5">
        <Icon className="w-3.5 h-3.5 text-muted-foreground" />
      </div>
      <div>
        <p className="text-[11px] text-muted-foreground">{label}</p>
        <p className="text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  )
}
