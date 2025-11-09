export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 md:py-16">
      <h1 className="text-3xl md:text-4xl font-semibold text-balance">Our mission</h1>
      <p className="mt-4 text-muted-foreground text-pretty">
        We exist to make safe water accessible and affordable for rural communities through technology, transparency,
        and partnerships.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border p-5 bg-card">
          <h3 className="font-medium">Purpose</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Empower communities with data and tools to manage water sustainably.
          </p>
        </div>
        <div className="rounded-xl border p-5 bg-card">
          <h3 className="font-medium">Approach</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Human-centered design guided by field research and local stewardship.
          </p>
        </div>
        <div className="rounded-xl border p-5 bg-card">
          <h3 className="font-medium">Impact</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Improved health outcomes, lower costs, and stronger resilience.
          </p>
        </div>
      </div>
    </section>
  )
}
