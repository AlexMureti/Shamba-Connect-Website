"use client"

import type React from "react"

import { Button } from "@/Shamba-Connect-Website/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/Shamba-Connect-Website/components/ui/card"
import { Input } from "@/Shamba-Connect-Website/components/ui/input"
import { Label } from "@/Shamba-Connect-Website/components/ui/label"
import { Textarea } from "@/Shamba-Connect-Website/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/Shamba-Connect-Website/components/ui/select"
import { WhatsAppHandoff } from "@/Shamba-Connect-Website/components/whatsapp-handoff"
import { whatsappLink } from "@/Shamba-Connect-Website/lib/whatsapp"
import { useState } from "react"

export function ConsultationForm() {
  const [link, setLink] = useState("")

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const url = whatsappLink(
      `Hi Shamba Connect!\n\nI'd like to book a consultation:\n\nName: ${form.firstName} ${form.lastName}\nPhone: ${form.phone}\nEmail: ${form.email}\nLocation: ${form.location}\nType: ${form.consultationType}\nService: ${form.serviceInterest}\n\nAbout the project:\n${form.message}`,
    )
    setLink(url)
    window.open(url, "_blank")
  }

  return (
    <section className="py-20 bg-card">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {link && <WhatsAppHandoff link={link} onEdit={() => setLink("")} />}
        {/* Hidden, not removed, so the customer's answers are still there if they come back to change them. */}
        <Card hidden={link !== ""}>
          <CardHeader>
            <CardTitle>Request Your Consultation</CardTitle>
            <CardDescription>
              Fill out the form below and our team will contact you to schedule your consultation at a convenient time.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input id="firstName" name="firstName" required placeholder="John" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input id="lastName" name="lastName" required placeholder="Doe" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input id="email" name="email" type="email" required placeholder="john@example.com" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input id="phone" name="phone" type="tel" required placeholder="0725 684352" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Input id="location" name="location" required placeholder="e.g., Nairobi, Karen" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="consultationType">Consultation Type *</Label>
                <Select name="consultationType" required>
                  <SelectTrigger id="consultationType">
                    <SelectValue placeholder="Select consultation type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Phone Consultation">Phone Consultation</SelectItem>
                    <SelectItem value="Virtual Consultation">Virtual Consultation</SelectItem>
                    <SelectItem value="On-Site Visit">On-Site Visit</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="serviceInterest">Service Interest *</Label>
                <Select name="serviceInterest" required>
                  <SelectTrigger id="serviceInterest">
                    <SelectValue placeholder="Select service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Kitchen Garden Installation">Kitchen Garden Installation</SelectItem>
                    <SelectItem value="Landscape-cum-Foodscape Design">Landscape-cum-Foodscape Design</SelectItem>
                    <SelectItem value="Seedling Propagation">Seedling Propagation</SelectItem>
                    <SelectItem value="Rabbit Unit Setup">Rabbit Unit Setup</SelectItem>
                    <SelectItem value="Training & Consultancy">Training & Consultancy</SelectItem>
                    <SelectItem value="Retail of Inputs">Retail of Inputs</SelectItem>
                    <SelectItem value="General Inquiry">General Inquiry</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Tell Us About Your Project *</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  maxLength={1500}
                  placeholder="Describe your space, goals, and any specific requirements..."
                  rows={5}
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                Send Request on WhatsApp
              </Button>

              <p className="text-sm text-muted-foreground text-center">
                This opens WhatsApp with your request written out. You press send, and Shamba Connect will contact you about
                it.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
