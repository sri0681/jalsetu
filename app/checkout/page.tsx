"use client"
import { useSearchParams } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import StepIndicator from "@/components/step-indicator"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function CheckoutPage() {
  const sp = useSearchParams()
  const supplier = sp.get("supplier") || "Selected supplier"
  const qty = Number(sp.get("qty") || 20)
  const [confirm, setConfirm] = useState<string | null>(null)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [address, setAddress] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleConfirmPayment = async () => {
    if (!name || !email || !address) {
      setError("Please fill in all fields")
      return
    }

    const token = localStorage.getItem("token")

    if (!token) {
      setError("You are not logged in. Please login again.")
      return
    }

    setError("")
    setLoading(true)

    try {
      const response = await fetch("/api/orders/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`       // ✅ FIXED
        },
        body: JSON.stringify({
          amount: qty * 2                         // ✅ FIXED (backend expects amount)
        }),
      })

      const data = await response.json()

      if (data.success) {
        setTimeout(() => {
          window.open("https://www.phonepe.com", "_blank")
        }, 500)

        setConfirm(
          `Order #${data.orderId} confirmed via PhonePe. Check Track page for updates.`
        )
      } else {
        setError("Error creating order: " + data.message)
      }
    } catch (e) {
      setError("Error: " + (e as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <Breadcrumb aria-label="breadcrumb">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/order">Order</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Checkout</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <StepIndicator />
      <h1 className="text-3xl font-semibold mt-6">Checkout</h1>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Delivery Details</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div>
            <label htmlFor="name" className="text-sm font-medium">Full Name</label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1" />
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1" />
          </div>

          <div>
            <label htmlFor="address" className="text-sm font-medium">Delivery Address</label>
            <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} className="mt-1" />
          </div>
        </CardContent>
      </Card>

      <div className="mt-6 rounded-lg border p-4">
        <div className="text-sm text-muted-foreground">Supplier</div>
        <div className="font-medium">{supplier}</div>

        <div className="mt-3 text-sm text-muted-foreground">Quantity</div>
        <div className="font-medium">{qty} L</div>

        <div className="mt-3 text-sm text-muted-foreground">Amount</div>
        <div className="font-medium">₹ {qty * 2}</div>
      </div>

      <div className="mt-6 rounded-lg border bg-blue-50 p-4">
        <div className="text-sm font-medium text-blue-900">Payment Method</div>
        <div className="mt-2 text-lg font-semibold text-blue-700">PhonePe</div>
        <p className="mt-2 text-sm text-blue-600">
          Click Confirm to proceed with PhonePe payment
        </p>
      </div>

      {error && (
        <div className="mt-4 rounded bg-red-50 p-3 text-sm text-red-600">{error}</div>
      )}

      <div className="mt-6">
        <Button className="w-full" onClick={handleConfirmPayment} disabled={loading}>
          {loading ? "Processing..." : "Confirm and pay with PhonePe"}
        </Button>

        {confirm && (
          <p className="mt-3 text-sm text-green-600">{confirm}</p>
        )}
      </div>
    </main>
  )
}
