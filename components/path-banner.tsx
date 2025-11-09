"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useMemo } from "react"

function toTitle(segment: string) {
  if (!segment) return "Home"
  return segment.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
}

export default function PathBanner() {
  const pathname = usePathname()
  const router = useRouter()

  const segments = useMemo(() => pathname.split("/").filter(Boolean), [pathname])
  const crumbs = useMemo(() => {
    const list: { href: string; label: string }[] = [{ href: "/", label: "Home" }]
    let acc = ""
    segments.forEach((seg) => {
      acc += `/${seg}`
      list.push({ href: acc, label: toTitle(seg) })
    })
    return list
  }, [segments])

  if (pathname === "/") return null

  const current = crumbs[crumbs.length - 1]?.label || "Home"

  return (
    <div className="w-full border-b bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          {crumbs.map((c, i) => {
            const isLast = i === crumbs.length - 1
            return (
              <span key={c.href} className="inline-flex items-center">
                {i > 0 && <span className="mx-2 text-muted-foreground">/</span>}
                {isLast ? (
                  <span aria-current="page" className="font-medium text-foreground">
                    {c.label}
                  </span>
                ) : (
                  <Link href={c.href} className="underline-offset-2 hover:underline">
                    {c.label}
                  </Link>
                )}
              </span>
            )
          })}
        </nav>

        <div className="mt-2 flex items-center justify-between">
          <p className="text-lg font-semibold text-foreground">
            {"You are on: "}
            <span className="font-bold">{current}</span>
          </p>
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Go back
          </button>
        </div>
      </div>
    </div>
  )
}
