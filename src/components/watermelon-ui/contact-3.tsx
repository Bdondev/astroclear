import { useState, type FormEvent } from "react"
import { motion, useReducedMotion } from "motion/react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export default function Contact3() {
  const [submitted, setSubmitted] = useState(false)
  const reducedMotion = useReducedMotion()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="w-full scroll-mt-8 bg-clear-blue-soft py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24, filter: "blur(6px)" }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-5 text-sm font-medium text-clear-blue-ink">Book a consultation</p>
          <h2 className="max-w-2xl text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
            Tell us what needs to work better.
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-neutral-700">
            Tell us about your website, workflow, or growth challenge. We will reply with a practical next step.
          </p>

          <Card className="mt-10 border-none bg-white/70 shadow-sm">
            <CardHeader>
              <CardTitle>What happens next</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-neutral-700">
              <p>A focused review of your current setup.</p>
              <p>Recommendations tied to your business.</p>
              <p>A realistic path from idea to launch.</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl bg-white p-6 shadow-sm sm:p-10"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="contact-name">Name</Label>
              <Input id="contact-name" name="name" placeholder="Alex Morgan" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-email">Work email address</Label>
              <Input id="contact-email" name="email" type="email" placeholder="alex@company.com" required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-company">Company</Label>
            <Input id="contact-company" name="company" placeholder="Company name" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-service">What do you need help with?</Label>
            <Select name="service" required>
              <SelectTrigger id="contact-service" className="w-full min-w-0">
                <SelectValue className="min-w-0" placeholder="Choose a service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="website">Website design and development</SelectItem>
                <SelectItem value="automation">Automation between your tools</SelectItem>
                <SelectItem value="seo">Search and content systems</SelectItem>
                <SelectItem value="other">A different challenge</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-message">Tell us about the project</Label>
            <Textarea id="contact-message" name="message" rows={5} placeholder="What are you trying to improve or launch?" required />
          </div>

          <Button type="submit" size="lg" className="h-14 w-full rounded-full bg-clear-blue-deep text-base font-medium text-white hover:bg-black">
            {submitted ? "Inquiry received" : "Book a consultation"}
          </Button>
          {submitted && <motion.p initial={reducedMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="text-center text-sm text-neutral-700" role="status">Thanks. Your inquiry is ready for a reply.</motion.p>}
        </motion.form>
      </div>
    </section>
  )
}
