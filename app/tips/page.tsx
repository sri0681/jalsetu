import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

const tips = [
  {
    title: "Irrigate at dawn or dusk",
    body: "Reduce evaporation by watering during cooler hours. This saves 10–20% water on average.",
  },
  {
    title: "Check for leaks weekly",
    body: "Inspect pipes and joints. Early fixes prevent major losses and lower costs.",
  },
  {
    title: "Use mulching",
    body: "Mulch helps soil retain moisture, reducing watering frequency for many crops.",
  },
  {
    title: "Match crop needs",
    body: "Group crops by water needs and adjust schedules to avoid over-watering.",
  },
  {
    title: "Measure soil moisture",
    body: "Simple probes or hand tests help irrigate only when needed.",
  },
  {
    title: "Capture rainwater",
    body: "Rain barrels and trenches can supplement irrigation sustainably.",
  },
]

export default function TipsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
      {/* Breadcrumb added */}
      <Breadcrumb aria-label="breadcrumb">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Tips</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <h1 className="text-3xl md:text-4xl font-semibold text-balance">Irrigation Tips</h1>
      <p className="mt-2 text-muted-foreground max-w-2xl">
        Practical guidance for farmers to save water and improve yields.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tips.map((t) => (
          <Card key={t.title} className="h-full">
            <CardHeader>
              <CardTitle>{t.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{t.body}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
