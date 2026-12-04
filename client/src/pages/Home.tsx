import { useState } from "react";
import { ArrowUpRight, Check, ChevronDown, CircleArrowUp, Code2, Compass, Layers3, Mail, Menu, MoveRight, Phone, X } from "lucide-react";
import { submitEnquiry } from "../lib/api";
import { EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER } from "../lib/site-content";

const phoneHref = `tel:+${WHATSAPP_NUMBER}`;

const navItems = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "/pricing" },
];

const projects = [
  {
    number: "01",
    type: "CONCEPT / E-COMMERCE",
    title: "A sharper storefront for a sharper product.",
    detail: "Concept direction: focus a skincare range around one hero ritual, clearer product proof, and a direct path to purchase.",
    result: "Concept",
    label: "self-initiated direction",
    className: "project-lime",
    visual: <div className="storefront-visual"><span className="storefront-bar" /><div className="bottle bottle-one" /><div className="bottle bottle-two" /><div className="sun-disc" /></div>,
  },
  {
    number: "02",
    type: "CONCEPT / SOFTWARE",
    title: "Making complex software feel obvious.",
    detail: "Concept direction: turn a technical workflow into a confident story that operators can scan and understand.",
    result: "Concept",
    label: "self-initiated direction",
    className: "project-ink",
    visual: <div className="dashboard-visual"><div className="dash-top" /><div className="dash-grid"><span /><span /><span /><span /><span /><span /></div><div className="dash-line" /></div>,
  },
  {
    number: "03",
    type: "CONCEPT / PERSONAL BRAND",
    title: "A point of view people remember.",
    detail: "Concept direction: give an independent strategist an editorial home, a clear offer, and a memorable voice.",
    result: "Concept",
    label: "self-initiated direction",
    className: "project-sand",
    visual: <div className="editorial-visual"><div className="editorial-word">MAKE<br /><em>NOISE</em></div><div className="editorial-stamp">/ 2026</div></div>,
  },
];

const services = [
  { icon: Compass, title: "Strategy", copy: "Find the sharpest story, the right audience, and the shortest path to yes." },
  { icon: Layers3, title: "Design", copy: "Build a visual system that earns attention and makes your offer feel inevitable." },
  { icon: Code2, title: "Development", copy: "Ship a fast, flexible site that looks as good under the hood as it does on screen." },
  { icon: CircleArrowUp, title: "Optimization", copy: "Keep learning after launch with thoughtful experiments and conversion-minded iteration." },
];

const faqs = [
  ["What kind of clients do you work with?", "I partner with ambitious founders and lean teams who have a real offer, a high bar, and no appetite for generic work."],
  ["Do you work with existing brands?", "Absolutely. A clear refresh can be more powerful than a clean slate when the underlying business is already strong."],
  ["How long does a typical project take?", "Most projects take 10–14 days, depending on scope and feedback."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      await submitEnquiry({
        name: String(formData.get("name") || ""),
        email: String(formData.get("email") || ""),
        project_type: String(formData.get("project_type") || ""),
        message: String(formData.get("message") || ""),
      });
      setSubmitted(true);
      form.reset();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Could not send your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="DevStudio home"><span className="wordmark-mark">+</span> DevStudio</a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Primary navigation">
          {navItems.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
          <a className="nav-cta" href={phoneHref} onClick={() => setMenuOpen(false)}>Call Peter <Phone size={16} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="hero-kicker"><span className="status-dot" /> Independent web developer / Nairobi — working worldwide</div>
          <div className="hero-layout">
            <h1>Make your<br /><span>website</span> do<br />more.</h1>
            <div className="hero-aside">
              <p className="hero-lede">I build clear, mobile-first websites and online stores for Kenyan freelancers, creators, and small businesses — so customers can find you, trust you, and take the next step.</p>
              <div className="hero-actions">
                <a className="button button-primary" href={phoneHref}><Phone size={17} />Call {PHONE_DISPLAY}</a>
                <a className="button button-secondary" href={`mailto:${EMAIL}`}><Mail size={17} />Email {EMAIL}</a>
                <a className="text-link" href="#work">See concept work <MoveRight size={17} /></a>
              </div>
            </div>
          </div>
          <div className="hero-bottom"><span>Scroll to explore</span><span className="scroll-line" /><span>01 / 06</span></div>
          <div className="hero-orbit"><span className="orbit-ring ring-one" /><span className="orbit-ring ring-two" /><span className="orbit-core">CG</span></div>
        </section>

        <section className="signal-strip"><div><strong>Not just a pretty homepage.</strong><span>Clear positioning. Better decisions. Measurable momentum.</span></div><span className="signal-arrow">↘</span></section>

        <section id="work" className="section-pad work-section">
          <div className="section-intro"><span className="eyebrow">Self-initiated concepts / 2026</span><h2>Good work should<br /><em>change something.</em></h2><p>These concept projects show how I approach real business challenges. They are not client work, and no performance results are claimed.</p></div>
          <div className="projects-list">{projects.map((project) => <article className={`project-card ${project.className}`} key={project.number}><div className="project-copy"><div className="project-meta"><span>{project.number}</span><span>{project.type}</span></div><h3>{project.title}</h3><p>{project.detail}</p><div className="project-result"><strong>{project.result}</strong><span>{project.label}</span></div><a className="project-link" href="#contact" aria-label={`Discuss a project like ${project.title}`}>Discuss a project <ArrowUpRight size={17} /></a></div><div className="project-visual" aria-hidden="true">{project.visual}</div></article>)}</div>
        </section>

        <section id="services" className="services-section section-pad"><div className="section-intro compact"><span className="eyebrow">What I do</span><h2>From first thought<br />to <em>full flight.</em></h2></div><div className="services-grid">{services.map((service, index) => <div className="service-item" key={service.title}><span className="service-index">0{index + 1}</span><service.icon size={25} strokeWidth={1.4} /><h3>{service.title}</h3><p>{service.copy}</p></div>)}</div></section>

        <section id="process" className="process-section section-pad"><div className="section-intro"><span className="eyebrow">The way we work</span><h2>Clarity first.<br /><em>Momentum always.</em></h2></div><div className="process-list">{[["01", "Align", "We get specific about your business, your people, and the one thing this site needs to make happen."], ["02", "Shape", "We find the story and structure, then give it a visual language with enough edge to be remembered."], ["03", "Build", "We turn the direction into a fast, responsive site that feels considered in every interaction."], ["04", "Grow", "We launch with intention, read the signals, and keep making the experience more useful." ]].map(([number, title, copy]) => <div className="process-row" key={number}><span className="process-number">{number}</span><h3>{title}</h3><p>{copy}</p><ArrowUpRight className="process-arrow" size={22} /></div>)}</div></section>

        <section id="about" className="about-section section-pad">
          <div className="about-portrait">
            <img className="about-photo" src="/assets/peter-about.jpg" alt="Peter standing outdoors in front of a building" />
            <span className="portrait-caption">The human<br />behind the pixels ↗</span>
          </div>
          <div className="about-copy"><span className="eyebrow">A little about me</span><h2>Small by design.<br /><em>Big on intent.</em></h2><p>I’m Peter, a Nairobi-based web developer helping Kenyan freelancers, creators, and small businesses build a clearer online presence.</p><p>I bring strategy, design, and development together, and work directly with you from the first brief through launch.</p><div className="about-facts"><span><strong>Nairobi</strong> based in Kenya</span><span><strong>Fixed</strong> KSh package pricing</span><span><strong>7–14</strong> days for Launch</span></div></div>
        </section>

        <section className="faq-section section-pad"><div className="section-intro compact"><span className="eyebrow">Before we start</span><h2>The useful<br /><em>fine print.</em></h2></div><div className="faq-list">{faqs.map(([question, answer], index) => <div className={`faq-item ${openFaq === index ? "is-open" : ""}`} key={question}><button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span>{question}</span><ChevronDown size={19} /></button>{openFaq === index && <p>{answer}</p>}</div>)}</div></section>

        <section id="contact" className="contact-section section-pad">
          <div className="contact-heading">
            <span className="eyebrow">Have a project in mind?</span>
            <h2>Let’s make it<br /><em>matter.</em></h2>
            <p>To get started, call or email me with a little about your project. I’ll reply within 24 hours.</p>
            <div className="contact-direct-actions">
              <a className="button button-primary" href={phoneHref}><Phone size={17} />Call {PHONE_DISPLAY}</a>
              <a className="button button-secondary" href={`mailto:${EMAIL}`}><Mail size={17} />Email {EMAIL}</a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <p className="form-intro">Or send a written project brief:</p>
            <label>Your name<input name="name" required placeholder="Jane Smith" /></label>
            <label>Work email<input name="email" required type="email" placeholder="jane@company.com" /></label>
            <label>What are we making?<textarea name="project_type" required rows={4} placeholder="A new site, a sharper story, a better way to sell..." /></label>
            <label>Additional details<textarea name="message" rows={3} placeholder="Anything else I should know..." /></label>
            <button className="button button-primary button-submit" type="submit" disabled={submitting}>{submitted ? <><Check size={17} /> Message received</> : submitting ? <>Sending...</> : <>Send the brief <ArrowUpRight size={17} /></>}</button>
            {submitted && <p className="form-note">Thanks — I’ll be in touch shortly.</p>}
            {submitError && <p className="form-note" role="alert">{submitError}</p>}
          </form>
        </section>
      </main>

      <footer className="site-footer"><a className="wordmark" href="#top"><span className="wordmark-mark">+</span> DevStudio</a><span>© 2026 DevStudio. Nairobi, Kenya.</span><div className="footer-links"><a href={phoneHref}>Call {PHONE_DISPLAY}</a><a href={`mailto:${EMAIL}`}>Email</a></div></footer>
    </div>
  );
}
