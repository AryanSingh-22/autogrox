// Quiet Systems direction: left-anchored editorial rhythm, warm surfaces, thin signal rules, calm interactions.
import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ClipboardCheck,
  MessageCircle,
  Menu,
  Send,
  Sparkles,
  MessageSquareText,
  Radar,
  Waypoints,
  X,
} from "lucide-react";
import { contactHref, emailHref, isPlaceholder, siteConfig } from "@/lib/siteConfig";

// WhatsApp icon as inline SVG (avoids an extra dependency)
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const helpItems = [
  {
    number: "01",
    title: "Lead & customer follow-up",
    copy: "Reduce missed enquiries, reminders and follow-up gaps across the customer journey.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Workflow automation",
    copy: "Simplify repetitive tasks and connect everyday business processes.",
    icon: Waypoints,
  },
  {
    number: "03",
    title: "AI assistants",
    copy: "Explore practical assistants for customer queries, internal information and team productivity.",
    icon: MessageSquareText,
  },
  {
    number: "04",
    title: "Digital readiness review",
    copy: "Understand where your current tools, data and processes are ready for improvement.",
    icon: Radar,
  },
];

const auditOutcomes = [
  "Review of repetitive or manual workflows",
  "Identification of practical automation opportunities",
  "Simple next-step recommendations based on the business context",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const mailLink = emailHref(siteConfig.email);
  const phoneLink = contactHref(siteConfig.phone);
  const linkedinAvailable = !isPlaceholder(siteConfig.linkedIn);

  // ── SEO meta tags ──────────────────────────────────────────────────
  useEffect(() => {
    document.title = "AutoGroX — Practical AI Automation for Growing Businesses | Ahmedabad";
    const setMeta = (name: string, content: string, attr = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) { el = document.createElement("meta"); el.setAttribute(attr, name); document.head.appendChild(el); }
      el.content = content;
    };
    setMeta("description", "AutoGroX helps businesses in Ahmedabad and India improve lead follow-up, customer response and repetitive workflows using practical AI automation. Get a free digital readiness audit.");
    setMeta("og:title", "AutoGroX — Practical AI Automation for Growing Businesses", "property");
    setMeta("og:description", "Reduce missed enquiries, automate repetitive work, and explore AI assistants. Free digital readiness audit for your business.", "property");
    setMeta("og:type", "website", "property");
  }, []);

  // ── Scroll-reveal (IntersectionObserver) ────────────────────────────
  const revealRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = revealRef.current;
    if (!root) return;
    const targets = root.querySelectorAll(".scroll-reveal");
    if (!targets.length) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) { targets.forEach(el => el.classList.add("is-visible")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { (e.target as HTMLElement).classList.add("is-visible"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    targets.forEach(t => io.observe(t));
    return () => io.disconnect();
  }, []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return;
    const required = ["name", "phone", "email", "improvement"];
    const missing = required.some((field) => !String(data.get(field) || "").trim());
    if (missing) {
      setFormError("Please complete the required fields so we can understand your enquiry.");
      return;
    }
    // Basic phone validation: must contain at least 7 digits
    const phoneDigits = String(data.get("phone") || "").replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setFormError("Please enter a valid phone number (7–15 digits).");
      return;
    }
    setIsSubmitting(true);
    try {
      // Submit directly to Google Sheets via the Apps Script Web App URL.
      // This works on both local dev and Vercel production since the browser
      // makes the request directly — no backend server needed.
      const webhookUrl = "https://script.google.com/macros/s/AKfycbzxl5UueYZppqhOl0M-_HKAwSjld2Avu93CnHr5h3SgP4S5BrCGwN_DZcSBXAH6232aiA/exec";

      const params = new URLSearchParams();
      params.append("name", String(data.get("name") || "").trim());
      params.append("phone", String(data.get("phone") || "").trim());
      params.append("email", String(data.get("email") || "").trim());
      params.append("company", String(data.get("company") || "").trim());
      params.append("improvement", String(data.get("improvement") || "").trim());
      params.append("enquiryType", "digital-readiness-audit");
      params.append("source", "website");

      const response = await fetch(webhookUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });

      // Google Apps Script redirects return opaque responses with mode: "no-cors",
      // so we treat any non-error response as success.
      setSubmitted(true);
      form.reset();
    } catch {
      setFormError("We could not save your enquiry just now. Please email us directly and we will help from there.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div ref={revealRef} className="min-h-screen overflow-x-hidden bg-[var(--paper)] text-[var(--ink)]">
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#top" aria-label="AutoGroX home" onClick={closeMenu}>
            <img className="header-logo" src="/manus-storage/AutoGroX_logo_primary_transparent_4096px_297fa600.png" alt="AutoGroX" />
          </a>
          <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
            <a href="#what-we-do" onClick={closeMenu}>What we do</a>
            <a href="#free-audit" onClick={closeMenu}>Free audit</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Get free audit <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> AI automation agency <span className="eyebrow-place">Ahmedabad, India</span></div>
            <h1 id="hero-title">Practical AI automation for <em>growing businesses.</em></h1>
            <p className="hero-lede">We help businesses identify practical ways to improve lead follow-up, customer response and repetitive workflows using AI and automation.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Get a free digital readiness audit <ArrowUpRight size={17} /></a>

            </div>
          </div>
          <div className="hero-visual" aria-label="Abstract workflow connection graphic">
            <div className="visual-caption">Business problem <span /> practical next step</div>
            <img src="/manus-storage/autogrox-workflow-hero_50be22bc.png" alt="Abstract connected workflow diagram" />
            <div className="visual-note"><span className="note-index">A</span><span>Find the friction<br />before adding complexity.</span></div>
          </div>
          <a className="scroll-cue" href="#what-we-do" aria-label="Scroll to what we do"><span>Scroll to explore</span><ChevronDown size={18} /></a>
        </section>

        <section id="what-we-do" className="section shell scroll-reveal" aria-labelledby="what-title">
          <div className="section-rail"><span>01</span><span className="rail-line" /><span>What we help with</span></div>
          <div className="section-content help-layout">
            <div className="section-intro">
              <h2 id="what-title">Practical automation for everyday business workflows.</h2>
              <p>Start with the business problem. We help you find practical opportunities for better follow-up, faster response and less repetitive work.</p>
            </div>
            <div className="help-grid">
              {helpItems.map(({ number, title, copy, icon: Icon }) => (
                <article className="help-card" key={number}>
                  <div className="card-top"><span>{number}</span><Icon size={22} strokeWidth={1.5} /></div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <span className="card-arrow"><ArrowDownRight size={18} /></span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="free-audit" className="audit-section scroll-reveal" aria-labelledby="audit-title">
          <div className="shell audit-inner">
            <div className="section-rail light"><span>02</span><span className="rail-line" /><span>Free digital readiness audit</span></div>
            <div className="audit-content">
              <div>
                <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> A useful first conversation</p>
                <h2 id="audit-title">Not sure where AI can help your business?</h2>
                <p className="audit-copy">Start with a free digital readiness audit. Share a few details about your business and we will review where AI or automation could be useful.</p>
              </div>
              <div className="outcome-list">
                {auditOutcomes.map((outcome) => <div className="outcome" key={outcome}><span><Check size={15} /></span><p>{outcome}</p></div>)}
                <a className="button button-light" href="#contact">Request free audit <ArrowUpRight size={17} /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section shell contact-section scroll-reveal" aria-labelledby="contact-title">
          <div className="section-rail"><span>03</span><span className="rail-line" /><span>Contact</span></div>
          <div className="section-content contact-layout">
            <div className="contact-intro">
              <h2 id="contact-title">Tell us what you want to improve.</h2>
              <p>Share a few details and we will connect with you to understand the business and discuss practical next steps.</p>
              <div className="contact-details">
                {phoneLink ? <a href={phoneLink}><span>Phone</span>{siteConfig.phone}</a> : <div><span>Phone</span>{siteConfig.phone}</div>}
                {mailLink ? <a href={mailLink}><span>Email</span>{siteConfig.email}</a> : <div><span>Email</span>{siteConfig.email}</div>}
                <div><span>Based in</span>{siteConfig.location}</div>
              </div>
            </div>
            <div className="form-wrap">
              {submitted ? <div className="success-state"><div className="success-icon"><Check size={22} /></div><h3>Thank you — we have your note.</h3><p>We will review the context you shared and connect with you. If the placeholders above are still visible, please call or email us directly for now.</p><button className="text-link" onClick={() => setSubmitted(false)}>Send another enquiry <ArrowUpRight size={15} /></button></div> : <form onSubmit={onSubmit} noValidate>
                <div className="form-row"><label>Full name <span>*</span><input name="name" required placeholder="Your name" /></label><label>Phone <span>*</span><input name="phone" required placeholder="Your phone number" /></label></div>
                <div className="form-row"><label>Email <span>*</span><input type="email" name="email" required placeholder="you@company.com" /></label><label>Company<input name="company" placeholder="Company name" /></label></div>
                <label>What would you like to improve? <span>*</span><textarea name="improvement" required rows={4} placeholder="A follow-up gap, a repetitive task, a customer response challenge…" /></label>
                <label className="sr-only">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
                {formError && <p className="form-error" role="alert">{formError}</p>}
                <p className="consent">By submitting, you agree to be contacted by AutoGroX regarding your enquiry.</p>
                <button type="submit" className="button button-primary form-submit" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Request free audit"} <Send size={16} /></button>
              </form>}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer shell">
        <div className="footer-brand"><img className="footer-logo" src="/manus-storage/AutoGroX_logo_white_blue_transparent_4096px_7a484aef.png" alt="AutoGroX" /><span>{siteConfig.location.replace(", ", " — ")}</span></div>
        <div className="footer-meta">© {new Date().getFullYear()} AutoGroX <span className="footer-separator">•</span> {siteConfig.legalLine}</div>
        {linkedinAvailable && <a href={siteConfig.linkedIn} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>}
      </footer>

      {/* ── Floating WhatsApp CTA ───────────────────────────────── */}
      <a
        href={`https://wa.me/91${siteConfig.phone}?text=${encodeURIComponent("Hi AutoGroX, I'd like to know more about your AI automation services.")}`}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-fab"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}
