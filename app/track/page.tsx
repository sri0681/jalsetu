import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import StepIndicator from "@/components/step-indicator"

export default function TrackPage() {
  const events = [
    { t: "08:00", label: "Order placed" },
    { t: "09:15", label: "Agent assigned" },
    { t: "10:30", label: "Out for delivery" },
    { t: "11:10", label: "In transit" },
    { t: "11:45", label: "Delivered (expected)" },
  ]
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumb aria-label="breadcrumb">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Track</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <StepIndicator />

      <h1 className="text-3xl font-semibold">Order tracking</h1>
      <p className="mt-2 text-muted-foreground">Order #123 — Status: In transit</p>
      <ol className="mt-8 space-y-4">
        {events.map((e, i) => (
          <li key={i} className="flex items-start gap-3">
            <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
            <div>
              <div className="text-sm text-muted-foreground">{e.t}</div>
              <div className="font-medium">{e.label}</div>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-10 rounded-lg border p-4">
        <div className="text-sm text-muted-foreground">Route map</div>
        <img
          src="/images/route-map.jpg"
          alt="Route from village to water point"
          className="mt-2 h-56 w-full rounded-md object-cover"
        />
      </div>
    </main>
  )
}
