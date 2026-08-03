import { motion, useReducedMotion } from "motion/react"

const services = [
  {
    number: "01",
    title: "Automation between your tools",
    description: "We connect the tools your team already uses, then remove repetitive handoffs from lead capture, follow-up, reporting, and delivery.",
    className: "bg-clear-blue-deep text-white",
    detailClassName: "text-white/70",
  },
  {
    number: "02",
    title: "Search and content systems",
    description: "We set up your CMS and technical SEO so your team can publish confidently and build useful search traffic over time.",
    className: "bg-clear-blue-soft text-clear-blue-ink hover:bg-clear-blue-soft",
    detailClassName: "text-clear-blue-deep",
  },
]

export default function Services3() {
  const reducedMotion = useReducedMotion()

  return (
    <motion.section
      id="services-overview"
      className="w-full bg-background py-24 sm:py-32"
      initial={reducedMotion ? false : { opacity: 0 }}
      whileInView={reducedMotion ? undefined : { opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          className="mb-14 max-w-3xl sm:mb-20"
          initial={reducedMotion ? false : { opacity: 0, y: 22, filter: "blur(6px)" }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-2xl">
            <p className="mb-5 text-sm font-medium text-clear-blue-deep">Services</p>
            <h2 className="text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
              Websites and systems that help your business run better.
            </h2>
          </div>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-neutral-700 sm:text-xl">
            We improve the website customers see and the repetitive work your team manages behind it.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:grid-rows-[minmax(260px,1fr)_minmax(210px,0.82fr)]">
          <motion.a
            href="#contact"
            className="group flex min-h-[390px] flex-col justify-between rounded-2xl bg-clear-blue p-8 text-neutral-950 transition-transform hover:-translate-y-1 sm:p-10 lg:col-span-7 lg:row-span-2 lg:min-h-0"
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-start justify-between">
              <span className="text-sm font-medium">Website design and development</span>
              <span className="text-2xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </div>
            <div>
              <h3 className="max-w-lg text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl">Websites that explain your offer</h3>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-800">
                We plan, design, and build websites that explain what you offer, support search, and give customers a clear next step.
              </p>
            </div>
          </motion.a>

          <motion.a
            href="#contact"
            className={`group flex min-h-[240px] flex-col justify-between rounded-2xl p-7 transition-transform hover:-translate-y-1 sm:p-8 lg:col-span-5 lg:min-h-0 ${services[0].className}`}
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-start justify-between">
              <span className={`text-sm font-medium ${services[0].detailClassName}`}>{services[0].number}</span>
              <span className="text-xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </div>
            <div>
              <h3 className="max-w-md text-balance text-2xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-3xl">{services[0].title}</h3>
              <p className={`mt-3 max-w-md leading-relaxed ${services[0].detailClassName}`}>{services[0].description}</p>
            </div>
          </motion.a>

          <motion.a
            href="#contact"
            className={`group flex min-h-[220px] flex-col justify-between rounded-2xl p-7 transition-transform hover:-translate-y-1 sm:p-8 lg:col-span-5 lg:min-h-0 ${services[1].className}`}
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-start justify-between">
              <span className={`text-sm font-medium ${services[1].detailClassName}`}>{services[1].number}</span>
              <span className="text-xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </div>
            <div>
              <h3 className="max-w-md text-balance text-2xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-3xl">{services[1].title}</h3>
              <p className={`mt-3 max-w-md leading-relaxed ${services[1].detailClassName}`}>{services[1].description}</p>
            </div>
          </motion.a>
        </div>
      </div>
    </motion.section>
  )
}
