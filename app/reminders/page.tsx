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
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bell, CheckCircle, X } from "lucide-react"

interface Reminder {
  id: number
  message: string
  reminderDate: string
  sent: boolean
}

export default function RemindersPage() {
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [reminderDate, setReminderDate] = useState("")

  useEffect(() => {
    // Mock reminders
    setReminders([
      { id: 1, message: "Order water cans for weekly supply", reminderDate: "2025-11-05", sent: false },
      { id: 2, message: "Check tank water level", reminderDate: "2025-11-06", sent: false },
    ])
  }, [])

  const handleAddReminder = () => {
    if (newMessage && reminderDate) {
      const newReminder: Reminder = {
        id: reminders.length + 1,
        message: newMessage,
        reminderDate,
        sent: false,
      }
      setReminders([...reminders, newReminder])
      setNewMessage("")
      setReminderDate("")
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Breadcrumb aria-label="breadcrumb">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Refill Reminders</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <header className="mb-8 mt-6">
        <h1 className="text-3xl font-semibold">Refill Reminders</h1>
        <p className="mt-2 text-muted-foreground">Never run out of water. Set reminders for refills via SMS.</p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Add New Reminder</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <label className="text-sm font-medium">Message</label>
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="e.g., Order water cans"
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Date</label>
              <Input
                type="date"
                value={reminderDate}
                onChange={(e) => setReminderDate(e.target.value)}
                className="mt-1"
              />
            </div>
            <Button onClick={handleAddReminder} className="w-full">
              Set Reminder
            </Button>
          </CardContent>
        </Card>

        <div className="md:col-span-2 space-y-3">
          {reminders.length === 0 ? (
            <Card>
              <CardContent className="flex items-center justify-center py-12 text-muted-foreground">
                <Bell className="mr-2 h-5 w-5" />
                No reminders yet. Create one to get started!
              </CardContent>
            </Card>
          ) : (
            reminders.map((reminder) => (
              <Card key={reminder.id}>
                <CardContent className="flex items-center justify-between py-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium">{reminder.message}</p>
                      <p className="text-sm text-muted-foreground">{reminder.reminderDate}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <X className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </main>
  )
}
