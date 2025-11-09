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
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export default function AnalyticsPage() {
  const [weeklyData, setWeeklyData] = useState<any[]>([])
  const [monthlyData, setMonthlyData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate data fetch - in real app, fetch from /api/usage/analytics
    setWeeklyData([
      { day: "Mon", liters: 45, cost: 5 },
      { day: "Tue", liters: 52, cost: 6 },
      { day: "Wed", liters: 38, cost: 4 },
      { day: "Thu", liters: 61, cost: 7 },
      { day: "Fri", liters: 48, cost: 5 },
      { day: "Sat", liters: 35, cost: 4 },
      { day: "Sun", liters: 42, cost: 5 },
    ])
    setMonthlyData([
      { month: "Jan", liters: 1200, cost: 120 },
      { month: "Feb", liters: 1350, cost: 135 },
      { month: "Mar", liters: 1100, cost: 110 },
    ])
    setLoading(false)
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
            <BreadcrumbPage>Water Analytics</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <header className="mb-8 mt-6">
        <h1 className="text-3xl font-semibold">Water Usage Analytics</h1>
        <p className="mt-2 text-muted-foreground">Track your consumption and savings over time.</p>
      </header>

      {loading ? (
        <p>Loading analytics...</p>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>This Week</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-2xl font-bold">{weeklyData.reduce((sum, d) => sum + d.liters, 0)} L</p>
                <p className="text-muted-foreground">Total usage</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Weekly Cost</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-2xl font-bold">₹ {weeklyData.reduce((sum, d) => sum + d.cost, 0) * 83}</p>
                <p className="text-muted-foreground">7-day expense</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Peak Day</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-2xl font-bold">{Math.max(...weeklyData.map((d) => d.liters))} L</p>
                <p className="text-muted-foreground">Highest usage</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Weekly Usage Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="liters" stroke="#0066cc" name="Liters Used" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Monthly Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="liters" stroke="#0066cc" name="Liters" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}
    </main>
  )
}
