import { ArrowLeft, ArrowUpRight, MessageCircle, SearchX } from "lucide-react";
import { SiteFooter, SiteHeader, WhatsAppFab } from "../components/public/ShopChrome";
import { WHATSAPP_URL } from "../lib/site-content";

export default function NotFound() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-cream text-ink">
      <SiteHeader />
      <div className="pointer-events-none fixed inset-0 z-[60] grain" aria-hidden="true" />

      <main id="main" className="relative overflow-hidden bg-green text-cream grain">
        <div className="pointer-events-none absolute inset-0 pegboard opacity-40" aria-hidden="true" />

        <div className="container relative grid gap-14 py-16 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:py-24">
          <div>
            <a
              href="/"
              className="inline-flex items-center gap-2 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-cream/55 transition-colors hover:text-marigold"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to the shopfront
            </a>

            <p className="display mt-2 text-[clamp(5rem,13vw,10rem)] leading-[0.76] text-marigold">404</p>

            <h1 className="display mt-4 max-w-[520px] text-[clamp(2.2rem,4.6vw,3.8rem)]">
              This shelf
              <br />
              is empty.
            </h1>
            <p className="mt-5 max-w-[460px] text-[15px] leading-7 text-cream/65">
              The page you’re looking for has been moved, sold, or was never stocked. The shop is still open,
              and the counter is right here.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/" className="btn btn-tag">
                Back to the window <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="/pricing" className="btn border-cream/50 text-cream hover:bg-cream/10">
                Read the rate card
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="btn border-cream/50 text-cream hover:bg-cream/10"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[420px] rotate-[2deg]">
            <div className="relative border-2 border-ink bg-paper p-6 text-ink shadow-[8px_8px_0_var(--color-marigold)]">
              <span
                className="absolute -top-4 -right-4 grid h-14 w-14 place-items-center rounded-full border-2 border-coral text-coral"
                aria-hidden="true"
              >
                <SearchX className="h-6 w-6" />
              </span>

              <div className="flex items-center justify-between border-b-2 border-ink pb-3">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em]">DevStudio</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink/40">Stock note</p>
              </div>

              <h2 className="mt-6 font-shop text-3xl font-extrabold uppercase leading-[0.92] tracking-[-0.025em]">
                The page isn’t
                <br />
                on this shelf.
              </h2>
              <p className="mt-4 text-sm leading-6 text-ink/60">
                Check the display window for concept work, or pick a package off the rate card. If you followed a
                link from us, tell us on WhatsApp and we’ll fix it.
              </p>
              <p className="mt-5 inline-block rotate-[-3deg] border-2 border-coral px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-coral">
                Out of stock
              </p>

              <div className="mt-6 border-t-2 border-dashed border-ink/30 pt-4 font-mono text-[8px] uppercase leading-5 tracking-[0.1em] text-ink/45">
                <p>Page: {typeof window !== "undefined" ? window.location.pathname : "/404"}</p>
                <p>Status: missing from shelf</p>
                <p>Shop: still open</p>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-3 rotate-[-3deg] border-2 border-ink bg-marigold px-3 py-2 text-ink shadow-[3px_3px_0_var(--color-ink)]">
              <p className="font-mono text-[8px] font-bold uppercase tracking-[0.12em]">Try aisle 01 →</p>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
