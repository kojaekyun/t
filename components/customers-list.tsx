"use client"

import { motion } from "framer-motion"
import { GlassCard } from "./glass-card"
import { customers } from "@/lib/dashboard-data"

const avatarColors = [
  "from-[hsl(215,80%,52%)] to-[hsl(265,55%,55%)]",
  "from-[hsl(175,60%,45%)] to-[hsl(215,80%,52%)]",
  "from-[hsl(30,85%,60%)] to-[hsl(340,65%,55%)]",
  "from-[hsl(340,65%,55%)] to-[hsl(265,55%,55%)]",
  "from-[hsl(215,80%,52%)] to-[hsl(175,60%,45%)]",
  "from-[hsl(30,85%,60%)] to-[hsl(215,80%,52%)]",
]

export function CustomersList() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <GlassCard className="p-5 lg:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold tracking-tight text-foreground">Top Customers</h3>
            <p className="text-xs text-muted-foreground mt-0.5">By total spending</p>
          </div>
          <motion.button
            className="text-xs font-medium text-[hsl(215,80%,52%)] min-h-[44px] min-w-[44px] flex items-center justify-center"
            whileTap={{ scale: 0.97 }}
          >
            View All
          </motion.button>
        </div>

        <ul className="flex flex-col gap-1">
          {customers.map((customer, i) => (
            <motion.li
              key={customer.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.4 + i * 0.05 }}
            >
              <motion.div
                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-foreground/[0.03] transition-colors cursor-pointer min-h-[52px]"
                whileTap={{ scale: 0.98 }}
              >
                <div
                  className={`w-9 h-9 rounded-full bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-[hsl(0,0%,100%)] text-xs font-semibold shrink-0`}
                >
                  {customer.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{customer.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{customer.orders} orders - Active {customer.lastActive}</p>
                </div>
                <p className="text-sm font-semibold text-foreground shrink-0">
                  ${customer.totalSpent.toLocaleString()}
                </p>
              </motion.div>
            </motion.li>
          ))}
        </ul>
      </GlassCard>
    </motion.div>
  )
}
