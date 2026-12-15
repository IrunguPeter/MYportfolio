import { useState } from "react";
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Mail, Phone } from "lucide-react";
import JobCardForm from "../components/public/JobCardForm";
import { StudioFooter, StudioHeader } from "../components/public/StudioChrome";
import { EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER, launchLite, packages, processSteps } from "../lib/site-content";
import { SEO } from "../components/SEO";
import { PRICING_FAQS, serviceSchema } from "../lib/seo";

const phoneHref = `tel:+${WHATSAPP_NUMBER}`;

const ratePackages = [
  {
    id: "lite",
    name: launchLite.name,
    fit: "One sharp page",
    price: launchLite.price,
    summary: launchLite.summary,
    includes: launchLite.includes,
    tone: "ink",
  },
  ...packages.map((item) => ({
    id: item.id,
    name: item.name,
    fit: item.fit,
    price: item.price,
    summary: item.summary,
    includes: item.includes,
    tone: item.tone,
  })),
];

export default function Pricing() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const packageSchemas = ratePackages.map((item) => {
    const category = item.id === "sell"
      ? "ECommerce"
      : item.id === "scale"
        ? "CustomDevelopment"
        : "WebDesign";

    return serviceSchema({
      name: item.name,
      description: item.summary,
      price: item.price,
      currency: "KES",
      url: "https://www.devstudio.co.ke/pricing",
      features: item.includes,
      category,
    });
  });

  return (
    <>
      <SEO
        page="pricing"
        schemas={packageSchemas}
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
          <div className="pricing-kicker">
            <span className="status-dot" />
            Straightforward packages / Priced in KSh
          </div>
          <div className="pricing-hero-layout">
            <h1>Good work.<br /><em>Clear prices.</em></h1>
            <div className="pricing-hero-copy">
              <p>Start with one focused page, build a full website, or open an online shop. You’ll see the scope and price before any work begins.</p>
              <div className="pricing-hero-actions">
                <a className="button button-primary" href="#packages">Compare packages <ArrowDown size={17} /></a>
                <a className="button button-secondary" href={phoneHref}><Phone size={17} />Call Peter</a>
              </div>
            </div>
          </div>
          <div className="pricing-hero-bottom">
            <span>Fixed quote first</span><span className="scroll-line" /><span>01 / 04 packages</span>
          </div>
        </section>

        <section className="signal-strip" aria-label="Pricing commitment">
          <div><strong>No mystery extras.</strong><span>Fixed scope · Written quote · KSh or USD</span></div>
          <span className="signal-arrow">↘</span>
        </section>

        <section id="packages" className="pricing-packages section-pad">
          <div className="section-intro">
            <div>
              <span className="eyebrow">Choose your starting point</span>
              <h2>Four ways to<br /><em>get online.</em></h2>
              <p>Every package is mobile-first and includes design, development, and a clear handover. Extras are scoped before work starts.</p>
            </div>
          </div>

          <div className="pricing-grid">
            {ratePackages.map((item, index) => (
              <article className={`pricing-card pricing-card-${item.tone}`} key={item.id}>
                <div className="pricing-card-heading">
                  <div className="pricing-card-meta">
                    <span>0{index + 1} / {item.fit}</span>
                    {item.id === "sell" && <span className="pricing-card-badge">Popular</span>}
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.summary}</p>
                  <p className="pricing-card-price"><span>Starting from</span><strong><small>KSh</small>{item.price}</strong></p>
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

        <section className="pricing-process section-pad">
          <div className="section-intro compact">
            <span className="eyebrow">No surprise extras</span>
            <h2>Clear scope.<br /><em>Then we build.</em></h2>
          </div>
          <ol className="process-list pricing-process-list">
            {processSteps.map((step, index) => (
              <li className="process-row" key={step.number}>
                <span className="process-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <ArrowUpRight className="process-arrow" size={22} />
              </li>
            ))}
          </ol>
        </section>

        <section className="pricing-faq faq-section section-pad">
          <div className="section-intro compact">
            <span className="eyebrow">Before we start</span>
            <h2>The useful<br /><em>fine print.</em></h2>
          </div>
          <div className="faq-list">
            {PRICING_FAQS.map((item, index) => (
              <div className={`faq-item ${openFaq === index ? "is-open" : ""}`} key={item.question}>
                <button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}>
                  <span>{item.question}</span>
                  <ChevronDown size={19} />
                </button>
                {openFaq === index && <p>{item.answer}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="pricing-custom">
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
          <div className="pricing-contact-heading">
            <span className="eyebrow">Start with a short brief</span>
            <h2>Let’s make it<br /><em>straightforward.</em></h2>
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
