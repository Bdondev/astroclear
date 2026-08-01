import { useState, type FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export default function Contact3() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="w-full scroll-mt-8 bg-muted/40 py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <p className="mb-4 text-sm font-medium text-muted-foreground">Start a conversation</p>
          <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Tell us what should work better.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Share a little about your website, workflow, or growth challenge. We’ll come back with a practical next step, not a generic sales pitch.
          </p>

          <Card className="mt-10 border-none bg-background shadow-sm">
            <CardHeader>
              <CardTitle>What you can expect</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>• A focused review of your current setup</p>
              <p>• Clear recommendations tied to your business</p>
              <p>• A realistic path from idea to launch</p>
            </CardContent>
          </Card>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl bg-background p-6 shadow-sm sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="contact-name">Name</Label>
              <Input id="contact-name" name="name" placeholder="Alex Morgan" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-email">Work email</Label>
              <Input id="contact-email" name="email" type="email" placeholder="alex@company.com" required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-company">Company</Label>
            <Input id="contact-company" name="company" placeholder="Company name" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-service">What can we help with?</Label>
            <Select name="service" required>
              <SelectTrigger id="contact-service">
                <SelectValue placeholder="Choose a service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="website">Website design and development</SelectItem>
                <SelectItem value="automation">AI automation and orchestration</SelectItem>
                <SelectItem value="seo">SEO-focused website systems</SelectItem>
                <SelectItem value="other">Something else</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-message">Tell us about the project</Label>
            <Textarea id="contact-message" name="message" rows={5} placeholder="What are you trying to improve or launch?" required />
          </div>

          <Button type="submit" size="lg" className="h-14 w-full rounded-full bg-[#1A1A1A] text-base font-medium text-white hover:bg-black">
            {submitted ? "Inquiry received" : "Book a consultation"}
          </Button>
          {submitted && <p className="text-center text-sm text-muted-foreground" role="status">Thanks. Connect this form to your email or CRM before launch.</p>}
        </form>
      </div>
    </section>
  )
}
