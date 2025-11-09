import { ContactForm } from "@/components/forms/contact-form"
import { Wave } from "@/components/ui/wave"

export default function ContactPage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 py-12 md:py-16">
        <h1 className="text-3xl md:text-4xl font-semibold">Get in touch</h1>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          Whether you’re an NGO, civic organization, or community leader—we’d love to hear from you.
        </p>
        <div className="mt-8 rounded-xl border bg-card p-6">
          <ContactForm />
        </div>
      </section>
      <Wave />
    </>
  )
}
