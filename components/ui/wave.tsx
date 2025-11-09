"use client"
import { cn } from "@/lib/utils"

export function Wave({
  className,
  color = "var(--color-accent)",
}: {
  className?: string
  color?: string
}) {
  return (
    <svg
      className={cn("w-full h-12 md:h-16 lg:h-24", className)}
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0,64 C240,128 480,0 720,32 C960,64 1200,144 1440,96 L1440,120 L0,120 Z" fill={color} />
    </svg>
  )
}
