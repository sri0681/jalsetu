"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Droplets } from "lucide-react"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <nav className="mx-auto max-w-7xl px-4 py-3 md:py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Droplets className="h-5 w-5 text-primary" aria-hidden="true" />
          <span className="text-pretty">JalSetu</span>
          <span className="sr-only">JalSetu Home</span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <Link href="/dashboard">
            <Button variant="secondary">Dashboard</Button>
          </Link>
          <NavLink href="/about">About</NavLink>
          <NavLink href="/solutions">Solutions</NavLink>
          <NavLink href="/suppliers">Suppliers</NavLink>
          <NavLink href="/order">Order</NavLink>
          <NavLink href="/track">Track</NavLink>
          <NavLink href="/analytics">Analytics</NavLink>
          <NavLink href="/reminders">Reminders</NavLink>
          <NavLink href="/tips">Tips</NavLink>
          <NavLink href="/contact">Contact</NavLink>
          <Link href="/login">
            <Button variant="outline">Log in</Button>
          </Link>
          <Link href="/signup">
            <Button className="bg-primary text-primary-foreground hover:opacity-90">Get Started</Button>
          </Link>
        </div>
        <button
          aria-label="Toggle menu"
          className="md:hidden inline-flex items-center justify-center rounded-md border px-3 py-2"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Open main menu</span>
          <svg width="20" height="20" viewBox="0 0 24 24" role="img" aria-hidden="true">
            <path fill="currentColor" d="M3 6h18v2H3zM3 11h18v2H3zM3 16h18v2H3z" />
          </svg>
        </button>
      </nav>
      {open && (
        <div className="md:hidden border-t bg-background">
          <div className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-3">
            <NavLink href="/dashboard" onClick={() => setOpen(false)}>
              Dashboard
            </NavLink>
            <NavLink href="/about" onClick={() => setOpen(false)}>
              About
            </NavLink>
            <NavLink href="/solutions" onClick={() => setOpen(false)}>
              Solutions
            </NavLink>
            <NavLink href="/suppliers" onClick={() => setOpen(false)}>
              Suppliers
            </NavLink>
            <NavLink href="/order" onClick={() => setOpen(false)}>
              Order
            </NavLink>
            <NavLink href="/track" onClick={() => setOpen(false)}>
              Track
            </NavLink>
            <NavLink href="/analytics" onClick={() => setOpen(false)}>
              Analytics
            </NavLink>
            <NavLink href="/reminders" onClick={() => setOpen(false)}>
              Reminders
            </NavLink>
            <NavLink href="/tips" onClick={() => setOpen(false)}>
              Tips
            </NavLink>
            <NavLink href="/contact" onClick={() => setOpen(false)}>
              Contact
            </NavLink>
            <div className="flex items-center gap-3 pt-2">
              <Link href="/login" onClick={() => setOpen(false)}>
                <Button variant="outline" className="w-full bg-transparent">
                  Log in
                </Button>
              </Link>
              <Link href="/signup" onClick={() => setOpen(false)}>
                <Button className="w-full bg-primary text-primary-foreground hover:opacity-90">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

function NavLink({
  href,
  children,
  onClick,
}: {
  href: string
  children: React.ReactNode
  onClick?: () => void
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn("text-sm md:text-[15px] text-foreground/80 hover:text-foreground transition-colors")}
    >
      {children}
    </Link>
  )
}
