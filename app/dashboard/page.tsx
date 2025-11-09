"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const data = [
  { name: "Mon", usage: 18, cost: 12 },
  { name: "Tue", usage: 20, cost: 11 },
  { name: "Wed", usage: 16, cost: 9 },
  { name: "Thu", usage: 22, cost: 12 },
  { name: "Fri", usage: 19, cost: 10 },
  { name: "Sat", usage: 14, cost: 8 },
  { name: "Sun", usage: 17, cost: 9 },
];

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      const token = localStorage.getItem("token");

      if (!storedUser || !token) {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        window.location.href = "/login";
        return;
      }

      const payload = JSON.parse(atob(token.split(".")[1] || ""));

      if (!payload?.id || !payload?.v || !payload?.email) {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        window.location.href = "/login";
        return;
      }

      const parsed = JSON.parse(storedUser);
      if (!parsed || !parsed.email) {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        window.location.href = "/login";
        return;
      }

      setUser(parsed);
    } catch (err) {
      console.error("Dashboard auth error:", err);
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      window.location.href = "/login";
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <section className="p-6">
        <p>Loading your dashboard...</p>
      </section>
    );
  }

  if (!user) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
      <header className="mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold">
          Welcome, {user.name || "User"} 👋
        </h1>
        <p className="mt-2 text-muted-foreground">
          Logged in as <strong>{user.email}</strong>
        </p>

        <Button
          className="mt-4 bg-red-500 text-white hover:bg-red-600"
          onClick={() => {
            localStorage.removeItem("user");
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
        >
          Logout
        </Button>
      </header>

      <Tabs defaultValue="villager" className="w-full">
        <TabsList>
          <TabsTrigger value="villager">Villager</TabsTrigger>
          <TabsTrigger value="agent">Agent</TabsTrigger>
          <TabsTrigger value="government">Government</TabsTrigger>
          <TabsTrigger value="farmer">Farmer</TabsTrigger>
        </TabsList>

        <TabsContent value="villager" className="mt-6">
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Current Status</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <div className="flex items-center justify-between">
                  <span>Water availability</span>
                  <Badge className="bg-accent text-accent-foreground">Stable</Badge>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span>Quality</span>
                  <Badge className="bg-primary text-primary-foreground">Safe</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Weekly summary</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <ul className="space-y-2">
                  <li className="flex items-center justify-between">
                    <span>Total usage (week)</span>
                    <span className="font-medium">
                      {data.reduce((sum, d) => sum + d.usage, 0)} L
                    </span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Average cost per day</span>
                    <span className="font-medium">
                      ₹{(data.reduce((sum, d) => sum + d.cost, 0) / data.length).toFixed(2)}
                    </span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Peak usage day</span>
                    <span className="font-medium">
                      {data.reduce((p, c) => (c.usage > p.usage ? c : p), data[0]).name}
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>• Scheduled maintenance on Thursday 2 PM.</p>
                <p>• Leak alert resolved near Well #3.</p>
                <p>• New community member added.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payments</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <div className="flex items-center justify-between">
                  <span>Current balance</span>
                  <span className="font-medium">₹ 625</span>
                </div>

                {/* --------- PhonePe button (only addition) --------- */}
                <Button
                  className="mt-4 w-full bg-green-600 text-white hover:bg-green-700"
                  onClick={() => {
                    const phonePeLink =
                      "https://merchant.phonepe.com/checkout?orderId=12345&amount=100";
                    window.open(phonePeLink, "_blank");
                  }}
                >
                  Pay with PhonePe
                </Button>
                {/* -------------------------------------------------- */}

                <Button asChild className="mt-4 w-full bg-primary text-primary-foreground">
                  <Link href="/contact">Add funds manually</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Support</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Need help? Visit the Contact page or email support@aquaaccess.org.
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="agent" className="mt-6"></TabsContent>
        <TabsContent value="government" className="mt-6"></TabsContent>
        <TabsContent value="farmer" className="mt-6"></TabsContent>
      </Tabs>
    </section>
  );
}
