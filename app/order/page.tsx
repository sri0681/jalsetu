"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import StepIndicator from "@/components/step-indicator";

const suppliers = [
  { name: "CleanSpring Co-op", options: ["20L cans", "200L drum"] },
  { name: "VillageWell Trust", options: ["Community tank", "20L cans"] },
];

export default function OrderPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Breadcrumb aria-label="breadcrumb">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Order</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <StepIndicator />
      <h1 className="text-3xl font-semibold">Order water</h1>
      <p className="mt-2 text-muted-foreground">
        Choose a supplier and quantity to continue to payment.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {suppliers.map((s) => (
          <div key={s.name} className="rounded-lg border p-4">
            <h3 className="font-medium">{s.name}</h3>
            <ul className="mt-2 text-sm text-muted-foreground">
              {s.options.map((o) => (
                <li key={o}>• {o}</li>
              ))}
            </ul>
            <div className="mt-4">
              <Button asChild>
                <Link
                  href={`/checkout?supplier=${encodeURIComponent(
                    s.name
                  )}&qty=20`}
                >
                  Select supplier
                </Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
