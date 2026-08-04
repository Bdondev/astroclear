import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, ArrowDown01Icon, Menu01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";

interface Hero27Props {
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  primaryActionText?: string;
  secondaryActionText?: string;
  backgroundImage?: string;
}

export default function Hero27({
  titleLine1 = "Better Websites.",
  titleLine2 = "Smarter Workflows.",
  subtitle = "We help businesses replace repetitive work with better websites and intelligent workflows.",
  primaryActionText = "Book a consultation",
  secondaryActionText = "See our work",
  backgroundImage = "https://assets.watermelon.sh/hero-27.avif",
}: Hero27Props) {
  const [activeTab, setActiveTab] = useState("Home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services-overview" },
    { label: "Work", href: "https://nextjsocmevah.vercel.app", external: true },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const updateHeaderState = () => {
      const servicesSection = document.getElementById("services-overview");

      if (!servicesSection) return;

      setIsScrolled(window.scrollY >= servicesSection.offsetTop - window.innerHeight * 0.1);
    };

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    window.addEventListener("resize", updateHeaderState);

    return () => {
      window.removeEventListener("scroll", updateHeaderState);
      window.removeEventListener("resize", updateHeaderState);
    };
  }, []);

  return (
    <section id="home" className="relative flex min-h-dvh w-full flex-col overflow-hidden bg-clear-blue">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />

      {/* Header / Navigation */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed inset-x-0 top-0 z-50 flex w-full items-center justify-between border-b px-6 py-5 transition-colors duration-300 md:px-10 lg:px-12 ${isScrolled ? "border-border/70 bg-background/85 text-foreground shadow-sm backdrop-blur-md" : "border-transparent bg-transparent text-white"}`}
      >
        <div className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07L19.07 4.93" />
          </svg>
          <span className="text-xl font-medium tracking-tight sm:text-2xl">Clear</span>
        </div>

        <nav className="hidden items-center gap-1 lg:flex lg:gap-2">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noreferrer" : undefined} onClick={() => setActiveTab(item.label)} className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${activeTab === item.label ? "text-neutral-950" : isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white hover:text-white/80"}`}>
              {activeTab === item.label && <motion.div layoutId="activeTabIndicatorHero27" className={`absolute inset-0 -z-10 rounded-full shadow-sm ${isScrolled ? "bg-clear-blue-soft" : "bg-white"}`} transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href="#contact" className={`hidden h-10 items-center rounded-full px-6 text-sm font-medium transition-all md:flex ${isScrolled ? "bg-clear-blue-deep text-white hover:bg-clear-blue-ink" : "bg-white text-neutral-950 hover:bg-neutral-100"}`}>Book a consultation</a>
          <details className="relative hidden text-sm font-medium md:block">
            <summary className={`flex min-h-10 cursor-pointer list-none items-center gap-1.5 rounded-full px-3 transition-colors [&::-webkit-details-marker]:hidden ${isScrolled ? "hover:bg-muted" : "hover:bg-white/10"}`}>
              <span>EN</span>
              <HugeiconsIcon icon={ArrowDown01Icon} className="size-4" />
              <span className="sr-only">Choose language</span>
            </summary>
            <div className="absolute right-0 top-12 z-50 w-40 rounded-xl bg-white p-2 text-neutral-900 shadow-xl">
              <a href="/" aria-current="page" className="block rounded-lg bg-neutral-100 px-3 py-2 text-sm font-medium">English</a>
              <span className="mt-1 flex items-center justify-between rounded-lg px-3 py-2 text-sm text-neutral-400">
                Français
                <span className="text-[10px] uppercase tracking-wide">Soon</span>
              </span>
            </div>
          </details>
          <button type="button" aria-label={isMobileMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={isMobileMenuOpen} aria-controls="hero-mobile-navigation" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`flex size-10 items-center justify-center rounded-full transition-colors lg:hidden ${isScrolled ? "text-foreground hover:bg-muted" : "text-white hover:bg-white/10"}`}>
            <HugeiconsIcon icon={isMobileMenuOpen ? Cancel01Icon : Menu01Icon} className="size-6" />
          </button>
        </div>

        {isMobileMenuOpen && (
          <motion.div id="hero-mobile-navigation" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="absolute left-0 top-full mt-2 w-full px-4 lg:hidden">
            <div className="overflow-hidden rounded-2xl bg-white/95 shadow-xl backdrop-blur-md">
              <nav className="flex flex-col p-4">
                {navItems.map((item) => (
                  <a key={item.label} href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noreferrer" : undefined} onClick={() => { setActiveTab(item.label); setIsMobileMenuOpen(false); }} className={`rounded-xl px-4 py-3 text-left text-base font-medium transition-colors ${activeTab === item.label ? "bg-neutral-100 text-neutral-950" : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900"}`}>
                    {item.label}
                  </a>
                ))}
                <div className="mt-4 border-t border-neutral-100 pt-4 md:hidden">
                  <a href="#contact" className="flex h-12 w-full items-center justify-center rounded-full bg-clear-blue-deep px-5 text-base font-medium text-white transition-colors hover:bg-black">Book a consultation</a>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </motion.header>

      {/* Main Content */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-6xl flex-1 flex-col items-start justify-center px-6 pb-24 text-left sm:mt-16 md:mt-0 lg:mb-24 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="mx-auto flex w-full max-w-4xl flex-col items-start"
        >
          {/* Title */}
          <h1 className="mb-6 flex w-full flex-col items-start text-white">
            <span className="text-left text-[44px] font-medium leading-[1.1] tracking-tight sm:text-6xl md:text-7xl lg:text-[84px] lg:whitespace-nowrap">
              {titleLine1}
            </span>
            <span className="mt-1 text-left font-serif text-[46px] italic leading-[1.1] tracking-tight sm:text-6xl md:text-7xl lg:text-[84px] lg:whitespace-nowrap">
              {titleLine2}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-0 mb-10 max-w-[600px] text-base leading-relaxed text-white/90 sm:text-lg md:text-xl">
            {subtitle}
          </p>

          {/* Actions */}
          <div className="flex flex-col items-start justify-start gap-6 sm:flex-row sm:gap-8">
            <a
              href="#contact"
              className="inline-flex h-14 items-center justify-center rounded-full bg-clear-blue-deep px-8 text-base font-medium text-white transition-all hover:bg-black"
            >
              {primaryActionText}
            </a>

            <a
              href="https://nextjsocmevah.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-14 items-center gap-2 rounded-full border border-white/75 px-6 text-base font-medium text-white transition-colors hover:bg-white hover:text-clear-blue-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-clear-blue"
            >
              {secondaryActionText}
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                className="size-5 transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
