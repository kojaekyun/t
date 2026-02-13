"use client"

import { motion, type HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"
import { forwardRef } from "react"

interface GlassCardProps extends HTMLMotionProps<"div"> {
  variant?: "default" | "lg" | "interactive"
  children: React.ReactNode
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ variant = "default", className, children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          "relative overflow-hidden squircle",
          variant === "lg" ? "glass-lg" : "glass",
          variant === "interactive" && "glass glass-hover cursor-pointer",
          className
        )}
        whileTap={variant === "interactive" ? { scale: 0.97 } : undefined}
        {...props}
      >
        <div className="glass-specular absolute inset-0 pointer-events-none rounded-[inherit]" />
        <div className="relative z-10">{children}</div>
      </motion.div>
    )
  }
)

GlassCard.displayName = "GlassCard"
