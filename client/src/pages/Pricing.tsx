import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock3,
  Globe2,
  MessageCircle,
  Minus,
  ReceiptText,
} from "lucide-react";
import { motion } from "framer-motion";
import JobCardForm from "../components/public/JobCardForm";
import { SiteFooter, SiteHeader, WhatsAppFab } from "../components/public/ShopChrome";
import { launchLite, packages, processSteps, whatsappLink, WHATSAPP_URL } from "../lib/site-content";
import { reveal, staggerContainer, staggerItem, hoverLift } from "../lib/motion";

const ratePackages = [
  {
    id: "lite",
    name: launchLite.name,
    fit: "One sharp page",
    price: launchLite.price,
    summary: launchLite.summary,
    includes: launchLite.includes,
    waText: launchLite.waText,
    tone: "paper",
  },
  ...packages.map((item) => ({
    id: item.id,
    name: item.name,
    fit: item.fit,
    price: item.price,
    summary: item.summary,
    includes: item.includes,
    waText: item.waText,
    tone: item.tone,
  })),
];

const inTheBox: Array<{
  label: string;
  values: [string | boolean, string | boolean, string | boolean, string | boolean];
}> = [
  { label: "Pages", values: ["1 focused page", "Up to 5 pages", "Catalogue + up to 5", "Custom"] },
  { label: "Mobile-first design", values: [true, true, true, true] },
  { label: "WhatsApp + contact form", values: [true, true, true, true] },
  { label: "Basic SEO + share preview", values: [true, true, true, true] },
  { label: "Domain connection", values: [false, true, true, true] },
  { label: "M-Pesa payments", values: [false, "Quoted", true, true] },
  { label: "Order or booking flow", values: [false, false, true, true] },
  { label: "Dashboards, POS, portals", values: [false, false, false, true] },
  { label: "Launch support + handover", values: [false, true, true, true] },
  {
    label: "Typical turnaround",
    values: ["5–7 days", "7–14 days", "Quoted after scope", "Tailored plan"],
  },
];

const toneStyles = {
  paper: {
    card: "bg-paper text-ink",
    muted: "text-ink/55",
    rule: "border-ink/20",
    check: "text-green",
    primary: "btn btn-tag w-full",
    secondary: "border-ink/30 text-ink hover:bg-ink/5",
  },
  green: {
    card: "bg-green text-cream",
    muted: "text-cream/60",
    rule: "border-cream/20",
    check: "text-marigold",
    primary: "btn btn-cream w-full",
    secondary: "border-cream/40 text-cream hover:bg-cream/10",
  },
  marigold: {
    card: "bg-ink text-cream",
    muted: "text-cream/60",
    rule: "border-cream/20",
    check: "text-marigold",
    primary: "btn btn-cream w-full",
    secondary: "border-cream/40 text-cream hover:bg-cream/10",
  },
} as const;

export default function Pricing() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-cream text-ink">
      <SiteHeader current="pricing" />
      <div className="pointer-events-none fixed inset-0 z-[60] grain" aria-hidden="true" />

      <main id="main">
        {/* Rate card hero */}
        <motion.section
          className="relative overflow-hidden bg-green text-cream grain"
          variants={reveal}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="pointer-events-none absolute inset-0 pegboard opacity-40" aria-hidden="true" />
          <div className="container relative grid gap-12 py-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:py-16">
            <motion.div variants={staggerContainer} className="animate-in">
              <a
                href="/"
                className="inline-flex items-center gap-2 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-cream/55 transition-colors hover:text-marigold"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back to the shopfront
              </a>
              <motion.h1 variants={staggerItem} className="display mt-6 max-w-[620px] text-[clamp(2.7rem,5.6vw,5.2rem)]">
                The price is
                <br />
                on the <span className="text-marigold">tag.</span>
              </motion.h1>
              <motion.p variants={staggerItem} className="mt-6 max-w-[500px] text-[15px] leading-7 text-cream/70 sm:text-[17px]">
                Start with a single sharp page, or open a full shop. Every package is quoted in KSh, scoped in
                writing, and confirmed before a deposit.
              </motion.p>
              <motion.div variants={staggerItem} className="mt-8 flex flex-wrap gap-3">
                <motion.a
                  href="#rate-card"
                  variants={hoverLift}
                  className="btn btn-tag"
                >
                  Read the packages <ArrowUpRight className="h-4 w-4" />
                </motion.a>
                <motion.a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  variants={hoverLift}
                  className="btn border-cream/50 text-cream hover:bg-cream/10"
                >
                  <MessageCircle className="h-4 w-4" /> Ask for a quote
                </motion.a>
              </motion.div>
            </motion.div>

            <div className="relative mx-auto w-full max-w-[480px] rotate-[-1deg] border-2 border-ink bg-paper p-5 text-ink shadow-[8px_8px_0_var(--color-marigold)]">
              <div className="flex items-baseline justify-between border-b-2 border-ink pb-3">
                <p className="font-shop text-lg font-extrabold uppercase leading-none tracking-[-0.02em]">
                  DevStudio<span className="text-coral">.</span>
                </p>
                <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-ink/45">Rate card 01</p>
              </div>

              <div className="mt-1 divide-y divide-dashed divide-ink/25">
                {ratePackages.map((item) => (
                  <div key={item.id} className="flex items-baseline justify-between gap-4 py-3.5">
                    <div>
                      <p className="font-shop text-base font-extrabold uppercase leading-none tracking-[-0.01em]">
                        {item.name}
                      </p>
                      <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.1em] text-ink/45">{item.fit}</p>
                    </div>
                    <p className="whitespace-nowrap font-mono text-xs font-bold">
                      KSh <span className="font-shop text-xl">{item.price}</span>
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-2 flex items-center justify-between border-t-2 border-ink pt-3 font-mono text-[8px] uppercase tracking-[0.1em] text-ink/45">
                <span>Prices in KSh · USD on request</span>
                <span className="inline-flex items-center gap-1 text-green">
                  <ReceiptText className="h-3 w-3" /> Quoted in writing
                </span>
              </div>

              <span className="absolute -right-3 -top-3 rotate-6 border-2 border-ink bg-marigold px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-[0.1em] text-ink shadow-[2px_2px_0_var(--color-ink)]">
                Open for work
              </span>
            </div>
          </div>
        </motion.section>

        {/* Plain terms strip */}
        <div className="border-y-2 border-ink bg-marigold text-ink">
          <div className="container grid gap-3 py-4 sm:grid-cols-3">
            {[
              { icon: ReceiptText, title: "Fixed quote first", text: "Scope and price before any deposit." },
              { icon: Globe2, title: "KSh or USD", text: "Kenyan pricing, international clients welcome." },
              { icon: Clock3, title: "Launch support", text: "Handover is part of the job, not an upsell." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-center gap-3">
                <Icon className="h-4 w-4 shrink-0" />
                <p className="text-xs leading-5">
                  <span className="font-bold">{title}.</span> <span className="text-ink/65">{text}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Packages */}
        <motion.section
          id="rate-card"
          className="scroll-mt-24 bg-cream py-16 sm:py-20"
          variants={reveal}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="container">
            <motion.div variants={staggerContainer} className="animate-in">
              <motion.div variants={staggerItem} className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <h2 className="display max-w-[560px] text-[clamp(2.3rem,4.6vw,4.1rem)]">
                    Pick your
                    <br />
                    <span className="text-green">package.</span>
                  </h2>
                </div>
                <p className="max-w-[330px] text-sm leading-6 text-ink/55">
                  Every package includes design, build, and a phone-first layout. Optional extras are quoted
                  separately, before work starts.
                </p>
              </motion.div>

              <motion.div variants={staggerContainer} className="grid gap-5 lg:grid-cols-2">
                {ratePackages.map((item, index) => {
                  const tone = toneStyles[item.tone as keyof typeof toneStyles];
                  const featured = item.id === "sell";
                  return (
                    <motion.article
                      variants={staggerItem}
                      whileHover={hoverLift.whileHover}
                      whileTap={hoverLift.whileTap}
                      key={item.id}
                      className={`relative flex flex-col border-2 border-ink shadow-[6px_6px_0_var(--color-green-deep)] ${tone.card}`}
                    >
                    {featured && (
                      <span className="absolute -top-3 left-5 border-2 border-ink bg-coral px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-paper">
                        Best for shops
                      </span>
                    )}

                    <div className={`border-b-2 p-5 sm:p-6 ${tone.rule}`}>
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-shop text-3xl font-extrabold uppercase leading-none tracking-[-0.025em]">
                          {item.name}
                        </h3>
                        <span className={`font-mono text-[10px] uppercase tracking-[0.1em] ${tone.muted}`}>
                          No. 0{index + 1}
                        </span>
                      </div>
                      <p className={`mt-2 font-mono text-[8px] font-bold uppercase tracking-[0.14em] ${tone.muted}`}>
                        {item.fit}
                      </p>

                      <p className={`mt-3 max-w-[520px] text-sm leading-6 ${tone.muted}`}>{item.summary}</p>

                      <div className={`mt-5 flex items-end justify-between border-t pt-4 ${tone.rule}`}>
                        <p className={`font-mono text-[9px] uppercase tracking-[0.12em] ${tone.muted}`}>
                          Starting from
                        </p>
                        <p className="font-mono text-xs font-bold">
                          KSh <span className="font-shop text-4xl leading-none tracking-[-0.03em]">{item.price}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className={`font-mono text-[8px] font-bold uppercase tracking-[0.16em] ${tone.muted}`}>
                        In the box
                      </p>
                      <ul className="mt-4 grid gap-2.5 text-sm sm:grid-cols-2">
                        {item.includes.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${tone.check}`} strokeWidth={2.5} />
                            <span className="text-[12px] leading-5 opacity-80">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className={`mt-auto flex flex-col gap-2 border-t pt-5 sm:flex-row ${tone.rule}`}>
                        <a
                          href={whatsappLink(item.waText)}
                          target="_blank"
                          rel="noreferrer"
                          className={tone.primary}
                        >
                          Ask for {item.name} <ArrowUpRight className="h-4 w-4" />
                        </a>
                        <a href="/#contact" className={`btn ${tone.secondary}`}>
                          Start a job card
                        </a>
                      </div>
                    </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* Comparison */}
        <section className="relative overflow-hidden bg-green-deep py-20 text-cream grain sm:py-24">
          <div className="pointer-events-none absolute inset-0 pegboard opacity-25" aria-hidden="true" />
          <div className="container relative">
            <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <h2 className="display max-w-[560px] text-[clamp(2.3rem,4.6vw,4.1rem)]">
                  What’s in
                  <br />
                  <span className="text-marigold">the box.</span>
                </h2>
              </div>
              <p className="max-w-[320px] text-sm leading-6 text-cream/60">
                A straight comparison. If a row says “quoted”, we price it into your job card instead of guessing.
              </p>
            </div>

            <div className="overflow-x-auto border-2 border-cream/25">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <caption className="sr-only">Comparison of DevStudio website packages</caption>
                <thead>
                  <tr className="bg-paper font-mono text-[9px] uppercase tracking-[0.12em] text-ink">
                    <th scope="col" className="p-3.5 font-bold">
                      In the box
                    </th>
                    {ratePackages.map((item) => (
                      <th key={item.id} scope="col" className="p-3.5 text-center font-bold">
                        {item.name}
                        <span className="mt-0.5 block font-mono text-[8px] font-medium text-ink/45">
                          KSh {item.price}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {inTheBox.map((row) => (
                    <tr key={row.label} className="border-t border-cream/15 text-sm">
                      <th scope="row" className="p-3.5 text-left font-medium text-cream/85">
                        {row.label}
                      </th>
                      {row.values.map((value, index) => (
                        <td key={index} className="p-3.5 text-center align-middle">
                          {value === true ? (
                            <Check className="mx-auto h-4 w-4 text-marigold" strokeWidth={2.5} />
                          ) : value === false ? (
                            <Minus className="mx-auto h-4 w-4 text-cream/25" />
                          ) : (
                            <span className="font-mono text-[10px] uppercase tracking-[0.04em] text-cream/70">
                              {value}
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.1em] text-cream/40">
              Turnaround begins after content and deposit are confirmed.
            </p>
          </div>
        </section>

        {/* How a quote works */}
        <section className="bg-cream py-20 sm:py-24">
          <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="display max-w-[420px] text-[clamp(2.3rem,4.6vw,4.1rem)]">
                No mystery
                <br />
                <span className="text-green">extras.</span>
              </h2>
              <p className="mt-5 max-w-[380px] text-sm leading-6 text-ink/60">
                The number on the tag is a starting point. We confirm the real scope, price, and timeline in
                writing before anything begins.
              </p>
            </div>

            <ol className="grid gap-4 sm:grid-cols-2">
              {processSteps.map((step, index) => (
                <li
                  key={step.number}
                  className="flex flex-col border-2 border-ink bg-paper p-5 shadow-[4px_4px_0_var(--color-sand)]"
                >
                  <span className="grid h-9 w-9 place-items-center bg-green font-shop text-base font-extrabold text-cream">
                    {index + 1}
                  </span>
                  <h3 className="mt-5 font-shop text-xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink/60">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Custom quote */}
        <section className="border-y-2 border-ink bg-marigold text-ink">
          <div className="container grid gap-8 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center sm:py-16">
            <div>
              <h2 className="display max-w-[620px] text-[clamp(2.4rem,5vw,4.3rem)]">
                Let’s price the
                <br />
                real thing.
              </h2>
              <p className="mt-4 max-w-[520px] text-sm leading-6 text-ink/65">
                M-Pesa checkout, bookings, a member portal, a POS, or something that doesn’t fit a package — tell
                us what the business actually needs and we’ll quote it plainly.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:items-end">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn btn-ink w-full lg:w-auto">
                <MessageCircle className="h-4 w-4" /> WhatsApp for a custom quote
              </a>
              <a href="/#contact" className="btn btn-outline border-ink/50 w-full lg:w-auto">
                Send a job card <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/50 lg:text-right">
                Or scroll down — the job card is right here.
              </p>
            </div>
          </div>
        </section>

        {/* Inline job card */}
        <section id="contact" className="scroll-mt-24 bg-cream py-16 sm:py-20">
          <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <h2 className="display max-w-[380px] text-[clamp(2.2rem,4.3vw,3.7rem)]">
                Ask us
                <br />
                <span className="text-green">directly.</span>
              </h2>
              <p className="mt-5 max-w-[360px] text-sm leading-6 text-ink/60">
                Not sure between Lite and Launch? Send the short card and we’ll recommend the sensible route — no
                pressure, no mystery extras.
              </p>
            </div>
            <div className="border-2 border-ink bg-paper p-5 shadow-[6px_6px_0_var(--color-marigold)] sm:p-7">
              <div className="mb-5 flex items-baseline justify-between border-b-2 border-ink pb-3">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-coral">
                  Job card · free estimate
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink/40">No. DS-002</p>
              </div>
              <JobCardForm variant="full" idPrefix="pricing" />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
