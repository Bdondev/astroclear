import { motion, useReducedMotion } from "motion/react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function Feature2() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="workflows" className="w-full scroll-mt-8 bg-background py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-10">
        <motion.div
          className="space-y-6"
          initial={reducedMotion ? false : { opacity: 1, y: 24 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex w-fit rounded-md bg-clear-blue-soft px-3 py-1 text-sm font-medium text-clear-blue-ink">
            Workflow automation
          </div>
          <h2 className="max-w-xl text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
            Automate the work between tools
          </h2>
          <p className="max-w-lg text-pretty text-lg leading-relaxed text-neutral-700">
            We connect your website, content, and business tools so your team spends less time maintaining systems and more time serving customers.
          </p>
          <Accordion type="single" collapsible className="max-w-xl space-y-2">
            <AccordionItem value="item-1" className="rounded-lg border-none bg-muted/60 px-4">
              <AccordionTrigger>Which tasks can you automate?</AccordionTrigger>
              <AccordionContent className="text-neutral-700">
                Lead capture, follow-up, reporting, content publishing, and the handoffs between the tools your team already uses.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="rounded-lg border-none bg-muted/60 px-4">
              <AccordionTrigger>Do we need to replace our tools?</AccordionTrigger>
              <AccordionContent className="text-neutral-700">
                No. We work with your current tools first, then add the connections and automations that are missing.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <div>
            <Button
              size="lg"
              className="h-14 rounded-full bg-clear-blue-deep px-8 text-base font-medium text-white transition-all hover:bg-black"
            >
              Book a consultation
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="relative min-h-0 rounded-xl bg-clear-blue-soft p-5 sm:min-h-[420px] sm:p-12"
          initial={reducedMotion ? false : { opacity: 1, x: 24 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 1, y: -14 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full sm:absolute sm:left-12 sm:top-8 sm:w-[min(290px,78%)]"
          >
          <Card className="border-none shadow-md">
            <CardContent className="space-y-3 p-4">
              <p className="text-xs font-medium text-clear-blue-ink">Lead routing</p>
              <p className="text-2xl font-semibold tracking-tight text-foreground">New inquiries reach the right person.</p>
              <span className="inline-flex w-fit rounded-md bg-clear-blue-soft px-2 py-1 text-xs font-medium text-clear-blue-ink">Configured around your process</span>
            </CardContent>
          </Card>
          </motion.div>
          <motion.div
            initial={reducedMotion ? false : { opacity: 1, y: 14 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 mt-5 w-full sm:absolute sm:bottom-8 sm:right-12 sm:mt-0 sm:w-[min(290px,78%)]"
          >
          <Card className="border-none shadow-lg">
            <CardContent className="space-y-3 p-4">
              <p className="text-xs font-medium text-clear-blue-ink">Workflow activity</p>
              <p className="text-sm text-foreground"><span className="font-semibold">Capture</span>, qualify, and follow up in one connected flow.</p>
              <p className="text-xs text-neutral-700">Built around the tools your team already uses.</p>
            </CardContent>
          </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
