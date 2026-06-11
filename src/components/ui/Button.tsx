"use client"

import * as React from "react"
import { motion, HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

export interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "shimmer" | "ghost"
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.02 }}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg font-bold transition-colors disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-primary text-on-primary px-6 py-3 uppercase text-label-md hover:bg-primary/90 shadow-sm": variant === "primary",
            "bg-navy-deep text-white px-10 py-4 text-lg hover:bg-navy-deep/90 shadow-lg": variant === "secondary",
            "border-2 border-white text-white px-8 py-4 text-lg hover:bg-white/10": variant === "outline",
            "btn-shimmer text-navy-deep px-8 py-4 text-lg shadow-xl": variant === "shimmer",
            "bg-white text-primary border-2 border-primary px-6 py-3 hover:bg-primary hover:text-white shadow-sm": variant === "ghost"
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"
