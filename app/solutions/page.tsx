import { FeatureCard } from "@/components/feature-card"
import { ShieldCheck, Wallet, LineChart, Bell } from "lucide-react"

export default function SolutionsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
      <h1 className="text-3xl md:text-4xl font-semibold text-balance">Solutions for sustainable water</h1>
      <p className="mt-4 text-muted-foreground max-w-2xl">
        Tools that help communities monitor quality, manage costs, and ensure long-term access to safe water.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          title="Quality Monitoring"
          description="Safe water verification with simple reporting tools."
          Icon={ShieldCheck}
        />
        <FeatureCard
          title="Affordable Billing"
          description="Transparent, fair pricing with flexible payment options."
          Icon={Wallet}
        />
        <FeatureCard
          title="Usage Analytics"
          description="Track demand, detect leaks, and plan maintenance."
          Icon={LineChart}
        />
        <FeatureCard
          title="Alerts & Booking"
          description="SMS/IVR for alerts and booking, plus app notifications for outages and updates."
          Icon={Bell}
        />
      </div>
    </section>
  )
}
