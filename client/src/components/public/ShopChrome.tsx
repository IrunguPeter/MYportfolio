import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { EMAIL, PHONE_DISPLAY, WHATSAPP_URL } from "../../lib/site-content";
import {
  navLink,
  staggerContainer,
  staggerItem,
  pageTransition,
} from "../../lib/motion";

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#offers" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#studio" },
  { label: "Pricing", href: "/pricing" },
];

export function ShopMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-[3px] border-2 border-ink bg-paper shadow-[3px_3px_0_var(--color-marigold)] ${className}`}
    >
      <img src="/logo-mark.svg" alt="" className="h-[78%] w-[78%] rounded-[2px]" />
    </span>
  );
}

export function SiteHeader({ current }: { current?: "home" | "pricing" }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:border-2 focus:border-ink focus:bg-marigold focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:text-ink"
      >
        Skip to content
      </a>

      <div className="bg-green-deep text-cream/70">
        <div className="container flex h-8 items-center justify-between gap-4 font-mono text-[9px] font-medium uppercase tracking-[0.18em]">
          <p>Nairobi, Kenya · Web studio</p>
          <p className="hidden text-marigold sm:block">Open for work — replies within 24 hours</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 py-2 -my-2 transition-colors hover:text-marigold"
          >
            <MessageCircle className="h-3 w-3" />
            WhatsApp
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b-2 border-green-deep bg-green text-cream shadow-[0_4px_0_rgba(7,37,27,0.18)]">
        <div className="container flex h-[74px] items-center justify-between gap-6">
          <a href="/" className="flex items-center gap-3" aria-label="DevStudio home">
            <motion.span
              whileHover={{ rotate: -3, transition: { type: "spring", stiffness: 400, damping: 17 } }}
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
              <ShopMark className="h-11 w-11" />
            </motion.span>
            <span className="font-shop text-[19px] font-extrabold uppercase leading-none tracking-[-0.02em]">
              DevStudio<span className="text-marigold">.</span>
              <span className="mt-1 block font-mono text-[7px] font-medium uppercase tracking-[0.24em] text-cream/55">
                Web studio · Nairobi
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = current === "pricing" && link.href === "/pricing";
              return (
                <motion.a
                  key={link.href}
                  href={link.href}
                  variants={navLink}
                  aria-current={active ? "page" : undefined}
                  className={`nav-link py-3 ${active ? "text-marigold" : ""}`}
                >
                  {link.label}
                </motion.a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 sm:flex">
            <a href="/#contact" className="btn btn-tag px-4 py-2.5">
              Start a project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex h-10 w-10 items-center justify-center border-2 border-cream/60 text-cream lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={pageTransition}
              className="border-t border-cream/15 bg-green-deep lg:hidden"
            >
              <nav className="container flex flex-col gap-1 py-5" aria-label="Mobile navigation">
                <motion.ul variants={staggerContainer} className="flex flex-col gap-0">
                  {navLinks.map((link) => (
                    <motion.li
                      key={link.href}
                      variants={staggerItem}
                      className="border-b border-cream/10 py-3"
                    >
                      <a
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="font-shop text-2xl font-bold uppercase tracking-tight text-cream transition-colors hover:text-marigold"
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  ))}
                </motion.ul>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a href="/#contact" onClick={() => setOpen(false)} className="btn btn-tag">
                    Open a job card <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn border-cream text-cream">
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-green-deep text-cream">
      <div className="awning h-3 w-full border-y-2 border-ink" aria-hidden="true" />
      <div className="container grid gap-12 py-14 lg:grid-cols-[1.35fr_0.7fr_0.95fr] lg:gap-10">
        <div>
          <div className="flex items-center gap-3">
            <ShopMark className="h-11 w-11" />
            <span className="font-shop text-lg font-extrabold uppercase tracking-[-0.02em]">
              DevStudio<span className="text-marigold">.</span>
            </span>
          </div>
          <p className="display mt-8 max-w-[420px] text-[clamp(2.3rem,4.5vw,4rem)]">
            Come in.
            <br />
            <span className="text-marigold">We’re open.</span>
          </p>
          <p className="mt-5 max-w-[380px] text-sm leading-6 text-cream/65">
            Fast, clear websites for Kenyan freelancers, shops, and small teams. Priced in KSh, built for a
            phone, and handed over ready to use.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-tag mt-7"
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        <nav aria-label="Footer navigation">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-marigold">Find your way</p>
          <ul className="mt-5 space-y-3 text-sm text-cream/70">
            {[
              { label: "In the window", href: "/#work" },
              { label: "On the shelf", href: "/#offers" },
              { label: "How it’s made", href: "/#process" },
              { label: "The studio", href: "/#studio" },
              { label: "Rate card", href: "/pricing" },
              { label: "Open a job card", href: "/#contact" },
            ].map((link) => (
              <li key={link.href}>
                <a href={link.href} className="inline-block py-1.5 transition-colors hover:text-marigold">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-marigold">At the counter</p>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex items-baseline justify-between gap-4 border-b border-cream/12 pb-3">
              <dt className="text-cream/50">Mon–Fri</dt>
              <dd className="font-mono text-xs">09:00–18:00</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-cream/12 pb-3">
              <dt className="text-cream/50">Saturday</dt>
              <dd className="font-mono text-xs">09:00–13:00</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-cream/12 pb-3">
              <dt className="text-cream/50">Sunday</dt>
              <dd className="font-mono text-xs">Closed</dd>
            </div>
          </dl>
          <ul className="mt-5 space-y-2 text-sm text-cream/75">
            <li>
              <a href={`mailto:${EMAIL}`} className="inline-block py-1.5 transition-colors hover:text-marigold">
                {EMAIL}
              </a>
            </li>
            <li>
              <a href="tel:+254791555419" className="inline-block py-1.5 font-mono text-xs transition-colors hover:text-marigold">
                {PHONE_DISPLAY}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/12">
        <div className="container flex flex-col gap-2 py-5 font-mono text-[9px] uppercase tracking-[0.16em] text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} DevStudio</p>
          <p className="text-cream/60">Built in Nairobi · Priced in KSh · Concept work labelled</p>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 border-2 border-ink bg-marigold px-3.5 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-ink shadow-[4px_4px_0_var(--color-ink)] transition-transform hover:-translate-y-0.5 sm:bottom-7 sm:right-7"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
