import { Hero } from "@/components/hero"
import { FeatureCard } from "@/components/feature-card"
import { Droplets, ShieldCheck, Wallet, LineChart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import LastVisited from "@/components/last-visited"

export default function HomePage() {
  return (
    <>
      <LastVisited />
      <Hero />
      <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <header className="mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold text-balance">Smart, transparent water access</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl">
            Our technology helps communities track water availability, affordability, and quality—building trust and
            resilience.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            title="Safe & Reliable"
            description="Quality monitoring and reporting ensure every drop meets safety standards."
            Icon={ShieldCheck}
          />
          <FeatureCard
            title="Affordable Access"
            description="Flexible pricing models and transparent billing for every household."
            Icon={Wallet}
          />
          <FeatureCard
            title="Water Insights"
            description="Real-time usage data, leak alerts, and demand forecasting."
            Icon={LineChart}
          />
          <FeatureCard
            title="Community Impact"
            description="Local dashboards and shared metrics to drive collective action."
            Icon={Droplets}
          />
        </div>
        <Card className="mt-12">
          <CardContent className="p-6 text-sm text-muted-foreground">
            Together with NGOs and civic partners, JalSetu supports inclusive, ethical water access for rural regions.
          </CardContent>
        </Card>
      </section>
    </>
  )
}
