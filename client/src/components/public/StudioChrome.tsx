import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER } from "../../lib/site-content";

const phoneHref = `tel:+${WHATSAPP_NUMBER}`;

const sectionLinks = [
  { label: "Work", id: "work" },
  { label: "Services", id: "services" },
  { label: "Process", id: "process" },
  { label: "About", id: "about" },
];

export function StudioHeader({ current }: { current?: "home" | "pricing" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionPrefix = current === "home" ? "#" : "/#";

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="/#top" aria-label="DevStudio home">
          <span className="wordmark-mark">+</span> DevStudio
        </a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Primary navigation">
          {sectionLinks.map((item) => (
            <a key={item.id} href={`${sectionPrefix}${item.id}`} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a
            href="/pricing"
            aria-current={current === "pricing" ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Pricing
          </a>
          <a className="nav-cta" href={phoneHref} onClick={() => setMenuOpen(false)}>
            Call Peter <Phone size={16} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
    </>
  );
}

export function StudioFooter() {
  return (
    <footer className="site-footer">
      <a className="wordmark" href="/#top">
        <span className="wordmark-mark">+</span> DevStudio
      </a>
      <span>© {new Date().getFullYear()} DevStudio. Nairobi, Kenya.</span>
      <div className="footer-links">
        <a href={phoneHref}>Call {PHONE_DISPLAY}</a>
        <a href={`mailto:${EMAIL}`}>Email</a>
      </div>
    </footer>
  );
}
