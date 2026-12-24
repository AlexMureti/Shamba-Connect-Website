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

export function ContactForm() {
  const [link, setLink] = useState("")

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const url = whatsappLink(
      `Hi Shamba Connect!\n\n${form.message}\n\nSubject: ${form.subject}\nName: ${form.name}\nEmail: ${form.email}${form.phone ? `\nPhone: ${form.phone}` : ""}`,
    )
    setLink(url)
    window.open(url, "_blank")
  }

  return (
    <>
      {link && <WhatsAppHandoff link={link} onEdit={() => setLink("")} />}
      {/* Hidden, not removed, so the customer's answers are still there if they come back to change them. */}
      <Card hidden={link !== ""}>
        <CardHeader>
          <CardTitle>Send Us a Message</CardTitle>
          <CardDescription>Fill out the form below and we&apos;ll get back to you as soon as possible.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="contact-name">Full Name *</Label>
              <Input id="contact-name" name="name" required placeholder="Your name" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-email">Email Address *</Label>
              <Input id="contact-email" name="email" type="email" required placeholder="your@email.com" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-phone">Phone Number</Label>
              <Input id="contact-phone" name="phone" type="tel" placeholder="0725 684352" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-subject">Subject *</Label>
              <Select name="subject" required>
                <SelectTrigger id="contact-subject">
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="General Inquiry">General Inquiry</SelectItem>
                  <SelectItem value="Services Information">Services Information</SelectItem>
                  <SelectItem value="Pricing & Quotes">Pricing & Quotes</SelectItem>
                  <SelectItem value="Partnership Opportunities">Partnership Opportunities</SelectItem>
                  <SelectItem value="Technical Support">Technical Support</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-message">Your Message *</Label>
              <Textarea
                id="contact-message"
                name="message"
                required
                maxLength={1500}
                placeholder="Tell us how we can help..."
                rows={6}
              />
            </div>

            <Button type="submit" size="lg" className="w-full">
              Send on WhatsApp
            </Button>

            <p className="text-sm text-muted-foreground text-center">
              This opens WhatsApp with your message written out. You press send.
            </p>
          </form>
        </CardContent>
      </Card>
    </>
  )
}
