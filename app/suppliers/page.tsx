"use client"

import { useEffect, useState } from "react"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Star, Phone, MapPin } from "lucide-react"

interface Supplier {
  id: number
  name: string
  location: string
  rating: number
  verified: boolean
  phone: string
}

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([])

  useEffect(() => {
    // Mock suppliers data
    setSuppliers([
      {
        id: 1,
        name: "CleanSpring Co-op",
        location: "Village Central",
        rating: 4.8,
        verified: true,
        phone: "+91-9876543210",
      },
      {
        id: 2,
        name: "VillageWell Trust",
        location: "North Ward",
        rating: 4.6,
        verified: true,
        phone: "+91-9876543211",
      },
      {
        id: 3,
        name: "Rural Water Collective",
        location: "South Market",
        rating: 4.7,
        verified: true,
        phone: "+91-9876543212",
      },
    ])
  }, [])

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Breadcrumb aria-label="breadcrumb">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Suppliers</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <header className="mb-8 mt-6">
        <h1 className="text-3xl font-semibold">Certified Water Suppliers</h1>
        <p className="mt-2 text-muted-foreground">
          Find trusted suppliers near you with verified ratings and transparent pricing.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {suppliers.map((supplier) => (
          <Card key={supplier.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{supplier.name}</CardTitle>
                  {supplier.verified && <Badge className="mt-2 bg-accent text-accent-foreground">Verified</Badge>}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{supplier.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span className="font-medium">{supplier.rating}/5.0</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>{supplier.phone}</span>
              </div>
              <Button asChild className="mt-4 w-full">
                <Link href={`/order?supplier=${supplier.id}`}>Order Now</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  )
}
