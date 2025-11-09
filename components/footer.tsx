import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t mt-16">
      <div className="mx-auto max-w-7xl px-4 py-10 grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <h3 className="font-semibold text-lg">JalSetu</h3>
          <p className="mt-3 text-sm text-muted-foreground text-pretty">
            Safe, affordable water solutions for rural communities. Technology, transparency, and community
            impact—together.
          </p>
        </div>
        <div>
          <h4 className="font-medium">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li className="flex items-center gap-2 text-muted-foreground">
              <Mail className="h-4 w-4" /> hello@jalsetu.org
            </li>
            <li className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4" /> +1 (555) 123-4567
            </li>
            <li className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" /> Global • Remote
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium">Explore</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link className="hover:underline" href="/about">
                About
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/solutions">
                Solutions
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/suppliers">
                Suppliers
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/order">
                Order
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/analytics">
                Analytics
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/track">
                Track
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/reminders">
                Reminders
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/tips">
                Tips
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-4 text-xs text-muted-foreground flex items-center justify-between">
          <p>© {new Date().getFullYear()} JalSetu. All rights reserved.</p>
          <p className="text-muted-foreground">Built with care for communities.</p>
        </div>
      </div>
    </footer>
  )
}
