"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

export default function RouteTracker() {
  const pathname = usePathname()
  useEffect(() => {
    try {
      localStorage.setItem("jalsetu:last", pathname || "/")
    } catch {}
  }, [pathname])
  return null
}
