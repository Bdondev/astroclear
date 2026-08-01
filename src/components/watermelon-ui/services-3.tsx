const services = [
  {
    number: "01",
    title: "AI automation",
    description: "Connect the tools your team already uses and remove the repetitive handoffs that slow good work down.",
    className: "bg-[#1A1A1A] text-white",
    detailClassName: "text-white/70",
  },
  {
    number: "02",
    title: "SEO & CMS systems",
    description: "Create a publishing foundation that is easy to manage, technically sound, and built to compound over time.",
    className: "bg-muted text-foreground",
    detailClassName: "text-muted-foreground",
  },
]

export default function Services3() {
  return (
    <section id="services-overview" className="w-full bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-medium text-muted-foreground">What we build</p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Digital systems that do more than look good.
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
            From the first impression to the work happening behind it, we make your digital presence easier to run and harder to ignore.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <a href="#contact" className="group flex min-h-[390px] flex-col justify-between rounded-2xl bg-[#88B0D3] p-8 text-neutral-950 transition-transform hover:-translate-y-1 sm:p-10">
            <div className="flex items-start justify-between">
              <span className="text-sm font-medium">Primary capability</span>
              <span className="text-2xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </div>
            <div>
              <h3 className="max-w-lg text-4xl font-semibold tracking-tight sm:text-5xl">Websites</h3>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-800">
                Fast, distinctive websites that clarify your offer, support your SEO, and give your business a digital home worth returning to.
              </p>
            </div>
          </a>

          <div className="grid gap-4">
            {services.map((service) => (
              <a key={service.number} href="#contact" className={`group flex min-h-[185px] flex-col justify-between rounded-2xl p-7 transition-transform hover:-translate-y-1 sm:p-8 ${service.className}`}>
                <div className="flex items-start justify-between">
                  <span className={`text-sm font-medium ${service.detailClassName}`}>{service.number}</span>
                  <span className="text-xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">{service.title}</h3>
                  <p className={`mt-2 max-w-md leading-relaxed ${service.detailClassName}`}>{service.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
