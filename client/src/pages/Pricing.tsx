import { ArrowDown, ArrowUpRight, Check, Mail, Minus, Phone, ReceiptText } from "lucide-react";
import JobCardForm from "../components/public/JobCardForm";
import { StudioFooter, StudioHeader } from "../components/public/StudioChrome";
import { EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER, launchLite, packages, processSteps } from "../lib/site-content";
import { SEO } from "../components/SEO";
import { PRICING_FAQS } from "../lib/seo";

const phoneHref = `tel:+${WHATSAPP_NUMBER}`;

const ratePackages = [
  {
    id: "lite",
    name: launchLite.name,
    fit: "One sharp page",
    price: launchLite.price,
    summary: launchLite.summary,
    includes: launchLite.includes,
  },
  ...packages.map((item) => ({
    id: item.id,
    name: item.name,
    fit: item.fit,
    price: item.price,
    summary: item.summary,
    includes: item.includes,
  })),
];

const comparisonRows: Array<{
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
  { label: "Typical turnaround", values: ["5–7 days", "7–14 days", "Quoted after scope", "Tailored plan"] },
];

const commitments = [
  ["Fixed quote first", "Scope and price in writing before any deposit."],
  ["KSh or USD", "Kenyan pricing, international clients welcome."],
  ["Launch support", "Handover is part of the job, not an upsell."],
];

export default function Pricing() {
  return (
    <>
      <SEO
        page="pricing"
        faqs={PRICING_FAQS}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Pricing', url: '/pricing' },
        ]}
      />
      <div className="site-shell pricing-page">
        <StudioHeader current="pricing" />
      <main id="main">
        <section className="pricing-hero section-pad">
          <div className="pricing-hero-copy">
            <span className="eyebrow">Straightforward packages / Priced in KSh</span>
            <h1>Good work.<br /><em>Clear prices.</em></h1>
            <p>
              Start with one focused page, build a full website, or open an online shop.
              You’ll see the scope and price before any work begins.
            </p>
            <div className="pricing-hero-actions">
              <a className="button button-primary" href="#rate-card">Compare packages <ArrowDown size={17} /></a>
              <a className="button button-secondary" href={phoneHref}><Phone size={17} />Call Peter</a>
            </div>
          </div>

          <aside className="pricing-ticket" aria-label="Starting prices">
            <div className="pricing-ticket-head">
              <span><ReceiptText size={16} /> DevStudio / rate card</span>
              <span>01—04</span>
            </div>
            {ratePackages.map((item, index) => (
              <div className="pricing-ticket-row" key={item.id}>
                <span className="pricing-ticket-index">0{index + 1}</span>
                <span className="pricing-ticket-name">{item.name}</span>
                <span className="pricing-ticket-price">KSh {item.price}</span>
              </div>
            ))}
            <p className="pricing-ticket-note">Prices in KSh · USD on request · Quoted in writing</p>
          </aside>
        </section>

        <section className="pricing-commitments" aria-label="How pricing works">
          {commitments.map(([title, detail], index) => (
            <div className="pricing-commitment" key={title}>
              <span>0{index + 1}</span>
              <p><strong>{title}</strong>{detail}</p>
            </div>
          ))}
        </section>

        <section id="rate-card" className="pricing-packages section-pad">
          <div className="pricing-section-heading">
            <div>
              <span className="eyebrow">Choose your starting point</span>
              <h2>Four ways to<br /><em>get online.</em></h2>
            </div>
            <p>Every package is mobile-first and includes design, development, and a clear handover. Extras are scoped before work starts.</p>
          </div>

          <div className="pricing-grid">
            {ratePackages.map((item, index) => (
              <article className={`pricing-card ${item.id === "sell" ? "is-featured" : ""}`} key={item.id}>
                <div className="pricing-card-heading">
                  <div className="pricing-card-meta">
                    <span>0{index + 1} / {item.fit}</span>
                    {item.id === "sell" && <span className="pricing-card-badge">For online shops</span>}
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.summary}</p>
                  <p className="pricing-card-price"><span>Starting from</span><strong><small>KSh</small> {item.price}</strong></p>
                </div>
                <div className="pricing-card-details">
                  <span className="eyebrow">Included</span>
                  <ul>
                    {item.includes.map((feature) => (
                      <li key={feature}><Check size={16} />{feature}</li>
                    ))}
                  </ul>
                  <a className="pricing-card-link" href="#contact">
                    Ask about {item.name} <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="pricing-comparison section-pad">
          <div className="pricing-section-heading">
            <div>
              <span className="eyebrow">At a glance</span>
              <h2>What’s in<br /><em>the build.</em></h2>
            </div>
            <p>If a feature says “quoted,” we scope it with you instead of guessing. Turnaround starts once content and deposit are confirmed.</p>
          </div>
          <div className="pricing-table-wrap">
            <table className="pricing-table">
              <caption className="sr-only">Comparison of DevStudio website packages</caption>
              <thead>
                <tr>
                  <th scope="col">In the package</th>
                  {ratePackages.map((item) => (
                    <th scope="col" key={item.id}>{item.name}<span>KSh {item.price}</span></th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {row.values.map((value, index) => (
                      <td key={index}>
                        {value === true ? <Check size={16} aria-label="Included" /> : value === false ? <Minus size={16} aria-label="Not included" /> : value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="pricing-process section-pad">
          <div className="pricing-section-heading">
            <div>
              <span className="eyebrow">No surprise extras</span>
              <h2>Clear scope.<br /><em>Then we build.</em></h2>
            </div>
            <p>The number on the page is a starting point. We confirm the final scope, price, and timeline in writing before anything begins.</p>
          </div>
          <ol className="pricing-process-list">
            {processSteps.map((step, index) => (
              <li key={step.number}>
                <span>0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="pricing-custom section-pad">
          <div>
            <span className="eyebrow">Beyond the packages</span>
            <h2>Let’s scope<br /><em>the real thing.</em></h2>
            <p>M-Pesa checkout, bookings, a member portal, POS, or a custom build? Tell me what your business needs and I’ll quote it plainly.</p>
          </div>
          <div className="pricing-custom-actions">
            <a className="button button-primary" href={phoneHref}><Phone size={17} />Call {PHONE_DISPLAY}</a>
            <a className="button button-secondary" href={`mailto:${EMAIL}`}><Mail size={17} />Email {EMAIL}</a>
          </div>
        </section>

        <section id="contact" className="pricing-contact section-pad">
          <div className="pricing-section-heading">
            <div>
              <span className="eyebrow">Start with a short brief</span>
              <h2>Let’s make it<br /><em>straightforward.</em></h2>
            </div>
            <p>Not sure which package fits? Send a few details and I’ll recommend the sensible route—no pressure or mystery extras.</p>
          </div>
          <div className="pricing-form-card">
            <JobCardForm variant="full" idPrefix="pricing" />
          </div>
        </section>
      </main>
      <StudioFooter />
    </div>
    </>
  );
}
