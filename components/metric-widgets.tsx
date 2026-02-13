"use client"

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown } from "lucide-react"
import { GlassCard } from "./glass-card"
import type { MetricWidget } from "@/lib/dashboard-data"

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const w = 80
  const h = 32
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w
      const y = h - ((v - min) / range) * h
      return `${x},${y}`
    })
    .join(" ")

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" aria-hidden="true">
      <polyline points={points} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}

interface MetricWidgetsProps {
  data: MetricWidget[]
}

export function MetricWidgets({ data }: MetricWidgetsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
      {data.map((metric, i) => (
        <motion.div
          key={metric.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <GlassCard className="p-4 lg:p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{metric.label}</p>
                <p className="text-xl lg:text-2xl font-semibold tracking-tight text-foreground mt-1">{metric.value}</p>
              </div>
              <MiniSparkline
                data={metric.sparkline}
                color={metric.trend === "up" ? "hsl(175, 60%, 45%)" : "hsl(340, 65%, 55%)"}
              />
            </div>
            <div className="flex items-center gap-1.5">
              {metric.trend === "up" ? (
                <TrendingUp className="w-3.5 h-3.5 text-[hsl(175,60%,45%)]" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5 text-[hsl(340,65%,55%)]" />
              )}
              <span
                className={`text-xs font-medium ${
                  metric.trend === "up" ? "text-[hsl(175,60%,45%)]" : "text-[hsl(340,65%,55%)]"
                }`}
              >
                {metric.trend === "up" ? "+" : ""}
                {metric.change}%
              </span>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  )
}
