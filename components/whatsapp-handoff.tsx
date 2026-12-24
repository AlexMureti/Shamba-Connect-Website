"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/Shamba-Connect-Website/components/ui/button"
import { Card, CardContent } from "@/Shamba-Connect-Website/components/ui/card"
import { MessageCircle } from "lucide-react"

interface WhatsAppHandoffProps {
  link: string
  onEdit: () => void
}

// Replaces a form once its message is open in WhatsApp. Nothing has reached the business until
// the customer presses send there, so this says so and offers the link again if it didn't open.
export function WhatsAppHandoff({ link, onEdit }: WhatsAppHandoffProps) {
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    heading.current?.scrollIntoView({ block: "center" })
    heading.current?.focus({ preventScroll: true })
  }, [])

  return (
    <Card className="text-center">
      <CardContent className="pt-12 pb-12">
        <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <MessageCircle className="text-primary" size={48} />
        </div>
        <h2 ref={heading} tabIndex={-1} className="text-2xl font-bold text-foreground mb-4 outline-none">
          Now press send in WhatsApp
        </h2>
        <p className="text-muted-foreground mb-6">
          Your message is written and waiting there. Once you send it, we&apos;ll get back to you within 24 hours.
        </p>
        <Button asChild size="lg">
          <a href={link} target="_blank" rel="noopener noreferrer">
            <MessageCircle />
            Open WhatsApp
          </a>
        </Button>
        <p className="text-sm text-muted-foreground mt-6">
          No WhatsApp? Call{" "}
          <a href="tel:+254725684352" className="text-primary font-medium hover:underline">
            0725 684 352
          </a>
        </p>
        <Button variant="link" className="mt-4" onClick={onEdit}>
          Change my details
        </Button>
      </CardContent>
    </Card>
  )
}
