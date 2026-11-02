import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock3,
  Code2,
  Globe2,
  Loader2,
  Menu,
  MessageCircle,
  MousePointer2,
  Send,
  Sparkles,
  ShieldCheck,
  X,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { insertEnquiry, isSupabaseConfigured } from "../lib/supabase";

const WHATSAPP_URL =
  "https://wa.me/254791555419?text=" +
  encodeURIComponent("Hi DevStudio — I’d like a website for my business. Can we talk?");

function enquiryWhatsAppUrl(fields: {
  name: string;
  email: string;
  project: string;
  budget: string;
  message: string;
}): string {
  const text = [
    "Hi DevStudio — I’d like a free estimate.",
    `Name: ${fields.name}`,
    `Email or WhatsApp: ${fields.email}`,
    `What I need: ${fields.project}`,
    `Budget: ${fields.budget}`,
    `Details: ${fields.message || "No extra details provided."}`,
  ].join("\n");

  return `https://wa.me/254791555419?text=${encodeURIComponent(text)}`;
}

const projectTypes = [
  "Launch Lite (one-page site)",
  "Launch a new website",
  "Sell online / add M-Pesa",
  "Build a custom web app",
  "Not sure yet — let’s talk",
];

const budgetRanges = [
  "Under KSh 20,000",
  "KSh 20,000 – 70,000",
  "KSh 70,000 – 100,000",
  "KSh 100,000+",
  "Not sure yet — let’s talk",
];

const work = [
  {
    label: "Concept · Wellness",
    name: "Nia Studio",
    title: "Booking site for a Nairobi wellness brand",
    challenge: "Services lived on Instagram — hard to book, hard to trust.",
    result: "Clear offer · WhatsApp booking path · mobile-first layout",
    tone: "cobalt",
    imagePosition: "object-left",
  },
  {
    label: "Concept · Commerce",
    name: "Thread & Form",
    title: "Catalogue storefront for a clothing label",
    challenge: "Products looked good in photos, but buying meant DMs.",
    result: "Product grid · M-Pesa-ready flow · shop-on-phone UX",
    tone: "lime",
    imagePosition: "object-right",
  },
  {
    label: "Concept · Personal brand",
    name: "Kito Advisory",
    title: "Credibility site for an independent consultant",
    challenge: "Great referrals, no place that looked as sharp as the work.",
    result: "One-scroll story · proof · contact CTA that converts",
    tone: "ink",
    imagePosition: "object-center",
  },
];

const faqs = [
  [
    "How long does a website take?",
    "Most Launch websites are ready in 7–14 days. Stores and custom builds get a clear timeline after a short discovery chat.",
  ],
  [
    "How much do I need to start?",
    "Launch Lite starts from KSh 18,000 for a focused one-page site. Full Launch starts from KSh 25,000, Sell from KSh 70,000, and Scale from KSh 100,000. We confirm scope and a deposit before work begins — no surprise extras.",
  ],
  [
    "What’s the difference between Lite and Launch?",
    "Lite is one sharp page — perfect if you need to look credible and take WhatsApp enquiries fast. Launch gives you up to 5 pages and more room to tell your full story. Upgrade from Lite to Launch within 60 days and we’ll credit what you paid.",
  ],
  [
    "Do I need content and photos ready?",
    "Helpful, but not required. Bring what you have — we can structure pages, write clear copy, and use strong placeholders until your assets are ready.",
  ],
  [
    "What happens after launch?",
    "Every project includes handover, launch support, and a simple path for updates as your business grows.",
  ],
  [
    "Do you work outside Kenya?",
    "Yes. We’re Nairobi-based and work with clients anywhere. Pricing is available in KSh or USD.",
  ],
];

function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-2.5" aria-label="DevStudio home">
      <img
        src="/logo-mark.svg"
        alt=""
        className="h-9 w-9 rounded-xl shadow-[0_6px_14px_rgba(23,71,209,0.22)] transition-transform duration-200 group-hover:-rotate-6"
      />
      <span className="text-[15px] font-semibold tracking-[-0.03em] text-[#171717]">
        DevStudio<span className="text-[#1747d1]">.</span>
      </span>
    </a>
  );
}

function ArrowButton({
  children,
  dark = false,
  lime = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
  lime?: boolean;
}) {
  const tone = lime
    ? "bg-[#c8f169] text-[#171717]"
    : dark
      ? "bg-[#171717] text-white"
      : "bg-[#1747d1] text-white";

  return (
    <span
      className={`inline-flex items-center gap-3 rounded-full px-5 py-3 text-[13px] font-semibold transition duration-200 group-hover:gap-4 ${tone}`}
    >
      {children}
      <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
    </span>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formSent, setFormSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const fields = {
      name: field("name"),
      email: field("email"),
      project: field("project"),
      budget: field("budget"),
      message: field("message"),
    };

    if (!isSupabaseConfigured()) {
      window.location.href = enquiryWhatsAppUrl(fields);
      return;
    }

    setFormError(null);
    setSubmitting(true);
    try {
      await insertEnquiry({
        name: fields.name,
        email: fields.email,
        project_type: fields.project,
        budget: fields.budget,
        message: fields.message || "No extra details provided.",
      });
      setFormSent(true);
      form.reset();
      toast.success("Message received — we’ll be in touch within 24 hours.");
    } catch (error) {
      console.error("Enquiry failed:", error);
      window.location.href = enquiryWhatsAppUrl(fields);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="top"
      className="min-h-screen overflow-hidden bg-[#f7f5ef] text-[#171717] selection:bg-[#c8f169] selection:text-[#171717]"
    >
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.035] noise" />

      <header className="relative z-40 border-b border-[#171717]/10 bg-[#f7f5ef]/95 backdrop-blur-xl">
        <nav className="container flex h-[72px] items-center justify-between" aria-label="Main navigation">
          <Logo />
          <div className="hidden items-center gap-7 md:flex">
            <button onClick={() => scrollTo("work")} className="nav-link">
              Work
            </button>
            <button onClick={() => scrollTo("services")} className="nav-link">
              Services
            </button>
            <button onClick={() => scrollTo("pricing")} className="nav-link">
              Pricing
            </button>
            <button onClick={() => scrollTo("contact")} className="nav-link">
              Contact
            </button>
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 px-4 py-2 text-[13px] font-semibold text-[#171717] transition hover:border-[#1747d1] hover:text-[#1747d1]"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <button
              onClick={() => scrollTo("contact")}
              className="group flex items-center gap-2 rounded-full bg-[#1747d1] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#123bb8]"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full border border-[#171717]/15 p-2 md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
        {menuOpen && (
          <div className="container border-t border-[#171717]/10 py-5 md:hidden">
            <div className="flex flex-col gap-4 text-lg font-medium">
              <button onClick={() => scrollTo("work")} className="text-left">
                Work
              </button>
              <button onClick={() => scrollTo("services")} className="text-left">
                Services
              </button>
              <button onClick={() => scrollTo("pricing")} className="text-left">
                Pricing
              </button>
              <button onClick={() => scrollTo("process")} className="text-left">
                Process
              </button>
              <button onClick={() => scrollTo("about")} className="text-left">
                About
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex w-fit items-center gap-2 rounded-full border border-[#171717]/15 px-4 py-3 text-sm font-semibold"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
              <button
                onClick={() => scrollTo("contact")}
                className="flex w-fit items-center gap-2 rounded-full bg-[#1747d1] px-4 py-3 text-sm font-semibold text-white"
              >
                Get a free estimate <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        <section className="container relative grid items-center gap-10 py-12 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:py-18">
          <div className="relative z-10 max-w-[640px] animate-rise">
            <div className="mb-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#1747d1]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c8f169]" />
              Nairobi web studio · Replies within 24h
            </div>
            <h1 className="max-w-[680px] font-display text-[clamp(2.8rem,6vw,5.6rem)] font-medium leading-[0.92] tracking-[-0.06em] text-[#171717]">
              Websites that help Kenyan businesses get{" "}
              <span className="text-[#1747d1]">discovered, trusted & paid.</span>
            </h1>
            <p className="mt-6 max-w-[460px] text-[16px] leading-7 text-[#171717]/70 sm:text-[17px]">
              Fast, conversion-focused sites for freelancers, creators, and small businesses — live in 7–14 days.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollTo("contact")}
                className="group inline-flex items-center gap-2 rounded-full bg-[#1747d1] px-6 py-3 text-[13px] font-semibold text-white transition hover:bg-[#123bb8]"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-[#171717]/15 px-6 py-3 text-[13px] font-semibold text-[#171717] transition hover:border-[#1747d1] hover:text-[#1747d1]"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#171717]/55">
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-3.5 w-3.5 text-[#1747d1]" /> 7–14 day launch
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-[#1747d1]" /> From KSh 18,000
              </span>
              <button
                onClick={() => scrollTo("work")}
                className="inline-flex items-center gap-1.5 text-[#171717]/60 transition hover:text-[#1747d1]"
              >
                See work <ArrowDownRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="relative lg:translate-x-4">
            <div className="overflow-hidden rounded-[28px] border border-[#171717]/10 bg-[#e9e3d8] shadow-[0_30px_80px_rgba(23,23,23,0.14)]">
              <img
                src="/assets/devstudio-hero.webp"
                alt="Website mockup for a modern restaurant brand"
                className="h-auto w-full object-cover animate-rise"
              />
            </div>
          </div>
        </section>

        <section className="border-y border-[#171717]/10 bg-[#1747d1] text-white">
          <div className="container grid gap-6 py-5 sm:grid-cols-3 sm:gap-4">
            {[
              { icon: Globe2, label: "Get discovered", text: "A site that looks credible and gets found." },
              { icon: ShieldCheck, label: "Earn trust", text: "Clear offer, proof, and easy contact." },
              { icon: Zap, label: "Get paid", text: "WhatsApp, bookings, or M-Pesa checkout." },
            ].map(({ icon: Icon, label, text }) => (
              <div key={label} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10">
                  <Icon className="h-4 w-4 text-[#c8f169]" />
                </span>
                <div>
                  <p className="text-sm font-semibold tracking-tight">{label}</p>
                  <p className="mt-0.5 text-xs text-white/70">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="container scroll-mt-20 py-24 sm:py-32">
          <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Selected work / 01</p>
              <h2 className="section-title mt-4 max-w-[620px]">
                Built for action.
                <br />
                <span className="text-[#1747d1]">Not just attention.</span>
              </h2>
            </div>
            <p className="max-w-[280px] text-sm leading-6 text-[#171717]/55">
              Concept case studies for wellness, commerce, and consultants — framed around the business problem,
              not just the look.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {work.map((item) => {
              const panel =
                item.tone === "cobalt"
                  ? "bg-[#1747d1] text-white"
                  : item.tone === "lime"
                    ? "bg-[#c8f169] text-[#171717]"
                    : "bg-[#171717] text-white";
              const muted =
                item.tone === "lime" ? "text-[#171717]/55" : "text-white/55";
              const body =
                item.tone === "lime" ? "text-[#171717]/70" : "text-white/75";

              return (
                <article
                  key={item.name}
                  className="group flex flex-col overflow-hidden rounded-[24px] border border-[#171717]/10 bg-white/50"
                >
                  <div className={`relative aspect-[16/11] overflow-hidden ${panel}`}>
                    <img
                      src="/assets/devstudio-work.webp"
                      alt={`${item.name} — ${item.title}`}
                      className={`h-full w-full object-cover mix-blend-luminosity transition duration-500 group-hover:scale-[1.03] ${item.imagePosition} ${
                        item.tone === "lime" ? "opacity-75" : "opacity-65"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                    <p
                      className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] ${
                        item.tone === "lime" ? "bg-[#171717]/10 text-[#171717]" : "bg-white/15 text-white"
                      }`}
                    >
                      {item.label}
                    </p>
                  </div>
                  <div className={`flex flex-1 flex-col p-6 ${panel}`}>
                    <p className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${muted}`}>
                      {item.name}
                    </p>
                    <h3 className="mt-3 font-display text-[1.65rem] font-medium leading-[1.05] tracking-tight">
                      {item.title}
                    </h3>
                    <p className={`mt-4 text-sm leading-6 ${body}`}>{item.challenge}</p>
                    <div
                      className={`mt-auto border-t pt-4 ${
                        item.tone === "lime" ? "border-[#171717]/15" : "border-white/15"
                      }`}
                    >
                      <p className={`text-[10px] font-bold uppercase tracking-[0.16em] ${muted}`}>Outcome</p>
                      <p className={`mt-2 text-sm leading-5 ${body}`}>{item.result}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <button onClick={() => scrollTo("contact")} className="group">
              <ArrowButton>Want something like this?</ArrowButton>
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="text-[13px] font-semibold text-[#1747d1] underline decoration-[#1747d1]/30 underline-offset-4"
            >
              Send a WhatsApp with your idea →
            </a>
          </div>
        </section>

        <section id="services" className="scroll-mt-20 bg-[#e8e2d8] py-16 sm:py-24">
          <div className="container">
            <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Services / 02</p>
                <h2 className="section-title mt-3">
                  Pick your
                  <span className="text-[#1747d1]"> next move.</span>
                </h2>
              </div>
              <p className="max-w-[320px] text-sm leading-6 text-[#171717]/65">
                Three clear paths. Tell us where you are — we’ll recommend the fastest route to a site that works.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "Launch",
                  price: "From KSh 18,000",
                  text: "One page or up to 5 pages to look credible and get enquiries fast.",
                  tags: "Lite · Portfolio · Landing",
                  icon: Sparkles,
                },
                {
                  title: "Sell",
                  price: "From KSh 70,000",
                  text: "Online store with catalogue, M-Pesa, or bookings built for conversion.",
                  tags: "E-store · M-Pesa · Bookings",
                  icon: MousePointer2,
                },
                {
                  title: "Scale",
                  price: "From KSh 100,000",
                  text: "Custom web apps, POS, dashboards, and integrations tailored to your workflow.",
                  tags: "POS · Dashboards · Web apps",
                  icon: Code2,
                },
              ].map(({ title, text, tags, price, icon: Icon }) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => scrollTo("contact")}
                  className="group relative flex flex-col overflow-hidden rounded-[18px] border border-[#171717]/10 bg-white/70 p-6 text-left transition hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(23,23,23,0.08)]"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#1747d1]">{title}</p>
                      <h3 className="mt-2 font-display text-2xl font-medium tracking-tight">{title}</h3>
                    </div>
                    <Icon className="h-5 w-5 text-[#1747d1]" />
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[#171717]/70">{text}</p>
                  <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-[#171717]/45">{tags}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#1747d1]">{price}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] group-hover:text-[#1747d1]">
                      Get estimate <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#1747d1]">
                <MessageCircle className="h-4 w-4" /> Ask which package fits
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </section>

        <section id="process" className="container scroll-mt-20 py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="eyebrow">How it works / 03</p>
              <h2 className="section-title mt-3">
                From chat to
                <span className="text-[#1747d1]"> live site.</span>
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-3">
              {[
                {
                  num: "01",
                  title: "Share the idea",
                  text: "WhatsApp or form — tell us what you sell and when you need it live.",
                },
                {
                  num: "02",
                  title: "Get quote & build",
                  text: "Clear quote, then we build with updates along the way.",
                },
                {
                  num: "03",
                  title: "Launch & grow",
                  text: "Go live with handover and support for your next steps.",
                },
              ].map((step) => (
                <div key={step.num} className="border-t-2 border-[#1747d1] pt-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1747d1]">{step.num}</span>
                  <h3 className="mt-4 font-display text-xl font-medium tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#171717]/60">{step.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            id="about"
            className="mt-24 grid scroll-mt-20 gap-8 rounded-[28px] bg-[#171717] p-7 text-white sm:p-10 lg:grid-cols-[1fr_0.9fr] lg:items-end"
          >
            <div>
              <p className="eyebrow text-[#c8f169]">About the studio</p>
              <h2 className="mt-4 max-w-[600px] font-display text-4xl font-medium leading-[0.95] tracking-[-0.055em] sm:text-6xl">
                Small studio.
                <br />
                Serious results.
              </h2>
            </div>
            <div>
              <p className="max-w-[450px] text-base leading-7 text-white/65">
                We help Kenyan professionals and small businesses turn ideas into digital experiences that are
                easy to understand, easy to use, and built to generate enquiries and sales.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                <span className="rounded-full border border-white/15 px-3 py-2">Nairobi based</span>
                <span className="rounded-full border border-white/15 px-3 py-2">Worldwide reach</span>
                <span className="rounded-full border border-white/15 px-3 py-2">Human support</span>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-20 bg-[#e8e2d8] py-16 sm:py-24">
          <div className="container">
            <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Pricing / 04</p>
                <h2 className="section-title mt-3">
                  Know the
                  <span className="text-[#1747d1]"> starting price.</span>
                </h2>
              </div>
              <p className="max-w-[310px] text-sm leading-6 text-[#171717]/65">
                Start light with Launch Lite, or pick a full package. Final scope confirmed before deposit.
              </p>
            </div>

            <a
              href="/pricing"
              className="group mb-4 flex flex-col justify-between gap-6 rounded-[22px] border border-[#171717]/10 bg-[#c8f169] p-6 transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(23,23,23,0.12)] sm:flex-row sm:items-end"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#171717]/55">
                  Lowest barrier · Upgrade anytime
                </p>
                <h3 className="mt-3 font-display text-3xl font-medium tracking-tight">Launch Lite</h3>
                <p className="mt-2 max-w-[420px] text-sm leading-6 text-[#171717]/70">
                  One focused page for freelancers and small offers — WhatsApp-ready, live in 5–7 days.
                </p>
              </div>
              <div className="flex items-end gap-4">
                <p className="font-display text-4xl font-medium tracking-[-0.05em]">
                  KSh 18,000<span className="ml-1 text-sm font-sans font-semibold tracking-normal opacity-50">+</span>
                </p>
                <ArrowUpRight className="mb-2 h-5 w-5 text-[#1747d1] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>
            </a>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                { name: "Launch", price: "25,000", text: "Portfolio, landing page, or small business website." },
                { name: "Sell", price: "70,000", text: "Online store, catalogue, M-Pesa, or bookings." },
                { name: "Scale", price: "100,000", text: "Custom apps, POS systems, dashboards, or integrations." },
              ].map((item, index) => (
                <a
                  href="/pricing"
                  key={item.name}
                  className={`group rounded-[22px] border border-[#171717]/10 p-6 transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(23,23,23,0.12)] ${
                    index === 1 ? "bg-[#1747d1] text-white" : "bg-white/65"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p
                        className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                          index === 1 ? "text-[#c8f169]" : "text-[#1747d1]"
                        }`}
                      >
                        {item.name}
                        {index === 1 ? " · Most chosen" : ""}
                      </p>
                      <p className="mt-4 font-display text-4xl font-medium tracking-[-0.05em]">
                        KSh {item.price}
                        <span className="ml-1 text-sm font-sans font-semibold tracking-normal opacity-50">+</span>
                      </p>
                    </div>
                    <ArrowUpRight
                      className={`h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 ${
                        index === 1 ? "text-[#c8f169]" : "text-[#1747d1]"
                      }`}
                    />
                  </div>
                  <p className={`mt-5 text-sm leading-6 ${index === 1 ? "text-white/70" : "text-[#171717]/60"}`}>
                    {item.text}
                  </p>
                  <p
                    className={`mt-7 text-[10px] font-bold uppercase tracking-[0.14em] ${
                      index === 1 ? "text-white/55" : "text-[#171717]/45"
                    }`}
                  >
                    View full package
                  </p>
                </a>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="group">
                <ArrowButton>
                  <MessageCircle className="h-4 w-4" /> Ask for a quote on WhatsApp
                </ArrowButton>
              </a>
              <button onClick={() => scrollTo("contact")} className="text-[13px] font-semibold text-[#171717]/70">
                Or send a short enquiry →
              </button>
            </div>
          </div>
        </section>

        <section className="border-y border-[#171717]/10 bg-[#c8f169] py-16 sm:py-24">
          <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="eyebrow">FAQ / 05</p>
              <h2 className="section-title mt-3">
                Questions,
                <span className="text-[#1747d1]"> answered.</span>
              </h2>
            </div>
            <div className="divide-y divide-[#171717]/20 border-y border-[#171717]/20">
              {faqs.slice(0, 5).map(([question, answer], index) => (
                <div key={question} className="py-4">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="flex w-full items-center justify-between gap-4 text-left font-display text-lg font-medium tracking-tight"
                  >
                    <span>{question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform ${openFaq === index ? "rotate-180" : ""}`}
                    />
                  </button>
                  {openFaq === index && (
                    <p className="mt-2 max-w-[620px] text-sm leading-6 text-[#171717]/70">{answer}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 bg-[#1747d1] py-16 text-white sm:py-24">
          <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="eyebrow text-[#c8f169]">Contact / 06</p>
              <h2 className="mt-3 max-w-[560px] font-display text-[clamp(2.8rem,6vw,5.2rem)] font-medium leading-[0.9] tracking-[-0.06em]">
                Ready to get
                <span className="text-[#c8f169]"> customers?</span>
              </h2>
              <p className="mt-6 max-w-[420px] text-base leading-7 text-white/75">
                WhatsApp is fastest. Or leave a short enquiry — we’ll reply within 24 hours with a clear next step.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#c8f169] px-5 py-2.5 text-[13px] font-semibold text-[#171717] transition hover:brightness-95"
                >
                  <MessageCircle className="h-4 w-4" /> Start on WhatsApp
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
              <ul className="mt-8 space-y-2 text-sm text-white/75">
                {[
                  "Free estimate — no commitment",
                  "Launch Lite from KSh 18,000",
                  "Most sites live in 7–14 days",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#c8f169]" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-[18px] bg-white p-5 text-[#171717] shadow-[0_20px_60px_rgba(10,42,125,0.28)] sm:p-6"
            >
              {formSent ? (
                <div className="flex min-h-[350px] flex-col items-center justify-center text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-[#c8f169] text-[#1747d1]">
                    <Check className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 font-display text-3xl font-medium tracking-tight">You’re on our list.</h3>
                  <p className="mt-3 max-w-[280px] text-sm leading-6 text-[#171717]/55">
                    We’ll get back within 24 hours. Need it sooner?
                  </p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-[13px] font-semibold text-white"
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp us now
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSent(false);
                      setFormError(null);
                    }}
                    className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#1747d1]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-7 flex items-start justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1747d1]">
                        Free estimate
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-medium tracking-tight">
                        Get a free estimate
                      </h3>
                    </div>
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f1eee7]">
                      <Send className="h-4 w-4 text-[#1747d1]" />
                    </span>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="field-label">
                      Your name
                      <input required name="name" placeholder="Jane Wanjiku" className="field-input" />
                    </label>
                    <label className="field-label">
                      Email or WhatsApp
                      <input
                        required
                        name="email"
                        placeholder="jane@business.com or 0791…"
                        className="field-input"
                      />
                    </label>
                    <label className="field-label">
                      What do you need?
                      <select required name="project" className="field-input">
                        {projectTypes.map((type) => (
                          <option key={type}>{type}</option>
                        ))}
                      </select>
                    </label>
                    <label className="field-label">
                      Budget range
                      <select required name="budget" className="field-input">
                        {budgetRanges.map((range) => (
                          <option key={range}>{range}</option>
                        ))}
                      </select>
                    </label>
                    <label className="field-label sm:col-span-2">
                      Anything else? <span className="normal-case tracking-normal text-[#171717]/35">(optional)</span>
                      <textarea
                        name="message"
                        rows={3}
                        placeholder="A sentence about your business and when you’d like to launch…"
                        className="field-input resize-none"
                      />
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-[#1747d1] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123bb8] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-[#1747d1]"
                  >
                    {submitting ? "Sending…" : "Get my free estimate"}
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    )}
                  </button>
                  {formError && (
                    <div
                      role="alert"
                      className="mt-4 rounded-xl bg-[#fdecec] px-4 py-3 text-center text-[13px] font-medium leading-5 text-[#a32020]"
                    >
                      <p>{formError}</p>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex items-center justify-center gap-1.5 font-semibold underline underline-offset-2"
                      >
                        <MessageCircle className="h-3.5 w-3.5" /> WhatsApp us instead
                      </a>
                    </div>
                  )}
                  <p className="mt-4 text-center text-[11px] text-[#171717]/45">
                    No commitment · Honest pricing · Response within 24 hours
                  </p>
                </>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-[#171717] py-6 text-white">
        <div className="container flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <img src="/logo-mark.svg" alt="" className="h-7 w-7 rounded-lg" />
            <span className="text-sm font-semibold">
              DevStudio<span className="text-[#c8f169]">.</span>
            </span>
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-white/60">
            <a href="mailto:irungupeter204@gmail.com" className="transition hover:text-white">
              Email
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="transition hover:text-white">
              WhatsApp
            </a>
            <a href="tel:+254791555419" className="transition hover:text-white">
              +254 791 555 419
            </a>
            <span>© 2026 DevStudio</span>
          </div>
        </div>
      </footer>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#1747d1] px-4 py-3 text-[13px] font-semibold text-white shadow-[0_14px_40px_rgba(23,71,209,0.35)] transition hover:bg-[#171717] sm:bottom-7 sm:right-7"
      >
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#c8f169] text-[#171717]">
          <MessageCircle className="h-4 w-4" />
        </span>
        <span className="hidden pr-1 sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
