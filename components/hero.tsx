import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Wave } from "@/components/ui/wave"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
        <div className="grid gap-8">
          <div>
            <h1 className="text-3xl md:text-5xl font-semibold text-balance">
              Safe, affordable water for every rural community
            </h1>
            <p className="mt-4 text-muted-foreground text-pretty">
              We use technology and community partnerships to bring clean water access that’s transparent, affordable,
              and sustainable.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Link href="/signup">
                <Button className="bg-primary text-primary-foreground hover:opacity-90">Get Started</Button>
              </Link>
              <Link href="/order">
                <Button variant="outline">Order water</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Wave />
    </section>
  )
}
