import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function Feature2() {
  return (
    <section id="workflows" className="w-full scroll-mt-8 bg-background py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="inline-flex w-fit items-center gap-2 rounded-lg bg-muted/60 px-3 py-1 text-sm text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" />
            Intelligent systems
          </div>
          <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Turn repetitive work into clear momentum
          </h2>
          <p className="max-w-lg text-muted-foreground">
            We connect your website, content, and business workflows so your team can spend less time maintaining systems and more time moving the work forward.
          </p>
          <Accordion type="single" collapsible className="max-w-xl space-y-2">
            <AccordionItem value="item-1" className="rounded-lg border-none bg-muted/60 px-4">
              <AccordionTrigger>What can you automate?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Lead capture, content operations, reporting, handoffs, and the repetitive steps between the tools your team already uses.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="rounded-lg border-none bg-muted/60 px-4">
              <AccordionTrigger>Do we need to replace our tools?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                No. We design around your existing stack where it makes sense, then add the missing connections and automations.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <div>
            <Button
              size="lg"
              className="h-14 rounded-full bg-[#1A1A1A] px-8 text-base font-medium text-white transition-all hover:bg-black"
            >
              Book a consultation
            </Button>
          </div>
        </div>

        <div className="relative min-h-[380px] rounded-xl bg-muted p-8">
          <Card className="absolute left-6 top-8 w-[min(260px,70%)] shadow-md">
            <CardContent className="space-y-3 p-4">
              <p className="text-xs text-muted-foreground">Workflow health</p>
              <p className="text-3xl font-semibold">92%</p>
              <span className="inline-flex rounded-md bg-emerald-100 px-2 py-1 text-xs text-emerald-700">Running smoothly</span>
              <div className="space-y-1 text-xs text-muted-foreground">
                <p>Automated handoffs: 38</p>
                <p>Hours returned: 14.5</p>
              </div>
            </CardContent>
          </Card>
          <Card className="absolute bottom-8 right-6 z-10 w-[min(260px,70%)] shadow-lg">
            <CardContent className="space-y-3 p-4">
              <p className="text-xs text-muted-foreground">System activity</p>
              <p className="text-sm"><span className="font-semibold">24 new leads</span> routed this week</p>
              <div className="flex h-2 gap-1">
                <div className="w-[45%] rounded-full bg-primary" />
                <div className="w-[30%] rounded-full bg-blue-400" />
                <div className="w-[25%] rounded-full bg-amber-400" />
              </div>
              <p className="text-xs text-muted-foreground">Capture · Qualify · Follow up</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
