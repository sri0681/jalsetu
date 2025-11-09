import Link from "next/link"
import { SignupForm } from "@/components/forms/signup-form"

export default function SignupPage() {
  return (
    <section className="mx-auto max-w-md px-4 py-12 md:py-16">
      <h1 className="text-2xl font-semibold">Create your account</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link className="underline" href="/login">
          Sign in
        </Link>
        .
      </p>
      <div className="mt-6 rounded-xl border bg-card p-6">
        <SignupForm />
      </div>
    </section>
  )
}
