"use client"

import { useMemo } from "react"
import { usePathname } from "next/navigation"

const STEPS = ["Order", "Checkout", "Track"] as const

export default function StepIndicator() {
  const pathname = usePathname()
  const currentIndex = useMemo(() => {
    if (!pathname) return 0
    if (pathname.startsWith("/checkout")) return 1
    if (pathname.startsWith("/track")) return 2
    return 0
  }, [pathname])

  return (
    <div className="mb-4 w-full">
      <ol className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4">
        {STEPS.map((step, i) => {
          const active = i === currentIndex
          const done = i < currentIndex
          return (
            <li key={step} className="flex flex-1 items-center gap-2">
              <div
                className={[
                  "flex h-8 w-8 items-center justify-center rounded-full border text-sm font-semibold",
                  active
                    ? "bg-primary text-primary-foreground border-primary"
                    : done
                      ? "bg-muted text-foreground border-muted"
                      : "bg-background text-muted-foreground",
                ].join(" ")}
                aria-current={active ? "step" : undefined}
                aria-label={active ? `Current step: ${step}` : done ? `Completed: ${step}` : `Step: ${step}`}
                title={step}
              >
                {i + 1}
              </div>
              <span className={active ? "font-semibold text-foreground" : "text-muted-foreground"}>{step}</span>
              {i < STEPS.length - 1 && <div className="mx-2 h-px flex-1 bg-border" aria-hidden="true" />}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
