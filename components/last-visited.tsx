"use client"

import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"

export default function LastVisited() {
  const pathname = usePathname()
  const router = useRouter()
  const [last, setLast] = useState<string | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem("jalsetu:last")
      setLast(saved)
    } catch {}
  }, [])

  if (pathname !== "/" || !last || last === "/") return null

  const label =
    last
      .split("/")
      .filter(Boolean)
      .pop()
      ?.replace(/[-_]/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase()) || "Dashboard"

  return (
    <div className="mx-auto mt-4 w-full max-w-6xl rounded-md border bg-card px-4 py-4 text-card-foreground">
      <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
        <p className="text-base font-medium">
          {"Continue where you left off: "}
          <span className="font-semibold">{label}</span>
        </p>
        <button
          onClick={() => router.push(last)}
          className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
        >
          Go to {label}
        </button>
      </div>
    </div>
  )
}
